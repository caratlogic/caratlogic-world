import { createHash } from "node:crypto";
import { CHAT_CAPS, chatConfig } from "./config";

/**
 * Daily and per-minute limits, kept in memory because the website's database user is read-only.
 * Each server instance counts on its own, so these are a safety net against floods and runaway
 * cost, not exact quotas. Visitors are told apart by a hash of their IP address (never stored).
 */

type Counter = { day: string; count: number; minute: number; inMinute: number };

const visitors = new Map<string, Counter>();
let site = { day: "", count: 0 };

const today = () => new Date().toISOString().slice(0, 10);

// The fewest addresses seen in x-forwarded-for, on globalThis so every route shares it.
const seen = globalThis as unknown as { __chatProxyHops?: number };

/** The addresses in x-forwarded-for, in order. */
export const forwardedFor = (headers: Headers): string[] =>
    (headers.get("x-forwarded-for") ?? "")
        .split(",")
        .map((ip) => ip.trim())
        .filter(Boolean);

/**
 * The visitor's IP address from x-forwarded-for. A visitor can write made-up addresses at the start of that
 * header; the hosting (CloudFront, then any proxy behind it) adds the real ones at the end. So the real one is
 * CHAT_TRUSTED_PROXY_HOPS places from the end (the detailed /api/chat/status shows the number to set).
 * Until that is set, the shortest list seen is used: right for ordinary traffic, but on a server that has just
 * started and only had made-up lists, it can be fooled, and only the site's own limit holds.
 * Without a usable address, visitors share one allowance.
 */
export function visitorIp(headers: Headers): string {
    const list = forwardedFor(headers);
    if (!list.length) return "unknown";
    const hops = chatConfig.trustedProxyHops();
    if (hops) return list[list.length - hops] ?? "unknown";
    seen.__chatProxyHops = Math.min(seen.__chatProxyHops ?? list.length, list.length);
    return list[list.length - seen.__chatProxyHops];
}

/** A short hash of the visitor's IP address. */
export function visitorId(headers: Headers): string {
    const ip = visitorIp(headers);
    return createHash("sha256").update(ip).digest("hex").slice(0, 16);
}

/** Reserves one AI answer. "limit": today's allowance (the visitor's or the site's) is used up; "tooFast": too many in this minute. */
export function reserveAnswer(visitor: string): "ok" | "limit" | "tooFast" {
    const day = today();
    const minute = Math.floor(Date.now() / 60_000);
    if (site.day !== day) site = { day, count: 0 };
    if (site.count >= CHAT_CAPS.siteDaily()) return "limit";

    let c = visitors.get(visitor);
    if (!c || c.day !== day) {
        c = { day, count: 0, minute, inMinute: 0 };
        visitors.set(visitor, c);
    }
    if (c.minute !== minute) {
        c.minute = minute;
        c.inMinute = 0;
    }
    if (c.count >= CHAT_CAPS.visitorDaily()) return "limit";
    if (c.inMinute >= CHAT_CAPS.visitorPerMinute()) return "tooFast";

    c.count++;
    c.inMinute++;
    site.count++;
    // Yesterday's visitors are forgotten, so the map can't grow without end.
    if (visitors.size > 5000) for (const [id, v] of visitors) if (v.day !== day) visitors.delete(id);
    return "ok";
}

/** Today's answers and visitors on this server instance (each instance counts on its own), for the status report. */
export function usageToday(): { day: string; answers: number; visitors: number } {
    const day = today();
    let count = 0;
    for (const v of visitors.values()) if (v.day === day && v.count > 0) count++;
    return { day, answers: site.day === day ? site.count : 0, visitors: count };
}

/**
 * Gives the visitor their answer back when the AI or the database didn't answer. The per-minute and whole-site
 * counts stay, so failures caused on purpose can't be used to get past them.
 */
export function releaseAnswer(visitor: string): void {
    const c = visitors.get(visitor);
    if (c && c.count > 0) c.count--;
}
