import { NextResponse } from "next/server";
import { answerQuestion } from "@/lib/chat/answer";
import { CHAT_CAPS, chatConfig, missingSettings } from "@/lib/chat/config";
import { CHAT_LOCALES, type ChatLocale, type ChatRequestBody, type ChatResponseBody, type ChatTurn } from "@/lib/chat/contract";
import { releaseAnswer, reserveAnswer, visitorId } from "@/lib/chat/limits";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const reply = (body: ChatResponseBody, status = 200) => NextResponse.json(body, { status, headers: { "cache-control": "no-store" } });

/** Cut to a length, without half characters (a cut-off emoji), which the AI service would refuse. */
const cut = (text: string, length: number) => text.slice(0, length).toWellFormed();

/** The request, checked and trimmed to the caps; undefined when it isn't usable. */
function readBody(data: unknown): (Required<Omit<ChatRequestBody, "page">> & { page?: string }) | undefined {
    if (!data || typeof data !== "object") return undefined;
    const body = data as Partial<ChatRequestBody>;
    const message = typeof body.message === "string" ? cut(body.message.trim(), CHAT_CAPS.questionChars()) : "";
    if (!message) return undefined;
    const locale: ChatLocale = CHAT_LOCALES.includes(body.locale as ChatLocale) ? (body.locale as ChatLocale) : "en";
    const history: ChatTurn[] = Array.isArray(body.history)
        ? body.history
              .filter((t): t is ChatTurn => !!t && (t.role === "user" || t.role === "assistant") && typeof t.content === "string" && t.content.trim() !== "")
              .slice(-CHAT_CAPS.historyMessages())
              .map((t) => ({ role: t.role, content: cut(t.content, CHAT_CAPS.historyChars()) }))
        : [];
    const page = typeof body.page === "string" && /^\/[\w\-/]{0,120}$/.test(body.page) ? body.page : undefined;
    return { message, locale, history, page };
}

/**
 * Only our own pages may use the chat. Browsers say where a request comes from (sec-fetch-site), and can't send
 * JSON from another website without asking us first, which this route never allows. This stops other websites
 * from using our chat; it can't stop a script, which the limits are for.
 */
function fromOurSite(request: Request): boolean {
    const site = request.headers.get("sec-fetch-site");
    return (!site || site === "same-origin") && (request.headers.get("content-type") ?? "").toLowerCase().startsWith("application/json");
}

export async function POST(request: Request) {
    if (!fromOurSite(request)) return reply({ ok: false, reason: "invalid" }, 403);
    if (!chatConfig.enabled() || missingSettings().length) return reply({ ok: false, reason: "unavailable" }, 503);

    const input = readBody(await request.json().catch(() => undefined));
    if (!input) return reply({ ok: false, reason: "invalid" }, 400);

    const visitor = visitorId(request.headers);
    const allowed = reserveAnswer(visitor);
    if (allowed !== "ok") return reply({ ok: false, reason: allowed }, 429);

    try {
        const result = await answerQuestion(input);
        console.info(`[chat] ${result.model} · in ${result.usage.input} (cached ${result.usage.cached}) · out ${result.usage.output} · facts ${result.facts.map((f) => f.key).join(",") || "none"}`);
        return reply({ ok: true, reply: result.reply });
    } catch (err) {
        // The answer wasn't given, so it doesn't count towards the visitor's day.
        releaseAnswer(visitor);
        console.error("[chat] could not answer:", err instanceof Error ? err.message : err);
        return reply({ ok: false, reason: "unavailable" }, 503);
    }
}
