/**
 * Chatbot settings, all from the server's environment (.env.local locally, Amplify in production).
 * Nothing here is sent to the browser.
 *
 *   CHATBOT_MONGODB_URI_READ   read-only user: the live website (search only)
 *   CHATBOT_MONGODB_URI_WRITE  read-write user: only the scripts in scripts/chat (build the knowledge)
 *   CHATBOT_MONGODB_DB         database name
 *   OPENAI_API_KEY             embeddings + answers
 *   CHAT_AI_MODELS             answer models, tried in order (comma-separated)
 *   CHAT_STATUS_KEY            secret for the detailed /api/chat/status check
 *   CHAT_TRUSTED_PROXY_HOPS    addresses the hosting adds to x-forwarded-for (that check shows the number)
 *   CHAT_POLISH                false skips the proofreading pass on answers (on by default)
 */

const num = (name: string, fallback: number) => {
    const value = Number(process.env[name]);
    return Number.isFinite(value) && value > 0 ? value : fallback;
};

const text = (name: string, fallback = "") => (process.env[name] ?? "").trim() || fallback;

export const chatConfig = {
    /** Set CHAT_ENABLED=false to hide the chat everywhere without a code change. */
    enabled: () => text("CHAT_ENABLED", "true").toLowerCase() !== "false",
    readUri: () => text("CHATBOT_MONGODB_URI_READ"),
    writeUri: () => text("CHATBOT_MONGODB_URI_WRITE"),
    dbName: () => text("CHATBOT_MONGODB_DB"),
    openAiKey: () => text("OPENAI_API_KEY"),
    openAiUrl: () => text("OPENAI_BASE_URL", "https://api.openai.com/v1").replace(/\/+$/, ""),
    models: () =>
        text("CHAT_AI_MODELS", "gpt-6-luna")
            .split(",")
            .map((m) => m.trim())
            .filter(Boolean),
    /** Never switched automatically: vectors from another model can't be compared with the stored ones. */
    embeddingModel: () => text("CHAT_EMBEDDING_MODEL", "text-embedding-3-large"),
    embeddingDimensions: () => num("CHAT_EMBEDDING_DIMENSIONS", 1024),
    statusKey: () => text("CHAT_STATUS_KEY"),
    /** How many addresses the hosting adds to x-forwarded-for; 0 when not set (see visitorIp in limits.ts). */
    trustedProxyHops: () => Math.floor(num("CHAT_TRUSTED_PROXY_HOPS", 0)),
    /** The proofreading pass on every answer (src/lib/chat/polish.ts); set CHAT_POLISH=false to skip it. */
    polish: () => text("CHAT_POLISH", "true").toLowerCase() !== "false",
};

/**
 * Hard caps on what one answer can cost, so the most a day can cost is known in advance.
 * Each can be changed in the environment.
 */
export const CHAT_CAPS = {
    /** Longest question a visitor can send (~125 tokens). */
    questionChars: () => num("CHAT_MAX_QUESTION_CHARS", 500),
    /** Earlier messages sent along for follow-up questions, and the length of each. */
    historyMessages: () => num("CHAT_MAX_HISTORY_MESSAGES", 6),
    historyChars: () => num("CHAT_MAX_HISTORY_CHARS", 600),
    /** Knowledge pieces found per question, and their total length (~2,500 tokens). */
    facts: () => num("CHAT_MAX_FACTS", 6),
    factsChars: () => num("CHAT_MAX_FACTS_CHARS", 10000),
    /** Longest answer the AI may write, as JSON. */
    answerTokens: () => num("CHAT_MAX_ANSWER_TOKENS", 500),
    /** AI answers per visitor per day, and for the whole site per day (per server instance). */
    visitorDaily: () => num("CHAT_DAILY_LIMIT_PER_VISITOR", 30),
    siteDaily: () => num("CHAT_DAILY_LIMIT_TOTAL", 1500),
    /** Messages per visitor per minute (stops scripted floods). */
    visitorPerMinute: () => num("CHAT_LIMIT_PER_MINUTE", 8),
};

/** What is missing for the chat to answer; empty when it can. */
export function missingSettings(): string[] {
    const missing: string[] = [];
    if (!chatConfig.openAiKey()) missing.push("OPENAI_API_KEY");
    if (!chatConfig.readUri()) missing.push("CHATBOT_MONGODB_URI_READ");
    if (!chatConfig.dbName()) missing.push("CHATBOT_MONGODB_DB");
    if (!chatConfig.models().length) missing.push("CHAT_AI_MODELS");
    return missing;
}
