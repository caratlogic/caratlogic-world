import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { embedOne } from "@/lib/chat/ai";
import { CHAT_CAPS, chatConfig, missingSettings } from "@/lib/chat/config";
import type { ChatStatusBody } from "@/lib/chat/contract";
import { COLLECTIONS, KNOWLEDGE_INDEX, readDb, type KnowledgeDoc, type MetaDoc } from "@/lib/chat/db";
import { loadKnowledge } from "@/lib/chat/knowledge";
import { forwardedFor, usageToday, visitorIp } from "@/lib/chat/limits";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * GET /api/chat/status
 *   Public: { enabled, available } — whether the chat is switched on, and configured to answer (the widget asks this).
 *
 * GET /api/chat/status?key=<CHAT_STATUS_KEY>[&test=ai][&pieces=1]
 *   For the team after a deploy: a summary of yes/no checks, then the settings, the knowledge (pieces per
 *   area), how answers are made, today's usage and the database. Never a secret's value. `test=ai` also
 *   makes one tiny embedding call to prove the OpenAI key works (costs a fraction of a cent); `pieces=1`
 *   lists every knowledge piece (title, area, page).
 */

const noStore = { "cache-control": "no-store" };

let lastAiTest = 0;

function keyMatches(given: string | null): boolean {
    const expected = chatConfig.statusKey();
    if (!expected || !given) return false;
    const a = Buffer.from(given);
    const b = Buffer.from(expected);
    return a.length === b.length && timingSafeEqual(a, b);
}

const errorText = (err: unknown) => (err instanceof Error ? err.message : String(err)).replace(/mongodb(\+srv)?:\/\/[^\s]+/gi, "mongodb://[hidden]").slice(0, 200);

export async function GET(request: Request) {
    // Every page view asks this, which teaches visitorIp() how many addresses the hosting adds.
    visitorIp(request.headers);
    const url = new URL(request.url);
    const missing = missingSettings();
    const available = chatConfig.enabled() && missing.length === 0;
    if (!keyMatches(url.searchParams.get("key"))) return NextResponse.json({ enabled: chatConfig.enabled(), available } satisfies ChatStatusBody, { headers: noStore });

    const knowledge = await loadKnowledge();
    const report: Record<string, unknown> = {
        available,
        enabled: chatConfig.enabled(),
        settings: {
            openAiKeyConfigured: Boolean(chatConfig.openAiKey()),
            readDatabaseConfigured: Boolean(chatConfig.readUri()),
            databaseName: chatConfig.dbName() || null,
            models: chatConfig.models(),
            embeddingModel: `${chatConfig.embeddingModel()} (${chatConfig.embeddingDimensions()})`,
            missing,
        },
        // Opened in a normal browser, "addressesReceived" is the number to set as CHAT_TRUSTED_PROXY_HOPS.
        visitorLimit: { addressesReceived: forwardedFor(request.headers).length, trustedProxyHops: chatConfig.trustedProxyHops() || "not set" },
        knowledgeFile: {
            snapshot: knowledge.snapshot,
            pieces: knowledge.pieces.length,
            coreChars: knowledge.core.length,
            piecesByArea: knowledge.pieces.reduce<Record<string, number>>((n, p) => ({ ...n, [p.area]: (n[p.area] ?? 0) + 1 }), {}),
            ...(url.searchParams.get("pieces") === "1" ? { list: knowledge.pieces.map((p) => ({ key: p.key, area: p.area, title: p.title, page: p.url })) } : {}),
        },
        // How each answer is made, and the limits that cap what a day can cost.
        answers: {
            proofreading: chatConfig.polish() ? "on" : "off (CHAT_POLISH=false)",
            maxAnswerTokens: CHAT_CAPS.answerTokens(),
            factsPerQuestion: CHAT_CAPS.facts(),
            earlierMessagesSent: CHAT_CAPS.historyMessages(),
            longestQuestionChars: CHAT_CAPS.questionChars(),
            dailyLimitPerVisitor: CHAT_CAPS.visitorDaily(),
            dailyLimitWholeSite: CHAT_CAPS.siteDaily(),
            messagesPerMinutePerVisitor: CHAT_CAPS.visitorPerMinute(),
        },
        // Counted in memory on the server instance that answered this request (a restart starts again at 0).
        usageToday: usageToday(),
        howToUse: {
            testOpenAiKey: "add &test=ai to the link (at most once a minute)",
            listKnowledgePieces: "add &pieces=1 to the link",
        },
    };

    try {
        const db = await readDb();
        await db.command({ ping: 1 });
        const chunks = db.collection<KnowledgeDoc>(COLLECTIONS.knowledge);
        const [count, meta, indexes] = await Promise.all([
            chunks.estimatedDocumentCount(),
            db.collection<MetaDoc>(COLLECTIONS.meta).findOne({ _id: "knowledge" }),
            chunks
                .listSearchIndexes(KNOWLEDGE_INDEX)
                .toArray()
                .catch((err: unknown) => [{ error: errorText(err) }]),
        ]);
        const index = indexes[0] as { status?: string; queryable?: boolean; error?: string } | undefined;
        report.database = {
            connected: true,
            knowledgeChunks: count,
            builtAt: meta?.builtAt ?? null,
            knowledgeUpToDate: Boolean(meta && meta.fileHash === knowledge.hash && meta.pieces === knowledge.pieces.length && count === knowledge.pieces.length),
            vectorIndex: index ? (index.error ? { error: index.error } : { status: index.status ?? "unknown", queryable: index.queryable ?? false }) : "missing",
        };
    } catch (err) {
        report.database = { connected: false, error: errorText(err) };
    }

    // At most one paid test a minute, in case the link with the key gets around.
    if (url.searchParams.get("test") === "ai" && Date.now() - lastAiTest < 60_000) report.aiKeyWorks = "tested less than a minute ago, try again shortly";
    else if (url.searchParams.get("test") === "ai") {
        lastAiTest = Date.now();
        try {
            await embedOne("status check");
            report.aiKeyWorks = true;
        } catch (err) {
            report.aiKeyWorks = false;
            report.aiError = errorText(err);
        }
    }

    // A plain summary first, so the page answers "is everything all right?" at a glance.
    const db = report.database as { connected?: boolean; knowledgeUpToDate?: boolean; vectorIndex?: unknown } | undefined;
    const index = db?.vectorIndex as { queryable?: boolean } | string | undefined;
    const checks = {
        chatSwitchedOn: chatConfig.enabled(),
        allSettingsPresent: missing.length === 0,
        databaseConnected: Boolean(db?.connected),
        knowledgeUpToDate: Boolean(db?.knowledgeUpToDate),
        searchIndexReady: typeof index === "object" && Boolean(index?.queryable),
        ...(report.aiKeyWorks !== undefined ? { openAiKeyWorks: report.aiKeyWorks === true } : {}),
    };
    const summary = { ok: Object.values(checks).every(Boolean), checks };
    return NextResponse.json({ summary, ...report }, { headers: noStore });
}
