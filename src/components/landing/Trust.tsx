"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { animate, motion, useInView } from "motion/react";
import { useFormatter, useLocale, useNow, useTranslations } from "next-intl";
import { EASE, Reveal } from "./motion";
import { ScrubHeading } from "./section2-fx";
import { PlatformPill } from "./Platform";
import { REVIEWS, TRUSTPILOT_COUNT, TRUSTPILOT_SCORE, TRUSTPILOT_URL, type Review } from "./trustpilot";
import type { DayState, SystemStatus } from "@/app/api/system-status/route";
import "./trust.css";

/*
 * Trust: the reviews take the whole width: the TrustScore on the left (counting up, the reviewers' countries, the way to
 * Trustpilot) and, on the right, two columns of the real reviews, slightly tilted, drifting at different speeds (paused
 * on hover), each with its key phrase marked. Phones get the score, then one drifting row.
 * Under the reviews, the live status: the overall state, then each service with its uptime and last 90 days as bars
 * (hover a day for its date and what happened), read from status.caratlogic.com through /api/system-status.
 */

const STATUS_URL = "https://status.caratlogic.com/";

/* ---------- small pieces ---------- */

const STAR = "M12 2.5l2.9 6.2 6.6.7-5 4.5 1.4 6.6L12 17.2l-5.9 3.3 1.4-6.6-5-4.5 6.6-.7z";

function Stars({ value, size = 16 }: { value: number; size?: number }) {
    return (
        <span className="tr-stars" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((i) => {
                const fill = Math.max(0, Math.min(1, value - i));
                return (
                    <span key={i} className="tr-star" style={{ width: size, height: size }}>
                        <span className="tr-star-fill" style={{ width: `${fill * 100}%` }} />
                        <svg width={size * 0.62} height={size * 0.62} viewBox="0 0 24 24" aria-hidden="true">
                            <path d={STAR} fill="#ffffff" />
                        </svg>
                    </span>
                );
            })}
        </span>
    );
}

/** A flag from a two-letter country code (regional indicator letters). */
const flag = (code: string) => String.fromCodePoint(...[...code.toUpperCase()].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65));

/** The excerpt with its key phrase marked (a highlighter stroke that draws in once the card is seen). */
function Marked({ text, phrase }: { text: string; phrase: string }): ReactNode {
    const at = text.indexOf(phrase);
    if (at < 0) return text;
    return (
        <>
            {text.slice(0, at)}
            <mark className="tr-mark">{phrase}</mark>
            {text.slice(at + phrase.length)}
        </>
    );
}

/* ---------- reviews ---------- */

function ReviewCard({ r, tilt, hidden = false }: { r: Review; tilt: number; hidden?: boolean }) {
    const t = useTranslations("home.trust.reviews");
    const locale = useLocale();
    const format = useFormatter();
    const regions = useMemo(() => {
        try {
            return new Intl.DisplayNames([locale], { type: "region" });
        } catch {
            return null;
        }
    }, [locale]);
    return (
        // the whole card opens this review on Trustpilot
        <a className="tr-review-link" href={r.url} target="_blank" rel="noopener noreferrer" tabIndex={hidden ? -1 : undefined} aria-label={hidden ? undefined : `${r.title} — ${r.name}, ${t("on")}`}>
        <figure className="tr-review" style={{ rotate: `${tilt}deg` }}>
            <div className="tr-review-top">
                <Stars value={r.rating} size={17} />
                {!locale.startsWith("en") && <span className="tr-review-lang">{t("original")}</span>}
            </div>
            <figcaption className="tr-review-title">{r.title}</figcaption>
            <blockquote className="tr-review-quote" lang="en">
                “<Marked text={r.excerpt} phrase={r.highlight} />”
            </blockquote>
            <div className="tr-review-by">
                <span className="tr-avatar" aria-hidden="true">
                    {r.name.charAt(0)}
                </span>
                <span className="tr-review-who">
                    <strong>{r.name}</strong>
                    <span>
                        <span aria-hidden="true">{flag(r.country)} </span>
                        {regions?.of(r.country) ?? r.country} · {format.dateTime(new Date(`${r.date}T00:00:00Z`), { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })}
                    </span>
                </span>
                <span className="tr-review-go" aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M7 17 17 7M8 7h9v9" />
                    </svg>
                </span>
            </div>
        </figure>
        </a>
    );
}

/** One drifting column (or, on phones, row): the cards twice over, so the loop is seamless. */
function Lane({ reviews, reverse, seconds, horizontal }: { reviews: Review[]; reverse?: boolean; seconds: number; horizontal?: boolean }) {
    const cards = (copy: number) =>
        reviews.map((r, i) => (
            <div key={`${copy}-${i}`} className="tr-lane-item" aria-hidden={copy > 0 || undefined}>
                <ReviewCard r={r} tilt={(i + (reverse ? 1 : 0)) % 2 ? 1.2 : -1.2} hidden={copy > 0} />
            </div>
        ));
    return (
        <div className={horizontal ? "tr-lane tr-lane-x" : "tr-lane"}>
            <div className={reverse ? "tr-lane-track tr-lane-rev" : "tr-lane-track"} style={{ animationDuration: `${seconds}s` }}>
                {cards(0)}
                {cards(1)}
            </div>
        </div>
    );
}

/** Picks reviews by position. */
const order = (...ix: number[]) => ix.map((i) => REVIEWS[i % REVIEWS.length]);

/** The TrustScore: the number counts up and the stars fill one by one when it comes into view. */
function ScorePanel({ compact }: { compact: boolean }) {
    const t = useTranslations("home.trust.reviews");
    const format = useFormatter();
    const locale = useLocale();
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, amount: 0.5 });
    const [shown, setShown] = useState(0);
    useEffect(() => {
        if (!inView) return;
        const run = animate(0, TRUSTPILOT_SCORE, { duration: 1.1, ease: EASE, onUpdate: setShown });
        return () => run.stop();
    }, [inView]);
    const regions = useMemo(() => {
        try {
            return new Intl.DisplayNames([locale], { type: "region" });
        } catch {
            return null;
        }
    }, [locale]);
    const countries = [...new Set(REVIEWS.map((r) => r.country))];
    return (
        <div ref={ref} className="tr-summary">
            <span className="tr-kicker">{t("heading")}</span>
            <div className="tr-score">
                <div className="tr-score-num" aria-label={format.number(TRUSTPILOT_SCORE, { minimumFractionDigits: 1 })}>
                    {format.number(shown, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
                </div>
                <div className="tr-score-meta">
                    <Stars value={inView ? TRUSTPILOT_SCORE : 0} size={compact ? 20 : 24} />
                    <span className="tr-score-text">
                        <strong>{t("great")}</strong> · {t("count", { count: TRUSTPILOT_COUNT })} {t("on")}
                    </span>
                </div>
            </div>
            <div className="tr-from">
                <span className="tr-from-label">{t("from")}</span>
                <ul className="tr-flags">
                    {countries.map((c) => (
                        <li key={c} className="tr-flag">
                            <span aria-hidden="true">{flag(c)}</span>
                            {regions?.of(c) ?? c}
                        </li>
                    ))}
                </ul>
            </div>
            <a className="tr-brand" href={TRUSTPILOT_URL} target="_blank" rel="noopener noreferrer">
                <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                    <path d={STAR} fill="currentColor" />
                </svg>
                {t("readAll")}
                <span aria-hidden="true">↗</span>
            </a>
        </div>
    );
}

/** The reviews across the whole width: the score on the left, two drifting lanes of real reviews on the right. */
function ReviewsStage({ compact }: { compact: boolean }) {
    const t = useTranslations("home.trust.reviews");
    return (
        <div className="tr-stage">
            <ScorePanel compact={compact} />
            <div className={compact ? "tr-wall tr-wall-x" : "tr-wall"} role="region" aria-label={t("wall")}>
                {compact ? (
                    <Lane reviews={REVIEWS} seconds={44} horizontal />
                ) : (
                    <>
                        {/* each lane keeps its own two reviews, so no review is ever on screen twice */}
                        <Lane reviews={order(0, 1)} seconds={30} />
                        <Lane reviews={order(2, 3)} seconds={36} reverse />
                    </>
                )}
            </div>
        </div>
    );
}

/* ---------- live status ---------- */

type Tone = "ok" | "warn" | "down" | "maint" | "none";
function tone(state: string): Tone {
    const s = state.toLowerCase();
    if (s.includes("maint")) return "maint";
    if (s.includes("major") || (s.includes("outage") && !s.includes("partial"))) return "down";
    if (s.includes("partial") || s.includes("degrad")) return "warn";
    if (s === "operational") return "ok";
    return "none";
}
const STATE_KEY: Record<Tone, "operational" | "degraded" | "outage" | "maintenance" | "unknown"> = { ok: "operational", warn: "degraded", down: "outage", maint: "maintenance", none: "unknown" };
/** The services by their name on the status page. */
const SERVICE_KEY: Record<string, "inventory" | "identity" | "kyc"> = { "Inventory Service": "inventory", "Identity Service": "identity", "KYC Service": "kyc" };
const DAYS = 90;

/** Reads the live status once the section comes near, then every minute. */
function useSystemStatus(ref: React.RefObject<HTMLElement | null>) {
    const inView = useInView(ref, { once: true, margin: "400px 0px" });
    const [data, setData] = useState<SystemStatus | null>(null);
    const [failed, setFailed] = useState(false);
    useEffect(() => {
        if (!inView) return;
        let alive = true;
        const load = () =>
            fetch("/api/system-status", { cache: "no-store" })
                .then((r) => (r.ok ? (r.json() as Promise<SystemStatus>) : Promise.reject(new Error(String(r.status)))))
                .then((d) => {
                    if (!alive) return;
                    setData(d);
                    setFailed(false);
                })
                .catch(() => alive && setFailed(true));
        load();
        const id = window.setInterval(load, 60_000);
        return () => {
            alive = false;
            window.clearInterval(id);
        };
    }, [inView]);
    return { data, failed };
}

/** One service's last 90 days, a bar per day; the tip opens toward the middle so it stays inside the card. */
function DayBars({ history, label }: { history: DayState[]; label: string }) {
    const t = useTranslations("home.trust.status");
    const format = useFormatter();
    const days: DayState[] = [...Array.from({ length: Math.max(0, DAYS - history.length) }, () => "none" as const), ...history.slice(-DAYS)];
    const today = new Date();
    return (
        <ol className="tr-days" aria-label={t("historyAria", { name: label })}>
            {days.map((d, i) => {
                const date = new Date(today);
                date.setDate(today.getDate() - (days.length - 1 - i));
                const tip = `${format.dateTime(date, { day: "numeric", month: "short" })} · ${t(`day.${d}`)}`;
                const side = i < days.length / 3 ? " tr-tip-l" : i >= (days.length * 2) / 3 ? " tr-tip-r" : "";
                return <li key={i} className={`tr-d-${d}${side}`} data-tip={tip} style={{ animationDelay: `${0.25 + i * 0.006}s` }} />;
            })}
        </ol>
    );
}

/**
 * The live status under the reviews: the answer first (a beacon, "All systems operational", when it was checked,
 * how many services are up), then each service with its state, uptime and last 90 days, and the way to the status
 * page.
 */
function LiveStatus({ data, failed }: { data: SystemStatus | null; failed: boolean }) {
    const t = useTranslations("home.trust.status");
    const format = useFormatter();
    const now = useNow({ updateInterval: 15_000 });
    const overall = data ? tone(data.overall) : "none";
    const off = failed && !data;
    const headline = off ? t("heading") : overall === "ok" ? t("operational") : overall === "down" ? t("outage") : overall === "warn" || overall === "maint" ? t("degraded") : t("loading");
    const pct = (u: number) => format.number(u / 100, { style: "percent", maximumFractionDigits: 2 });
    const comps = data?.components ?? [];
    const rows = comps.length
        ? comps.map((c) => ({ key: c.name, label: SERVICE_KEY[c.name] ? t(`services.${SERVICE_KEY[c.name]}`) : c.name, tn: tone(c.status), uptime: c.uptime, history: c.history ?? [] }))
        : (["inventory", "identity", "kyc"] as const).map((k) => ({ key: k, label: t(`services.${k}`), tn: "none" as Tone, uptime: null, history: [] as DayState[] }));
    const up = comps.filter((c) => tone(c.status) === "ok").length;
    // the cards rise in and the bars grow once the panel is on screen (and the data is there)
    const box = useRef<HTMLDivElement>(null);
    const seen = useInView(box, { once: true, amount: 0.35 });
    return (
        <div ref={box} className={`tr-live tr-state-${overall}${data ? "" : " tr-live-wait"}${seen && data ? " tr-live-in" : ""}`}>
            <div className="tr-live-sum">
                <span className="tr-live-kicker">
                    {t("heading")}
                    <span className="tr-live-chip">
                        <i aria-hidden="true" />
                        {t("live")}
                    </span>
                </span>
                <div className="tr-live-main">
                    <span className="tr-beacon" aria-hidden="true">
                        <span />
                    </span>
                    <strong aria-live="polite">{headline}</strong>
                </div>
                <span className="tr-live-sub">
                    {off ? t("unavailable") : data?.checkedAt ? t("checked", { time: format.relativeTime(new Date(data.checkedAt), now) }) : "\u00a0"}
                    {data && comps.length ? (
                        <>
                            <span aria-hidden="true"> · </span>
                            {t("servicesUp", { up, total: comps.length })}
                        </>
                    ) : null}
                </span>
                <a className="tr-link" href={STATUS_URL} target="_blank" rel="noopener noreferrer">
                    {t("view")} <span aria-hidden="true">↗</span>
                </a>
            </div>
            {!off && (
                <ul className="tr-svcs">
                    {rows.map((r, i) => (
                        <li key={r.key} className={`tr-svc tr-svc-${r.tn}`} style={{ animationDelay: `${0.1 + i * 0.08}s` }}>
                            <div className="tr-svc-head">
                                <span className="tr-svc-name">{r.label}</span>
                                <span className="tr-svc-state">
                                    <i aria-hidden="true" />
                                    {t(`states.${STATE_KEY[r.tn]}`)}
                                </span>
                            </div>
                            <DayBars history={r.history} label={r.label} />
                            <div className="tr-svc-foot">
                                <span aria-hidden="true">{t("daysAgo")}</span>
                                <b>{r.uptime != null ? `${pct(r.uptime)} ${t("uptime")}` : ""}</b>
                                <span aria-hidden="true">{t("today")}</span>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

/* ---------- section ---------- */

export function Trust({ compact = false }: { compact?: boolean }) {
    const t = useTranslations("home.trust");
    const ref = useRef<HTMLElement>(null);
    const { data, failed } = useSystemStatus(ref);
    return (
        <section ref={ref} className={compact ? "lp-trust lp-trust-m" : "lp-trust"}>
            <div className="tr-inner">
                <div className="tr-head">
                    <Reveal>
                        <PlatformPill>{t("pill")}</PlatformPill>
                    </Reveal>
                    <ScrubHeading
                        text={t("title")}
                        accent={t("titleAccent")}
                        offset={compact ? ["start 0.95", "start 0.55"] : undefined}
                        style={{ margin: 0, fontSize: compact ? 32 : "clamp(34px, 4.4vw, 56px)", lineHeight: 1.06, fontWeight: 600, letterSpacing: "-0.04em", color: "#0c0c10" }}
                    />
                    <Reveal delay={0.1}>
                        <p className="tr-lead">{t("lead")}</p>
                    </Reveal>
                </div>
                <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.7, ease: EASE }}>
                    <ReviewsStage compact={compact} />
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6, ease: EASE }}>
                    <LiveStatus data={data} failed={failed} />
                </motion.div>
            </div>
        </section>
    );
}

export function TrustMobile() {
    return <Trust compact />;
}
