import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";

/**
 * The chatbot's knowledge: the PM's master file (src/content/chatbot/knowledge.md), split in two.
 *
 *   core    sections 00–03 (assistant rules, company facts, pricing, contact). Short and always
 *           needed, so it goes with every question, as the master file's section 11.1 asks.
 *   pieces  sections 04–09: one piece per answered question (CORE-Q…, INV-Q…, KYC-Q…, IR-Q…) and one
 *           per fact or workflow section. These are embedded and found by vector search.
 *
 * Sections 10 (source register) and 11 (maintenance notes) are for people, not for answers.
 * Pure text work: no database and no AI, so the build script can show what it will do first.
 */

export const KNOWLEDGE_FILE = path.join(process.cwd(), "src", "content", "chatbot", "knowledge.md");

export type KnowledgeArea = "core" | "inventory" | "kyc" | "integrations" | "context";

export type KnowledgePiece = {
    /** Stable id: the question id (CORE-Q001) or the section path, plus the part number. */
    key: string;
    area: KnowledgeArea;
    title: string;
    /** What gets embedded: the question with its other phrasings and the answer, or the whole section. */
    text: string;
    /** What the AI reads when this piece is found (sources and labels removed). */
    fullText: string;
    /** Site page for "Read more", without a language prefix, e.g. /features/diamond-inventory. */
    url: string;
};

export type ParsedKnowledge = {
    /** sha256 of the file: the build script stores it so /api/chat/status can tell if the database is current. */
    hash: string;
    /** "verified_on" from the file's header, e.g. 2026-11-19. */
    snapshot: string;
    core: string;
    pieces: KnowledgePiece[];
};

/** Area of each numbered top section ("## 05. …"); sections not listed are not used as pieces. */
const PIECE_AREAS: Record<string, KnowledgeArea> = {
    "04": "core",
    "05": "inventory",
    "06": "kyc",
    "07": "integrations",
    "08": "context",
    "09": "context",
};
const CORE_SECTIONS = new Set(["00", "01", "02", "03"]);
/**
 * Core subsections left out because the website's pricing data replaces them (src/lib/chat/pricing.ts):
 * package table, modules, price rule, examples and package advice (02.1–02.5). The trial (02.6) and
 * the open commercial questions (02.7) stay.
 */
const REPLACED_BY_SITE = /^02\.[1-5]\s/;
const AREA_PAGE: Record<KnowledgeArea, string> = { core: "/", inventory: "/inventory", kyc: "/kyc", integrations: "/integrations", context: "/" };

/** "#### CORE-Q001 — What is Carat Logic?" and "##### INV-Q001: What does …?" */
const QUESTION_HEADING = /^([A-Z]+-Q\d+)\s*(?:—|:)\s*(.+)$/;
/** The "other phrasings" line has three spellings in the file. */
const VARIANTS_LINE = /^\*\*(?:Also asked as|Other ways customers may ask|Alternative customer phrasings):\*\*\s*/i;
/** Labels for people maintaining the file; not useful to the AI. */
const LABEL_LINE = /^\*\*(?:Classification|Evidence handling|Basis):?\*\*/i;
/** "Sources: [A](url), [B](url)." at the start of a line; the rest of the line (if any) is kept. */
const SOURCES_PREFIX = /^(?:\*\*)?Sources?:(?:\*\*)?\s*(?:\[[^\]]*\]\([^)]*\)[\s,;]*(?:and\s+)?)*\.?\s*/i;
/** Lists of source links only, and the short introductions above the question banks. */
const SKIP_HEADING = /source regist|source registry|^main sections$|^how this memory is organized$|question.and.answer (bank|memory)|question bank/i;

const MAX_PIECE_CHARS = 2400;
const MIN_SECTION_CHARS = 120;
/** A top section's own text is usually a short introduction; only a long one (09, the confirmation register) is a piece. */
const MIN_TOP_SECTION_CHARS = 1000;

/** Website pages that moved since the file was written. */
const PAGE_MOVES: Array<[RegExp, string]> = [
    [/^\/contact(?=$|\?)/, "/contact-us"],
    [/^\/features\/financial-operations/, "/features/invoicing-transactions"],
];

/** The distinct caratlogic.com pages a text links to, as site paths, in order. */
function sitePaths(textWithLinks: string): string[] {
    const pages = [...textWithLinks.matchAll(/https?:\/\/(?:www\.)?caratlogic\.com(\/[^\s)\]"'>,]*)?/gi)].map((m) => {
        let page = (m[1] ?? "/").replace(/[.;]+$/, "") || "/";
        for (const [from, to] of PAGE_MOVES) page = page.replace(from, to);
        return page;
    });
    return [...new Set(pages)];
}

/** The page a section is about: the one it links to, or the first of two. A section citing three or more pages is general. */
export function sitePath(textWithLinks: string): string | undefined {
    const pages = sitePaths(textWithLinks);
    return pages.length && pages.length <= 2 ? pages[0] : undefined;
}

/** [label](url) → label, or the url when the label is the url itself. Saves tokens and reads better. */
function plainLinks(s: string): string {
    return s.replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g, (_, label: string, url: string) => (label === url ? url : label));
}

function tidy(lines: string[]): string {
    return lines
        .filter((l) => !LABEL_LINE.test(l.trim()))
        .map((l) => (SOURCES_PREFIX.test(l.trim()) ? l.trim().replace(SOURCES_PREFIX, "") : l))
        .filter((l, i, all) => l.trim() !== "" || (i > 0 && all[i - 1].trim() !== ""))
        .map((l) => plainLinks(l).replace(/\s+$/, ""))
        .join("\n")
        .replace(/\n{3,}/g, "\n\n")
        .trim();
}

function slug(s: string): string {
    return s
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")
        .slice(0, 60);
}

/** A long Markdown table as several tables of whole rows, each with the header row repeated. */
function splitTable(table: string): string[] {
    const rows = table.split("\n");
    const head = rows.slice(0, 2).join("\n");
    const parts: string[] = [];
    let current = head;
    for (const row of rows.slice(2)) {
        if (current.length + row.length + 1 > MAX_PIECE_CHARS && current !== head) {
            parts.push(current);
            current = head;
        }
        current += `\n${row}`;
    }
    parts.push(current);
    return parts;
}

/** Splits a long section at blank lines (long tables at rows), into parts under MAX_PIECE_CHARS. */
function splitLong(body: string): string[] {
    if (body.length <= MAX_PIECE_CHARS) return [body];
    const isTable = (b: string) => b.split("\n").every((l) => l.trim().startsWith("|"));
    const blocks = body.split(/\n\s*\n/).flatMap((b) => (b.length > MAX_PIECE_CHARS && isTable(b) ? splitTable(b) : [b]));
    const parts: string[] = [];
    let current = "";
    for (const block of blocks) {
        if (current && current.length + block.length + 2 > MAX_PIECE_CHARS) {
            parts.push(current);
            current = block;
        } else {
            current = current ? `${current}\n\n${block}` : block;
        }
    }
    if (current) parts.push(current);
    return parts;
}

type Heading = { level: number; title: string; line: number };

export function parseKnowledge(md: string): ParsedKnowledge {
    const hash = createHash("sha256").update(md).digest("hex");
    let source = md.replace(/\r\n/g, "\n");
    let snapshot = "";
    const front = source.match(/^---\n([\s\S]*?)\n---\n/);
    if (front) {
        snapshot = front[1].match(/verified_on:\s*"?([\d-]+)"?/)?.[1] ?? "";
        source = source.slice(front[0].length);
    }
    const lines = source.split("\n");

    const headings: Heading[] = [];
    lines.forEach((l, i) => {
        const m = l.match(/^(#{1,6})\s+(.+?)\s*$/);
        if (m) headings.push({ level: m[1].length, title: m[2], line: i });
    });

    // Core: from "## 00." up to the first top section that isn't core.
    const top = headings.filter((h) => h.level === 2);
    const number = (h: Heading) => h.title.match(/^(\d{2})\./)?.[1];
    const coreStart = top.find((h) => number(h) === "00");
    const coreEnd = top.find((h) => {
        const n = number(h);
        return n !== undefined && !CORE_SECTIONS.has(n);
    });
    const coreLines: string[] = [];
    if (coreStart) {
        let skipping = false;
        for (let i = coreStart.line; i < (coreEnd?.line ?? lines.length); i++) {
            const h = lines[i].match(/^(#{2,3})\s+(.+)$/);
            if (h) skipping = h[1].length === 3 && REPLACED_BY_SITE.test(h[2]);
            if (!skipping) coreLines.push(lines[i]);
        }
    }
    const core = tidy(coreLines);

    const pieces: KnowledgePiece[] = [];
    const usedKeys = new Set<string>();
    const uniqueKey = (key: string) => {
        let k = key;
        for (let n = 2; usedKeys.has(k); n++) k = `${key}-${n}`;
        usedKeys.add(k);
        return k;
    };

    /** A fact or workflow section as one piece, or several when it's long. */
    const addSection = (heading: string, parents: string[], bodyLines: string[], pieceArea: KnowledgeArea, url: string, minChars = MIN_SECTION_CHARS) => {
        const body = tidy(bodyLines);
        if (body.length < minChars) return;
        const title = [...new Set([sectionTitle, ...parents.filter((p) => !QUESTION_HEADING.test(p)), heading])].join(" › ");
        const baseKey = slug(`${pieceArea}-${heading}`);
        splitLong(body).forEach((part, i, all) => {
            const partTitle = all.length > 1 ? `${title} (${i + 1}/${all.length})` : title;
            const fullText = `${partTitle}\n${part}`;
            pieces.push({ key: uniqueKey(all.length > 1 ? `${baseKey}-${i + 1}` : baseKey), area: pieceArea, title: partTitle, text: fullText.slice(0, 6000), fullText, url });
        });
    };

    let area: KnowledgeArea | undefined;
    let sectionTitle = "";
    let sectionPage = "/";
    const trail: Heading[] = []; // the open headings above the current one (level 3 and deeper)
    /** The page of the nearest section above, for sections that don't name their own page. */
    let inheritedPage = "/";

    headings.forEach((h, idx) => {
        const bodyLines = lines.slice(h.line + 1, headings[idx + 1]?.line ?? lines.length);
        const bodyRaw = bodyLines.join("\n");

        if (h.level <= 2) {
            const n = number(h);
            area = n ? PIECE_AREAS[n] : undefined;
            sectionTitle = h.title.replace(/^\d{2}\.\s*/, "");
            trail.length = 0;
            sectionPage = area ? (sitePath(bodyRaw) ?? AREA_PAGE[area]) : "/";
            inheritedPage = sectionPage;
            // A top section with its own text (09, the confirmation register, has no subsections).
            if (area) addSection(h.title.replace(/^\d{2}\.\s*/, ""), [], bodyLines, area, sectionPage, MIN_TOP_SECTION_CHARS);
            return;
        }
        while (trail.length && trail[trail.length - 1].level >= h.level) trail.pop();
        const parents = trail.map((t) => t.title);
        trail.push(h);
        if (!area || SKIP_HEADING.test(h.title)) return;

        const ownPage = sitePath(bodyRaw);
        if (h.level === 3) inheritedPage = ownPage ?? sectionPage;
        const url = ownPage ?? inheritedPage;

        const question = h.title.match(QUESTION_HEADING);
        if (question) {
            const [, id, asked] = question;
            const variantsLine = bodyLines.find((l) => VARIANTS_LINE.test(l.trim()));
            const variants = variantsLine ? plainLinks(variantsLine.trim().replace(VARIANTS_LINE, "")) : "";
            const rest = tidy(bodyLines.filter((l) => l !== variantsLine));
            const fullText = `Question: ${asked}\n${rest}`;
            pieces.push({
                key: uniqueKey(id),
                area,
                title: asked,
                text: [`Question: ${asked}`, variants && `Also asked as: ${variants}`, rest].filter(Boolean).join("\n").slice(0, 6000),
                fullText,
                url,
            });
            return;
        }

        addSection(h.title, parents, bodyLines, area, url);
    });

    return { hash, snapshot, core, pieces };
}

let cached: ParsedKnowledge | undefined;

/** The parsed master file, read once per server instance. */
export async function loadKnowledge(): Promise<ParsedKnowledge> {
    if (!cached) cached = parseKnowledge(await readFile(KNOWLEDGE_FILE, "utf8"));
    return cached;
}
