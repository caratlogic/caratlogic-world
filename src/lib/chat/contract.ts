/**
 * What the chat widget and /api/chat send each other. Shared by both sides, so it imports nothing
 * from the server.
 */

export const CHAT_LOCALES = ["en", "nl", "fr", "de", "it", "es"] as const;
export type ChatLocale = (typeof CHAT_LOCALES)[number];

export type ChatTurn = { role: "user" | "assistant"; content: string };

export type ChatRequestBody = {
    message: string;
    locale: ChatLocale;
    /** The last few messages, oldest first, for follow-up questions. */
    history: ChatTurn[];
    /** The page the visitor is on, without the language prefix (helps "this feature" questions). */
    page?: string;
};

/** A next step the widget shows as a button; the widget knows each one's label and link. */
export type ChatAction = "demo" | "query" | "pricing" | "email" | "phone";

/** The connections the website has a page for (the slugs of src/components/site/integrations.ts). */
export const CHAT_INTEGRATIONS = ["rapnet", "vdb", "nivoda", "idex", "peppol", "ksef", "gst-e-invoicing"] as const;
export type ChatIntegration = (typeof CHAT_INTEGRATIONS)[number];

/**
 * How an answer's points are laid out: none (text), what the visitor gets (highlights), how to do
 * something in order (steps), or choices side by side (options).
 */
export const CHAT_LAYOUTS = ["text", "highlights", "steps", "options"] as const;
export type ChatLayout = (typeof CHAT_LAYOUTS)[number];

export type ChatQuoteLine = { kind: "plan" | "modules" | "apiKeys" | "users" | "kyc"; count: number; amount: number };
/** users: the active users the package includes. */
export type ChatQuote = { plan: "standard" | "premium" | "enterprise"; users: number; lines: ChatQuoteLine[]; total: number };

export type ChatReply = {
    answer: string;
    /** Each "**Label**: text", built by the server from the AI's label and text. */
    points: string[];
    /** Missing on answers saved before layouts existed. */
    layout?: ChatLayout;
    closing: string;
    /** Prices worked out by code for the setup the visitor asked about. */
    quotes: ChatQuote[];
    /** A website page about the answer ("Read more"), without the language prefix. */
    link?: { title: string; url: string };
    actions: ChatAction[];
    /** Connections to show as a card; empty when the answer isn't about them. */
    integrations: ChatIntegration[];
};

export type ChatResponseBody =
    | { ok: true; reply: ChatReply }
    /**
     * limit: the visitor's (or the site's) daily answers are used up.
     * tooFast: too many messages in one minute; the same question works a minute later.
     * unavailable: not configured, or the AI or database didn't answer; the widget offers the contact options.
     * invalid: an empty or malformed message.
     */
    | { ok: false; reason: "limit" | "tooFast" | "unavailable" | "invalid" };

/** enabled: show the chat at all (CHAT_ENABLED); available: configured, so it can answer (else the widget offers the contact options). */
export type ChatStatusBody = { enabled: boolean; available: boolean };
