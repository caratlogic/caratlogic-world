import { NextResponse } from "next/server";

/**
 * GET /api/system-status
 *   The live status of CaratLogic's services for the home page's Trust section, read from the public status
 *   page's API (status.caratlogic.com, run on Uptimepage): the overall state, and per service its current state,
 *   uptime and last 90 days (one entry per day, oldest first). Cached for a minute.
 */

const SOURCE = "https://status.caratlogic.com/api/public/v1/status";
export const revalidate = 60;

type UpstreamComponent = { name?: string; current_status?: string; uptime_pct?: number; history?: unknown[] };
type Upstream = {
    overall?: { state?: string; label?: string };
    generated_at?: string;
    groups?: { components?: UpstreamComponent[] }[];
};

/** A day in a service's history: no downtime, a little (under 20 min), some (20–60 min), a lot (an hour or more),
 *  maintenance, or no data yet. */
export type DayState = "up" | "minor" | "partial" | "major" | "maintenance" | "none";

export type SystemStatus = {
    overall: string;
    checkedAt: string | null;
    components: { name: string; status: string; uptime: number | null; history: DayState[] }[];
};

/** The upstream is open source and may grow new words, so its day states are matched loosely. */
function dayState(v: unknown): DayState {
    const s = String(v ?? "").toLowerCase();
    if (!s || s.includes("no_data") || s === "none" || s === "unknown") return "none";
    if (s.includes("maint")) return "maintenance";
    if (s.includes("operational") || s === "up" || s === "ok") return "up";
    if (s.includes("major") || s.includes("long") || s.includes("hour")) return "major";
    if (s.includes("partial") || s.includes("medium")) return "partial";
    return "minor";
}

export async function GET() {
    try {
        const res = await fetch(SOURCE, { next: { revalidate: 60 }, signal: AbortSignal.timeout(6000), headers: { accept: "application/json" } });
        if (!res.ok) throw new Error(`status page answered ${res.status}`);
        const data = (await res.json()) as Upstream;
        const body: SystemStatus = {
            overall: data.overall?.state ?? "unknown",
            checkedAt: data.generated_at ?? null,
            components: (data.groups ?? [])
                .flatMap((g) => g.components ?? [])
                .map((c) => ({
                    name: c.name ?? "",
                    status: c.current_status ?? "unknown",
                    uptime: typeof c.uptime_pct === "number" ? c.uptime_pct : null,
                    history: (Array.isArray(c.history) ? c.history : []).slice(-90).map(dayState),
                })),
        };
        return NextResponse.json(body, { headers: { "cache-control": "public, s-maxage=60, stale-while-revalidate=300" } });
    } catch {
        return NextResponse.json({ error: "unavailable" }, { status: 502, headers: { "cache-control": "no-store" } });
    }
}
