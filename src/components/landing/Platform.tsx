"use client";

import type { ComponentType, PointerEvent, ReactNode } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { useTranslations } from "next-intl";
import { Reveal } from "./motion";
import { ScrubHeading } from "./section2-fx";
import { AccessViz, ChartViz, MemoFlowViz, SearchViz, ShareViz, useOnScreen } from "./PlatformViz";
import "./platform.css";

/** Card layout; titles and descriptions are home.platform.cards (same order). */
const LAYOUT = ["cl-top", "cl-top", "cl-top", "cl-wide", "cl-wide"];

/** The platform cards in the current language: [span, title, desc]. */
export function usePlatformRows(): [string, string, string][] {
    const t = useTranslations("home.platform");
    const cards = t.raw("cards") as { title: string; desc: string }[];
    return LAYOUT.map((span, i) => [span, cards[i].title, cards[i].desc]);
}

/** Each card's live demo (same order as the cards). */
export const VIZ: ComponentType<{ active: boolean }>[] = [SearchViz, MemoFlowViz, ShareViz, ChartViz, AccessViz];

/** The pill above the heading, with a slowly travelling gradient rim. */
export function PlatformPill({ children }: { children: ReactNode }) {
    return (
        <span className="pf-pill">
            {children}
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#111114" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m9 6 6 6-6 6" />
            </svg>
        </span>
    );
}

/*
 * The bento "assembles": every card swings in from its own side of the grid (the left column from the
 * left, the middle one from below, the right one from the right, the wide pair from their lower corners).
 */
const FROM = [
    { x: -70, y: 24, rotateY: 24 },
    { y: 70, rotateX: -22 },
    { x: 70, y: 24, rotateY: -24 },
    { x: -50, y: 60, rotateX: -16, rotateY: 12 },
    { x: 50, y: 60, rotateX: -16, rotateY: -12 },
];
const gridVariants: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const cardVariants: Variants = {
    hidden: (i: number) => ({ opacity: 0, scale: 0.9, filter: "blur(8px)", transformPerspective: 1200, ...FROM[i] }),
    show: {
        opacity: 1,
        scale: 1,
        x: 0,
        y: 0,
        rotateX: 0,
        rotateY: 0,
        filter: "blur(0px)",
        transformPerspective: 1200,
        transition: { type: "spring", stiffness: 110, damping: 19, mass: 0.9, opacity: { duration: 0.5 }, filter: { duration: 0.6 } },
    },
};

/** Lights every card's rim near the cursor (one glow shared across the grid). */
export function gridSpotlight(e: PointerEvent<HTMLElement>) {
    if (e.pointerType !== "mouse") return;
    e.currentTarget.querySelectorAll<HTMLElement>(".pf-card").forEach((card) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
}

function FeatureCard({ i, span, title, desc }: { i: number; span: string; title: string; desc: string }) {
    const [ref, on] = useOnScreen<HTMLElement>();
    const Viz = VIZ[i];
    return (
        <motion.div className={span} style={{ display: "flex" }} variants={cardVariants} custom={i}>
            <article ref={ref} className="cl-fc pf-card">
                <Viz active={on} />
                <div style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: 520, padding: "0 12px" }}>
                    <h3 style={{ margin: 0, fontSize: 22, lineHeight: 1.25, fontWeight: 600, letterSpacing: "-0.02em", color: "#0c0c10" }}>{title}</h3>
                    <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "#5f6663" }}>{desc}</p>
                </div>
            </article>
        </motion.div>
    );
}

export function Platform() {
    const reduce = useReducedMotion();
    const t = useTranslations("home.platform");
    const ROWS = usePlatformRows();
    return (
        <section className="lp-platform" style={{ position: "relative", padding: "72px 24px 72px" }}>
            <div aria-hidden="true" className="pf-dots" />
            <div style={{ position: "relative", maxWidth: 1100, margin: "0 auto", display: "flex", flexDirection: "column", gap: 48 }}>
                {/* centred heading */}
                <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
                    <Reveal>
                        <PlatformPill>{t("pill")}</PlatformPill>
                    </Reveal>
                    <ScrubHeading text={t("title")} accent={t("titleAccent")} style={{ margin: 0, fontSize: "clamp(34px, 4.6vw, 60px)", lineHeight: 1.05, fontWeight: 600, letterSpacing: "-0.045em", color: "#0c0c10" }} />
                    <Reveal delay={0.1}>
                        <p style={{ margin: 0, maxWidth: 760, fontSize: "clamp(17px, 1.5vw, 19px)", lineHeight: 1.55, color: "#5f6663" }}>{t("lead")}</p>
                    </Reveal>
                </div>

                {/* 3 + 2 bento */}
                <motion.div
                    className="cl-feat"
                    variants={gridVariants}
                    initial={reduce ? false : "hidden"}
                    whileInView="show"
                    viewport={{ once: true, amount: 0.15 }}
                    onPointerMove={gridSpotlight}
                >
                    {ROWS.map(([span, title, desc], i) => (
                        <FeatureCard key={i} i={i} span={span} title={title} desc={desc} />
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
