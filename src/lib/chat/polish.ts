import { chat } from "./ai";
import { chatConfig } from "./config";
import type { ChatLocale, ChatReply } from "./contract";
import { LANGUAGE_NAMES } from "./prompts";

/**
 * The last stage of every answer, before it is shown:
 *
 *   1. A proofreading pass (CHAT_POLISH, on unless set to false): a second, short AI call gets the finished
 *      answer, points and closing, and returns them with the grammar, spelling and punctuation fixed, stiff
 *      staff wording made plain, and each sentence of the answer on its own line. It may not change facts:
 *      if its text holds a number the original didn't, the original is kept. Any failure keeps the original.
 *   2. A fixed tidy in code, always: one sentence per line, spacing, typographic apostrophes, a capital at the
 *      start, a full stop at the end of each sentence, a question mark on the closing question, no full stop
 *      after a point.
 */

type Point = { label: string; text: string };
type Draft = { answer: string; points: Point[]; closing: string };

const POLISH_SCHEMA = {
    type: "object",
    additionalProperties: false,
    required: ["answer", "points", "closing"],
    properties: {
        answer: { type: "string" },
        points: {
            type: "array",
            items: { type: "object", additionalProperties: false, required: ["label", "text"], properties: { label: { type: "string" }, text: { type: "string" } } },
        },
        closing: { type: "string" },
    },
};

const editorPrompt = (locale: ChatLocale) => `You are the final proofreader for Emmy, the friendly assistant on the CaratLogic website (software for diamond and gemstone businesses). You get one finished chat reply as JSON and return the same reply, polished, in ${LANGUAGE_NAMES[locale]}.
- Keep the meaning and every fact, name, number and price exactly. Never add information, a claim, a question or a sales line.
- Fix grammar, spelling and punctuation. Use natural, plain wording that a busy diamond dealer understands on the first read: short everyday words, one idea per sentence, no formal or marketing words.
- Rewrite stiff, staff-style phrasing in plain words: "the site shows mobile interface illustrations" becomes "our website shows how it looks on a phone"; "isn't specified" or "isn't published" becomes "our team can confirm that".
- "answer": at most two sentences, each on its own line (separate them with a line break). Keep the **double asterisks** on the same words, never more than two. Every sentence ends with the right punctuation.
- "points": the same items in the same order; drop one only if it repeats the answer. "label" is one to three words with a capital first letter; "text" is a short phrase that reads naturally after the label, with no full stop at the end. No asterisks in points.
- "closing": one short, friendly question ending with a question mark, or an empty string if it was empty.
- Use the typographic apostrophe (’) and keep any emoji where it is.`;

/** "**Label**: text" → { label, text }; a point without a label keeps its text. */
function splitPoint(point: string): Point {
    const m = point.match(/^\*\*([^*\n]+)\*\*\s*:?\s*([\s\S]*)$/);
    return m ? { label: m[1].trim(), text: m[2].trim() } : { label: "", text: point.trim() };
}
const joinPoint = (p: Point) => (p.label && p.text ? `**${p.label}**: ${p.text}` : p.label || p.text);

/** Every number in a text ("€79", "3", "17"): the polish may not bring in one the original didn't have. */
const numbersIn = (text: string) => new Set(text.match(/\d+(?:[.,]\d+)?/g) ?? []);

async function proofread(draft: Draft, locale: ChatLocale): Promise<Draft | null> {
    const result = await chat({
        messages: [
            { role: "system", content: editorPrompt(locale) },
            { role: "user", content: JSON.stringify(draft) },
        ],
        maxTokens: 450,
        json: { name: "chat_polish", schema: POLISH_SCHEMA },
    });
    if (result.cutOff) return null;
    const data = JSON.parse(result.content) as Partial<Draft>;
    const polished: Draft = {
        answer: String(data.answer ?? "").trim(),
        points: Array.isArray(data.points) ? data.points.map((p) => ({ label: String(p?.label ?? "").trim(), text: String(p?.text ?? "").trim() })).filter((p) => p.label || p.text) : [],
        closing: String(data.closing ?? "").trim(),
    };
    // Facts must survive: no empty answer, no lost points, no number the original didn't have.
    if (!polished.answer || polished.points.length > draft.points.length || polished.points.length < draft.points.length - 1) return null;
    const before = numbersIn(JSON.stringify(draft));
    for (const n of numbersIn(JSON.stringify(polished))) if (!before.has(n)) return null;
    return polished;
}

/* ---------------------------------------------------------------- the fixed tidy */

const QUESTIONLESS_END = /[^?？!.…]$/;
/** The gap after a sentence's end mark, before the next sentence's first letter. */
const SENTENCE_GAP = /([.!?…])\s+(?=[A-ZÀ-ÖØ-Ý“"¿¡])/g;
/** Abbreviations whose full stop doesn't end a sentence (e.g., i.e., etc.; z.B., bijv., p.ex.). */
const ABBREVIATION = /(?:^|[\s(])(?:e\.g|i\.e|etc|vs|incl|approx|z\.b|bijv|bv|p\.ex|ca|nr|no)\.$/i;

/** One line or phrase: single spaces, typographic apostrophes, no space before punctuation (French keeps its own). */
function tidyText(text: string, locale: ChatLocale): string {
    let out = text
        .replace(/[ \t]+/g, " ")
        .replace(/([A-Za-zÀ-ÖØ-öø-ÿ])'([A-Za-zÀ-ÖØ-öø-ÿ])/g, "$1’$2")
        .trim();
    if (locale !== "fr") out = out.replace(/ +([,.;:!?])/g, "$1");
    return out;
}

const capitalise = (text: string) => text.charAt(0).toLocaleUpperCase() + text.slice(1);

/** Ends a sentence with a full stop when it has no end mark (bold marks and emoji don't count as one). */
function endSentence(line: string): string {
    const bare = line.replace(/\*+$/, "").trim();
    if (!bare || /[.!?…:]$/.test(bare) || /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]$/u.test(bare)) return line;
    return `${line}.`;
}

function finish(reply: ChatReply, locale: ChatLocale): ChatReply {
    const answer = reply.answer
        // one sentence per line, even when the proofreading pass didn't run
        .replace(SENTENCE_GAP, (gap: string, mark: string, at: number, text: string) => (ABBREVIATION.test(text.slice(Math.max(0, at - 8), at + 1)) ? gap : `${mark}\n`))
        .split("\n")
        .map((line) => tidyText(line, locale))
        .filter(Boolean)
        .map((line) => endSentence(capitalise(line)))
        .join("\n");
    const points = reply.points.map((p) => {
        const { label, text } = splitPoint(p);
        return joinPoint({ label: tidyText(capitalise(label), locale), text: tidyText(text, locale).replace(/[.;]+$/, "") });
    });
    let closing = tidyText(reply.closing, locale);
    if (closing) {
        closing = capitalise(closing);
        if (QUESTIONLESS_END.test(closing)) closing = `${closing}?`;
    }
    return { ...reply, answer, points, closing };
}

/** The finished answer: proofread (when on), then tidied. Never throws. */
export async function polish(reply: ChatReply, locale: ChatLocale): Promise<ChatReply> {
    let out = reply;
    if (chatConfig.polish() && reply.answer) {
        try {
            const draft: Draft = { answer: reply.answer, points: reply.points.map(splitPoint), closing: reply.closing };
            const polished = await proofread(draft, locale);
            if (polished) out = { ...reply, answer: polished.answer, points: polished.points.map(joinPoint), closing: polished.closing };
        } catch (e) {
            console.warn(`[chat] polish skipped: ${e instanceof Error ? e.message : e}`);
        }
    }
    return finish(out, locale);
}
