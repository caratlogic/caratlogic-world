"use client";

import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { MotionLink } from "@/i18n/MotionLink";
import { Link } from "@/i18n/navigation";
import { Reveal, Stagger, StaggerItem } from "@/components/landing/motion";
import { AccentLast } from "@/components/landing/hero-fx";
import { GREEN_CARD } from "@/components/pages/feature-doc/DocParts";
import { CHAPTERS } from "./chapters";
import { AmbientVideo, ChapterCards } from "./WalkthroughParts";
import "./walkthrough.css";

/*
 * Product Walkthrough, desktop: a calm page to watch at your own pace.
 * - header: the "8 short videos" pill, the title with its last word in the serif, the lead and "Book a demo", then the
 *   chapters as thumbnail cards (a click plays that chapter with sound);
 * - each chapter across the whole page: its number and name, title and text centred, the video wide with its own
 *   colours glowing softly around it (AmbientVideo), then its points and the link, with plenty of room between them;
 * - a brand-green closing card.
 */

const DEMO = "/contact-us?tab=demo";

const Arrow = ({ stroke, size, width }: { stroke: string; size: number; width: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
    </svg>
);

const Check = () => (
    <span style={{ flex: "none", marginTop: 2, width: 20, height: 20, borderRadius: 999, background: "#e3f1e7", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#245c3e" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m5 12 5 5L20 7" />
        </svg>
    </span>
);

export function WalkthroughDesktop() {
    const reduce = useReducedMotion();
    const t = useTranslations("walkthrough");
    const tc = useTranslations("common");

    return (
        <div className="pg-walk" style={{ color: "#111114", background: "#ffffff" }}>
            {/* ============ PAGE HEADER ============ */}
            <section className="wk-hero">
                <span aria-hidden="true" className="wk-glow" />
                <div className="wk-hero-in">
                    <Reveal first>
                        <span className="wk-pill">
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                <path d="M8 5.5v13l10.5-6.5z" />
                            </svg>
                            {t("hero.pill", { count: CHAPTERS.length })}
                        </span>
                    </Reveal>
                    <Reveal first as="div" delay={0.06}>
                        <h1>
                            <AccentLast text={t("hero.title")} />
                        </h1>
                    </Reveal>
                    <Reveal first delay={0.12}>
                        <p className="wk-lead">{t("hero.lead")}</p>
                    </Reveal>
                    <Reveal first delay={0.18} style={{ marginTop: 8 }}>
                        <MotionLink
                            href={DEMO}
                            className="cl-btn"
                            data-magnetic="0.6"
                            whileHover={reduce ? undefined : "hover"}
                            whileTap={reduce ? undefined : { scale: 0.97 }}
                            style={{ display: "flex", alignItems: "center", gap: 14, padding: "8px 8px 8px 26px", borderRadius: 999, background: "linear-gradient(90deg, #245c3e 0%, #317a51 55%, #3f9463 100%)", color: "#ffffff", fontSize: 17, fontWeight: 600, boxShadow: "0 0 0 5px #ffffff, 0 0 0 6px #cfe8d0, 0 12px 28px rgba(44,111,75,0.3)" }}
                        >
                            <span style={{ color: "#ffffff" }}>{tc("cta.bookDemo")}</span>
                            <motion.span variants={{ hover: { x: 3 } }} style={{ width: 40, height: 40, borderRadius: 999, background: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                <Arrow stroke="#245c3e" size={17} width={2.2} />
                            </motion.span>
                        </MotionLink>
                    </Reveal>
                </div>
                {/* the chapters as thumbnail cards: a click goes to the chapter and plays it with sound */}
                <ChapterCards />
            </section>

            {/* ============ CHAPTERS ============ */}
            <div className="wk-body">

                <div className="wk-chapters">
                    {CHAPTERS.map((c) => (
                        <section key={c.id} id={c.id} className="wk-chap">
                            <Reveal className="wk-chap-text">
                                <span className="wk-kicker">{t(`chapters.${c.id}.kicker`)}</span>
                                <h2>{t(`chapters.${c.id}.title`)}</h2>
                                <p>{t(`chapters.${c.id}.text`)}</p>
                            </Reveal>
                            <Reveal delay={0.06} className="wk-wide">
                                <AmbientVideo video={c.video} />
                            </Reveal>
                            <div className="wk-chap-foot">
                                <Stagger stagger={0.06} className="wk-points">
                                    {(t.raw(`chapters.${c.id}.points`) as string[]).map((p) => (
                                        <StaggerItem key={p} className="wk-point">
                                            <Check />
                                            {p}
                                        </StaggerItem>
                                    ))}
                                </Stagger>
                                <Link href={c.href} className="cl-tl">
                                    {t(`chapters.${c.id}.link`)}{" "}
                                    <span aria-hidden="true" className="cl-arr">
                                        →
                                    </span>
                                </Link>
                            </div>
                        </section>
                    ))}
                </div>
            </div>

            {/* ============ CLOSING CTA ============ */}
            <section style={{ padding: "40px 24px 120px" }}>
                <Reveal style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 32, flexWrap: "wrap", padding: 48, borderRadius: 28, background: GREEN_CARD, boxSizing: "border-box" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 640 }}>
                        <h2 style={{ margin: 0, fontSize: 36, lineHeight: 1.12, fontWeight: 600, letterSpacing: "-0.03em", color: "#ffffff" }}>{t("closing.title")}</h2>
                        <p style={{ margin: 0, fontSize: 17, lineHeight: 1.6, color: "rgba(255,255,255,0.8)" }}>{t("closing.text")}</p>
                    </div>
                    <MotionLink
                        href={DEMO}
                        className="cl-btn"
                        whileHover={reduce ? undefined : "hover"}
                        whileTap={reduce ? undefined : { scale: 0.97 }}
                        style={{ flex: "none", display: "flex", alignItems: "center", gap: 14, padding: "8px 8px 8px 26px", borderRadius: 999, background: "#ffffff", color: "#0c0c10", fontSize: 17, fontWeight: 600 }}
                    >
                        <span style={{ color: "#0c0c10" }}>{tc("cta.bookDemo")}</span>
                        <motion.span variants={{ hover: { x: 3 } }} style={{ width: 40, height: 40, borderRadius: 999, background: "#245c3e", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <Arrow stroke="#ffffff" size={17} width={2.2} />
                        </motion.span>
                    </MotionLink>
                </Reveal>
            </section>
        </div>
    );
}
