"use client";

import { useRef, type CSSProperties, type PointerEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useTranslations } from "next-intl";
import { MotionLink } from "@/i18n/MotionLink";
import { AccentText } from "./accent";
import { EASE } from "./motion";
import { AccentLast, Glint, RevealWords } from "./hero-fx";
import { HeroField } from "./HeroField";
import { HeroProduct } from "./HeroProduct";
import "./hero.css";

/*
 * Title: large and balanced over two or three rows (the design's scale), sized by the viewport's width and
 * height so the copy and the top of the dashboard still fit the first screen. Longer translations wrap the same way.
 */
const TITLE_SIZE = "clamp(40px, min(5.7vw, 9.6vh), 88px)";
const HERO_TOP_SPACE = "clamp(16px, calc(100vh - 804px), 96px)";
/* The hero runs up behind the floating nav (the header spacer's height), so its backdrop has no top edge. */
const UNDER_NAV = 109;
const FRAME_GAP = "clamp(24px, calc(100vh - 828px), 72px)";

/** Sparkles around the title, within the 1416px artboard. */
const GLINTS: { size: number; style: CSSProperties; delay: number }[] = [
    { size: 16, style: { left: "13%", top: 150 }, delay: 1.2 },
    { size: 11, style: { right: "15%", top: 118 }, delay: 3.1 },
    { size: 10, style: { left: "21%", top: 330 }, delay: 4.4 },
    { size: 14, style: { right: "22%", top: 312 }, delay: 2.2 },
    { size: 9, style: { left: "33%", top: 70 }, delay: 5.6 },
    { size: 12, style: { right: "35%", top: 64 }, delay: 0.4 },
];

export function HeroDesktop() {
    const reduce = useReducedMotion();
    const t = useTranslations("home.hero");

    // Pointer, as -0.5…0.5 across the hero (smoothed).
    const sectionRef = useRef<HTMLElement>(null);
    const rawX = useMotionValue(0);
    const rawY = useMotionValue(0);
    const px = useSpring(rawX, { stiffness: 50, damping: 18, mass: 0.6 });
    const py = useSpring(rawY, { stiffness: 50, damping: 18, mass: 0.6 });
    const copyRef = useRef<HTMLDivElement>(null);
    const frameWrapRef = useRef<HTMLDivElement>(null);
    const { scrollY } = useScroll();

    const onPointerMove = (e: PointerEvent<HTMLElement>) => {
        const r = sectionRef.current?.getBoundingClientRect();
        if (!r) return;
        rawX.set((e.clientX - r.left) / r.width - 0.5);
        rawY.set((e.clientY - r.top) / Math.min(r.height, window.innerHeight) - 0.5);
    };

    // Load-in: the copy rises in sequence.
    const rise = (i: number) =>
        reduce ? {} : { initial: { opacity: 0, y: 18, filter: "blur(8px)" }, animate: { opacity: 1, y: 0, filter: "blur(0px)" }, transition: { duration: 0.9, ease: EASE, delay: 0.35 + i * 0.12 } };

    return (
        <div className="cl-root">
            {/* HERO */}
            <section
                ref={sectionRef}
                onPointerMove={onPointerMove}
                style={{ position: "relative", marginTop: -UNDER_NAV, overflowX: "clip", padding: `calc(${HERO_TOP_SPACE} + ${UNDER_NAV}px) 24px 56px`, boxSizing: "border-box" }}
            >
                {/* backdrop: white panel ending partway down the product image, aura and the diamond-dot field */}
                <div aria-hidden="true" style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 380, background: "#ffffff" }} />
                <div aria-hidden="true" className="hx-aura hx-aura-a" />
                <div aria-hidden="true" className="hx-aura hx-aura-b" />
                <HeroField clearRef={copyRef} stopRef={frameWrapRef} labels={t.raw("field") as string[]} topPad={UNDER_NAV} />

                {/* floating layer, placed within the design's 1440px artboard (1416 = 1440 - section margins) */}
                <div aria-hidden="true" style={{ position: "absolute", top: UNDER_NAV, bottom: 0, left: "50%", width: "100%", maxWidth: 1416, transform: "translateX(-50%)", pointerEvents: "none", zIndex: 3 }}>
                    {!reduce && GLINTS.map((g, i) => <Glint key={i} size={g.size} style={g.style} delay={g.delay} />)}


                </div>

                {/* copy */}
                <div ref={copyRef} style={{ position: "relative", zIndex: 4, maxWidth: 1280, margin: "0 auto", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 24 }}>
                    <MotionLink {...rise(0)} href="/inventory" className="hx-badge" style={{ fontSize: 14 }}>
                        <span className="hx-badge-gem" aria-hidden="true">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src="/design/logo-mark-96.png" alt="" />
                        </span>
                        <span className="hx-badge-line">
                            <AccentText text={t("pill")} accent={t("pillAccent")} />
                        </span>
                        <svg className="hx-badge-chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#111114" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="m9 6 6 6-6 6" />
                        </svg>
                    </MotionLink>
                    <h1 style={{ margin: "clamp(0px, 1vh, 8px) 0 0", maxWidth: 1200, fontSize: TITLE_SIZE, lineHeight: 1, fontWeight: 600, letterSpacing: "-0.034em", color: "#0c0c10", textWrap: "balance" }}>
                        <RevealWords text={t("title")} />{" "}
                        <motion.span
                            {...(reduce ? {} : { initial: { opacity: 0, y: 22, filter: "blur(10px)" }, animate: { opacity: 1, y: 0, filter: "blur(0px)" }, transition: { duration: 1, ease: EASE, delay: 0.62 } })}
                            style={{ display: "block", marginTop: "0.04em", color: "#7a817e", paddingBottom: "0.08em" }}
                        >
                            <AccentLast text={t("titleMuted")} />
                        </motion.span>
                    </h1>
                    <motion.p {...rise(3)} style={{ margin: 0, maxWidth: 860, fontSize: "clamp(18px, 1.9vw, 28px)", lineHeight: 1.45, color: "#6b6b75", letterSpacing: "-0.01em" }}>
                        {t.rich("lead", { dark: (c) => <span style={{ color: "#111114" }}>{c}</span> })}
                    </motion.p>
                </div>

                {/* the product, worked live by the demo's cursor */}
                <HeroProduct pointer={{ px, py, scrollY }} wrapRef={frameWrapRef} gap={FRAME_GAP} />
            </section>
        </div>
    );
}
