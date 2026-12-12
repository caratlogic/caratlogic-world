import { chat, embedOne, type ChatMessage } from "./ai";
import { CHAT_CAPS } from "./config";
import { CHAT_INTEGRATIONS, type ChatAction, type ChatLocale, type ChatReply, type ChatTurn } from "./contract";
import { loadKnowledge } from "./knowledge";
import { pricingFacts, quotesFor, describeQuote, type QuoteRequest } from "./pricing";
import { ANSWER_SCHEMA, systemPrompt } from "./prompts";
import { findFacts, type Fact } from "./search";

/**
 * One visitor message → one reply:
 *   1. find the knowledge pieces closest in meaning to the question (vector search);
 *   2. the AI writes the answer from the core knowledge, the pricing page and those pieces, as JSON;
 *   3. code reads the JSON, works out any prices, and picks the "Read more" page.
 */

export type AnswerInput = { message: string; locale: ChatLocale; history: ChatTurn[]; page?: string };
export type AnswerResult = { reply: ChatReply; model: string; facts: Fact[]; usage: { input: number; output: number; cached: number } };

/** Short follow-ups ("and for 5 users?") are searched together with the question before them. */
function searchText(message: string, history: ChatTurn[]): string {
    const words = message.trim().split(/\s+/).length;
    const previous = [...history].reverse().find((t) => t.role === "user")?.content;
    return words <= 6 && previous ? `${previous}\n${message}` : message;
}

/** The facts as numbered text, best first, cut to the total budget (the least relevant text is cut). */
function numberedFacts(facts: Fact[]): string {
    const budget = CHAT_CAPS.factsChars();
    const parts: string[] = [];
    let used = 0;
    for (const [i, f] of facts.entries()) {
        const block = `[${i + 1}] ${f.text}`;
        const room = budget - used;
        if (room < 300) break;
        parts.push(block.length > room ? `${block.slice(0, room)}…` : block);
        used += Math.min(block.length, room) + 2;
    }
    return parts.join("\n\n");
}

export async function buildMessages(input: AnswerInput, facts: Fact[]): Promise<ChatMessage[]> {
    const knowledge = await loadKnowledge();
    const system = systemPrompt({ locale: input.locale, core: knowledge.core, pricing: pricingFacts(), snapshot: knowledge.snapshot });
    const history: ChatMessage[] = input.history.slice(-CHAT_CAPS.historyMessages()).map((t) => ({ role: t.role, content: t.content.slice(0, CHAT_CAPS.historyChars()) }));
    const page = input.page ? `\n\nThe visitor is on the page ${input.page}.` : "";
    return [
        { role: "system", content: system },
        ...history,
        { role: "user", content: `FACTS:\n${facts.length ? numberedFacts(facts) : "(none found for this message)"}${page}\n\nQUESTION: ${input.message}` },
    ];
}

type RawReply = { answer: string; points: string[]; closing: string; offTopic: boolean; source: number; actions: string[]; quote: QuoteRequest | null; integrations: string[] };

const ACTIONS: readonly ChatAction[] = ["demo", "query", "pricing", "email", "phone"];

/** Reads the AI's JSON; a reply that isn't valid JSON (e.g. cut off) is used as plain text. */
export function readReply(raw: string): RawReply {
    const empty: RawReply = { answer: "", points: [], closing: "", offTopic: false, source: 0, actions: [], quote: null, integrations: [] };
    const json = raw.trim().replace(/^```(?:json)?\s*|\s*```$/g, "");
    try {
        const data = JSON.parse(json) as Partial<RawReply>;
        const list = (v: unknown) => (Array.isArray(v) ? v.map((i) => String(i ?? "").trim()).filter(Boolean) : []);
        return {
            answer: String(data.answer ?? "").trim(),
            points: list(data.points),
            closing: String(data.closing ?? "").trim(),
            offTopic: data.offTopic === true,
            source: Number.isInteger(data.source) ? Number(data.source) : 0,
            actions: list(data.actions),
            quote: data.quote && typeof data.quote === "object" ? data.quote : null,
            integrations: list(data.integrations),
        };
    } catch {
        const answer = json.match(/"answer"\s*:\s*"((?:[^"\\]|\\.)*)"/)?.[1];
        return { ...empty, answer: answer ? answer.replace(/\\n/g, "\n").replace(/\\"/g, '"') : json };
    }
}

const FACT_NUMBERS = /\s*\[\d+(?:\s*,\s*\d+)*\]/g;
const EMPTY_ITEM = /^\s*(\d+[.)]|[-*•])\s*$/;

/** Removes fact numbers the AI sometimes writes, empty list items and, when cut off, the half sentence. */
export function tidy(text: string, cutOff = false): string {
    let out = text
        .replace(FACT_NUMBERS, "")
        .split("\n")
        .filter((l) => !EMPTY_ITEM.test(l))
        .join("\n")
        .replace(/\n{3,}/g, "\n\n")
        .trim();
    if (cutOff && !/[.!?]$/.test(out)) {
        const end = Math.max(out.lastIndexOf(". "), out.lastIndexOf("! "), out.lastIndexOf("? "));
        if (end > 0) out = out.slice(0, end + 1);
    }
    return out.replace(/:\s*$/, ".");
}

export async function answerQuestion(input: AnswerInput): Promise<AnswerResult> {
    const vector = await embedOne(searchText(input.message, input.history));
    const facts = await findFacts(vector, CHAT_CAPS.facts());
    const result = await chat({
        messages: await buildMessages(input, facts),
        maxTokens: CHAT_CAPS.answerTokens(),
        json: { name: "chat_answer", schema: ANSWER_SCHEMA },
    });
    const raw = readReply(result.content);

    const quotes = !raw.offTopic && raw.quote ? quotesFor(raw.quote) : [];
    const source = raw.source > 0 ? facts[raw.source - 1] : undefined;
    const reply: ChatReply = {
        answer: tidy(raw.answer, result.cutOff),
        points: raw.offTopic ? [] : raw.points.map((p) => tidy(p)).filter(Boolean).slice(0, 5),
        closing: tidy(raw.closing),
        quotes,
        ...(source && !raw.offTopic && source.url !== "/" ? { link: { title: source.title, url: source.url } } : {}),
        actions: raw.offTopic ? [] : [...new Set(raw.actions)].filter((a): a is ChatAction => (ACTIONS as readonly string[]).includes(a)).slice(0, 2),
        integrations: raw.offTopic ? [] : CHAT_INTEGRATIONS.filter((i) => raw.integrations.includes(i)),
    };
    // A price breakdown always comes with the pricing page.
    if (quotes.length && !reply.actions.includes("pricing")) reply.actions = (["pricing", ...reply.actions] as ChatAction[]).slice(0, 2);
    if (quotes.length) console.info(`[chat] quote: ${quotes.map(describeQuote).join(" | ")}`);

    return { reply, model: result.model, facts, usage: { input: result.inputTokens, output: result.outputTokens, cached: result.cachedTokens } };
}
