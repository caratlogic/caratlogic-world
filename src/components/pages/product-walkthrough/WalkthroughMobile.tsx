"use client";

import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { EASE, Reveal } from "@/components/landing/motion";
import { MobileCtas } from "@/components/landing/HeroMobile";
import { AccentLast } from "@/components/landing/hero-fx";
import { GREEN_CARD } from "@/components/pages/feature-doc/DocParts";
import { CHAPTERS } from "./chapters";
import { AmbientVideo, ChapterCards } from "./WalkthroughParts";
import "./walkthrough.css";

const Check = () => (
    <span style={{ flex: "none", marginTop: 1, width: 18, height: 18, borderRadius: 999, background: "#e3f1e7", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#245c3e" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m5 12 5 5L20 7" />
        </svg>
    </span>
);

export function WalkthroughMobile() {
    const reduce = useReducedMotion();
    const t = useTranslations("walkthrough");

    return (
        <div className="pg-walk-m" style={{ position: "relative", overflowX: "clip", color: "#111114", background: "#ffffff" }}>
            {/* page header */}
            <section style={{ position: "relative", padding: "44px 20px 0", textAlign: "center" }}>
                <span aria-hidden="true" className="wkm-glow" />
                <Reveal style={{ position: "relative" }}>
                    <span className="wk-pill">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M8 5.5v13l10.5-6.5z" />
                        </svg>
                        {t("hero.pill", { count: CHAPTERS.length })}
                    </span>
                </Reveal>
                <Reveal style={{ position: "relative" }}>
                    <h1 style={{ margin: "16px 0 0", fontSize: 36, lineHeight: 1.08, fontWeight: 600, letterSpacing: "-0.04em", color: "#0c0c10", textWrap: "balance" }}>
                        <AccentLast text={t("hero.title")} />
                    </h1>
                </Reveal>
                <Reveal delay={0.08}>
                    <p style={{ margin: "16px 0 0", fontSize: 16, lineHeight: 1.6, color: "#5f6663" }}>
                        {t("hero.lead")}
                    </p>
                </Reveal>
                <div style={{ height: 120 }} />
            </section>

            {/* action bar: sits over the bottom of the hero on first load, then stays pinned to the bottom of the screen while scrolling */}
            <motion.div
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE, delay: 0.2 }}
                style={{ position: "sticky", top: "calc(100vh - 86px)", margin: "-86px 12px 18px", zIndex: 10, padding: 8, borderRadius: 999, background: "rgba(255,255,255,0.9)", backdropFilter: "blur(18px)", WebkitBackdropFilter: "blur(18px)", border: "1px solid #e3e6e5", boxShadow: "0 18px 40px rgba(16,24,20,0.16), 0 2px 6px rgba(16,24,20,0.06)", display: "flex", gap: 8, boxSizing: "border-box" }}
            >
                <MobileCtas />
            </motion.div>

            {/* the chapters as thumbnail cards in one sideways row: a tap plays that chapter with sound */}
            <div style={{ padding: "8px 20px 0" }}>
                <ChapterCards compact />
            </div>

            {/* chapters */}
            {CHAPTERS.map((c) => (
                <section key={c.id} id={`m-${c.id}`} style={{ padding: "56px 20px 0", borderTop: "1px solid #eceeed", marginTop: 56 }}>
                    <Reveal style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                        <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#245c3e" }}>{t(`chapters.${c.id}.kicker`)}</span>
                        <h2 style={{ margin: 0, fontSize: 28, lineHeight: 1.15, fontWeight: 600, letterSpacing: "-0.03em", color: "#0c0c10" }}>{t(`chapters.${c.id}.title`)}</h2>
                        <p style={{ margin: 0, fontSize: 16, lineHeight: 1.65, color: "#5f6663" }}>{t(`chapters.${c.id}.text`)}</p>
                        <div style={{ margin: "8px 0" }}>
                            <AmbientVideo video={c.video} compact />
                        </div>
                        <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                            {(t.raw(`chapters.${c.id}.points`) as string[]).map((p) => (
                                <li key={p} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 14, lineHeight: 1.5, color: "#3a403d" }}>
                                    <Check />
                                    {p}
                                </li>
                            ))}
                        </ul>
                        <Link href={c.href} className="cl-tl" style={{ alignSelf: "flex-start", marginTop: 4 }}>
                            {t(`chapters.${c.id}.link`)} <span aria-hidden="true">→</span>
                        </Link>
                    </Reveal>
                </section>
            ))}

            {/* closing CTA */}
            <section style={{ padding: "56px 20px 64px" }}>
                <Reveal style={{ display: "flex", flexDirection: "column", gap: 14, padding: "26px 20px", borderRadius: 22, background: GREEN_CARD }}>
                    <h2 style={{ margin: 0, fontSize: 26, lineHeight: 1.15, fontWeight: 600, letterSpacing: "-0.03em", color: "#ffffff" }}>{t("closing.title")}</h2>
                    <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "rgba(255,255,255,0.82)" }}>{t("closing.text")}</p>
                </Reveal>
            </section>
        </div>
    );
}
