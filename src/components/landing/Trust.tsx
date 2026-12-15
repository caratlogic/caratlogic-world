"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { animate, motion, useInView } from "motion/react";
import { useFormatter, useLocale, useTranslations } from "next-intl";
import { EASE, Reveal } from "./motion";
import { ScrubHeading } from "./section2-fx";
import { PlatformPill } from "./Platform";
import { REVIEWS, TRUSTPILOT_COUNT, TRUSTPILOT_SCORE, TRUSTPILOT_URL, type Review } from "./trustpilot";
import "./trust.css";

/*
 * Trust: the reviews take the whole width: the TrustScore on the left (counting up, the reviewers' countries, the way to
 * Trustpilot) and, on the right, two columns of the real reviews, slightly tilted, drifting at different speeds (paused
 * on hover), each with its key phrase marked. Phones get the score, then one drifting row.
 */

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

function ReviewCard({ r, tilt }: { r: Review; tilt: number }) {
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
            </div>
        </figure>
    );
}

/** One drifting column (or, on phones, row): the cards twice over, so the loop is seamless. */
function Lane({ reviews, reverse, seconds, horizontal }: { reviews: Review[]; reverse?: boolean; seconds: number; horizontal?: boolean }) {
    const cards = (copy: number) =>
        reviews.map((r, i) => (
            <div key={`${copy}-${i}`} className="tr-lane-item" aria-hidden={copy > 0 || undefined}>
                <ReviewCard r={r} tilt={(i + (reverse ? 1 : 0)) % 2 ? 1.2 : -1.2} />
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

/* ---------- section ---------- */

export function Trust({ compact = false }: { compact?: boolean }) {
    const t = useTranslations("home.trust");
    return (
        <section className={compact ? "lp-trust lp-trust-m" : "lp-trust"}>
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
            </div>
        </section>
    );
}

export function TrustMobile() {
    return <Trust compact />;
}
