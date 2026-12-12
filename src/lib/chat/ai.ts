import { chatConfig } from "./config";

/**
 * Every AI call goes through here: OpenAI's REST API with fetch (no SDK needed).
 *
 * - Answers: the models in CHAT_AI_MODELS are tried in order. A failing model is skipped for a while
 *   (busy: 1 minute; no quota or unknown model: 1 day; refused key: every model for 10 minutes).
 * - Embeddings: one fixed model, never swapped, because vectors from another model can't be compared.
 * - The key never appears in an error message.
 */

export type ChatMessage = { role: "system" | "user" | "assistant"; content: string };

export type ChatRequest = {
    messages: ChatMessage[];
    maxTokens: number;
    /** Answer as JSON in exactly this shape (OpenAI structured outputs). */
    json: { name: string; schema: Record<string, unknown> };
};

export type ChatResult = { content: string; cutOff: boolean; model: string; inputTokens: number; outputTokens: number; cachedTokens: number };

export class AiUnavailableError extends Error {
    constructor(public readonly reasons: string[]) {
        super(reasons.length ? `No AI model answered: ${reasons.join("; ")}` : "OPENAI_API_KEY is not set");
    }
}

class ApiError extends Error {
    constructor(
        message: string,
        public readonly status: number,
        public readonly code: string,
    ) {
        super(message);
    }
}

type FailureKind = "auth" | "quota" | "busy" | "missing" | "other";

/** Sorts a failure by its text as well as its status: a 429 can mean "busy" or "out of credit". */
export function classify(err: unknown): FailureKind {
    const e = err as { status?: number; code?: string; message?: string };
    const text = `${e.code ?? ""} ${e.message ?? ""}`;
    if (e.status === 401 || /invalid.?api.?key|incorrect api key/i.test(text)) return "auth";
    if (/insufficient_quota|quota|billing|exceeded your current/i.test(text)) return "quota";
    if (e.status === 429 || e.status === 503 || /rate.?limit|overloaded|too many/i.test(text)) return "busy";
    if (e.status === 404 || /model.{0,60}(not.?found|does not exist)|model_not_found/i.test(text)) return "missing";
    return "other";
}

const hideKey = (s: string) => {
    const key = chatConfig.openAiKey();
    return (key ? s.split(key).join("[key]") : s).replace(/sk-[A-Za-z0-9_-]{8,}/g, "sk-[hidden]");
};

async function post<T>(endpoint: string, body: unknown, timeoutMs: number): Promise<T> {
    const key = chatConfig.openAiKey();
    if (!key) throw new AiUnavailableError([]);
    const res = await fetch(`${chatConfig.openAiUrl()}${endpoint}`, {
        method: "POST",
        headers: { "content-type": "application/json", authorization: `Bearer ${key}` },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(timeoutMs),
        cache: "no-store",
    });
    const data = (await res.json().catch(() => ({}))) as { error?: { message?: string; code?: string; type?: string } } & T;
    if (!res.ok) throw new ApiError(hideKey(data.error?.message ?? `OpenAI answered ${res.status}`), res.status, data.error?.code ?? data.error?.type ?? "");
    return data;
}

// --------------------------------------------------------------------------- answers

/** "model" → time (ms) until which it is skipped. In memory: a restart tries every model again. */
const skipUntil = new Map<string, number>();

type CompletionResponse = {
    choices?: Array<{ message?: { content?: string | null }; finish_reason?: string }>;
    usage?: { prompt_tokens?: number; completion_tokens?: number; prompt_tokens_details?: { cached_tokens?: number } };
};

/** The request body for one model. GPT-5 and later take max_completion_tokens; older ones max_tokens. */
function completionBody(model: string, request: ChatRequest): Record<string, unknown> {
    const modern = /^(gpt-[5-9]|o\d)/i.test(model);
    return {
        model,
        messages: request.messages,
        ...(modern ? { max_completion_tokens: request.maxTokens, reasoning_effort: "none" } : { max_tokens: request.maxTokens, temperature: 0.2 }),
        response_format: { type: "json_schema", json_schema: { name: request.json.name, strict: true, schema: request.json.schema } },
    };
}

export async function chat(request: ChatRequest): Promise<ChatResult> {
    const reasons: string[] = [];
    const models = chatConfig.models();
    const now = Date.now();
    for (const model of models) {
        if ((skipUntil.get(model) ?? 0) > now) {
            reasons.push(`${model}: skipped for now`);
            continue;
        }
        try {
            const data = await post<CompletionResponse>("/chat/completions", completionBody(model, request), 25_000);
            const choice = data.choices?.[0];
            return {
                content: choice?.message?.content ?? "",
                cutOff: choice?.finish_reason === "length",
                model,
                inputTokens: data.usage?.prompt_tokens ?? 0,
                outputTokens: data.usage?.completion_tokens ?? 0,
                cachedTokens: data.usage?.prompt_tokens_details?.cached_tokens ?? 0,
            };
        } catch (err) {
            if (err instanceof AiUnavailableError) throw err;
            const kind = classify(err);
            const message = hideKey(String((err as Error)?.message ?? err)).slice(0, 200);
            reasons.push(`${model}: ${kind} (${message})`);
            console.error(`[chat] ${model} failed (${kind}): ${message}`);
            if (kind === "auth") {
                for (const m of models) skipUntil.set(m, now + 10 * 60_000);
                break;
            }
            if (kind === "quota" || kind === "missing") skipUntil.set(model, now + 24 * 60 * 60_000);
            if (kind === "busy") skipUntil.set(model, now + 60_000);
        }
    }
    throw new AiUnavailableError(reasons);
}

// --------------------------------------------------------------------------- embeddings

const EMBED_BATCH = 10;

type EmbeddingResponse = { data?: Array<{ index: number; embedding: number[] }>; usage?: { total_tokens?: number } };

/** Texts as vectors, in order. */
export async function embed(texts: string[]): Promise<{ vectors: number[][]; tokens: number }> {
    const model = chatConfig.embeddingModel();
    const dimensions = chatConfig.embeddingDimensions();
    const vectors: number[][] = [];
    let tokens = 0;
    for (let i = 0; i < texts.length; i += EMBED_BATCH) {
        const data = await post<EmbeddingResponse>("/embeddings", { model, input: texts.slice(i, i + EMBED_BATCH), dimensions, encoding_format: "float" }, 30_000);
        tokens += data.usage?.total_tokens ?? 0;
        // Rows may come back out of order; `index` says which input each belongs to.
        for (const row of [...(data.data ?? [])].sort((a, b) => a.index - b.index)) {
            if (row.embedding.length !== dimensions) throw new Error(`Expected ${dimensions} numbers per vector, got ${row.embedding.length}`);
            vectors.push(row.embedding);
        }
    }
    if (vectors.length !== texts.length) throw new Error(`Asked for ${texts.length} vectors, got ${vectors.length}`);
    return { vectors, tokens };
}

export async function embedOne(text: string): Promise<number[]> {
    return (await embed([text])).vectors[0];
}
