"use client";

import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { MotionLink } from "@/i18n/MotionLink";
import { EASE } from "./motion";
import { CountUp, Glint, RevealWords } from "./hero-fx";
import { HeroDiamond } from "./HeroDiamond";
import { HeroToasts } from "./HeroToasts";
import "./hero.css";

const ACCENT = "#317A51";

/*
 * Above-the-fold fit: the client wants the title on exactly two lines and the top of the dashboard
 * screenshot peeking into the first screen. The first line is ~18.5em wide, so the title scales with
 * the available width (viewport minus the section's 12px margins and 24px padding), capped at 68px.
 * The space above the title and above the screenshot shrinks on shorter screens (design values at ≥900px tall).
 */
/** The English title line ("Diamond and Gem Inventory, Sales & KYC.") fits one row at this size. */
const TITLE_SIZE = "min(68px, calc((100vw - 72px) / 18.8))";
const EN_TITLE_CHARS = 39;

/**
 * Translated titles differ in length: up to ~30% longer still fits one row at a proportionally smaller
 * size; anything longer (e.g. French) wraps into balanced rows at the design size instead of shrinking.
 */
function titleLayout(title: string): { fontSize: string; whiteSpace: "nowrap" | "normal" } {
    const ratio = title.length / EN_TITLE_CHARS;
    if (ratio <= 1) return { fontSize: TITLE_SIZE, whiteSpace: "nowrap" };
    if (ratio <= 1.3) return { fontSize: `min(${Math.floor(68 / ratio)}px, calc((100vw - 72px) / ${(18.8 * ratio).toFixed(1)}))`, whiteSpace: "nowrap" };
    return { fontSize: "min(60px, 4.4vw)", whiteSpace: "normal" };
}
const HERO_TOP_SPACE = "clamp(16px, calc(100vh - 804px), 96px)";
/* The hero runs up behind the floating nav (the header spacer's height), so its backdrop has no top edge. */
const UNDER_NAV = 120;
const FRAME_GAP = "clamp(24px, calc(100vh - 828px), 72px)";

const chipBase: CSSProperties = {
    boxSizing: "border-box",
    borderRadius: 20,
    background: "rgba(255,255,255,0.8)",
    border: "1px solid rgba(255,255,255,0.95)",
    boxShadow: "0 1px 0 rgba(255,255,255,0.9) inset, 0 24px 48px rgba(28,72,48,0.16), 0 4px 12px rgba(28,72,48,0.08)",
    backdropFilter: "blur(14px) saturate(1.3)",
    WebkitBackdropFilter: "blur(14px) saturate(1.3)",
};

/** Sparkles around the title, within the 1416px artboard. */
const GLINTS: { size: number; style: CSSProperties; delay: number }[] = [
    { size: 16, style: { left: "13%", top: 150 }, delay: 1.2 },
    { size: 11, style: { right: "15%", top: 118 }, delay: 3.1 },
    { size: 10, style: { left: "21%", top: 330 }, delay: 4.4 },
    { size: 14, style: { right: "22%", top: 312 }, delay: 2.2 },
    { size: 9, style: { left: "33%", top: 70 }, delay: 5.6 },
    { size: 12, style: { right: "35%", top: 64 }, delay: 0.4 },
];

const BAR_HEIGHTS: [string, string][] = [
    ["35%", "#d3eadb"],
    ["50%", "#bfe0c9"],
    ["42%", "#a7d7b2"],
    ["66%", "#7fc391"],
    ["58%", "#5fae7a"],
    ["82%", "#3f9463"],
    ["100%", ACCENT],
];

function ArrowRight({ size, stroke }: { size: number; stroke: string }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14" />
            <path d="m13 6 6 6-6 6" />
        </svg>
    );
}

type Pointer = { px: MotionValue<number>; py: MotionValue<number>; scrollY: MotionValue<number> };

/**
 * Places a floating element at a depth: it follows the pointer and drifts up with the scroll by `depth`,
 * so nearer things (larger depth) move more than the product frame behind them.
 */
function Depth({ depth, pointer, style, children }: { depth: number; pointer: Pointer; style: CSSProperties; children: ReactNode }) {
    const reduce = useReducedMotion();
    const x = useTransform(pointer.px, (v) => v * depth * 34);
    const y = useTransform([pointer.py, pointer.scrollY], ([p, s]: number[]) => p * depth * 26 - s * depth * 0.14);
    return <motion.div style={{ position: "absolute", ...style, x: reduce ? 0 : x, y: reduce ? 0 : y }}>{children}</motion.div>;
}

/** The product frame leans back and sits a little smaller, then straightens to full size as it scrolls up. */
function useFrameTilt() {
    const ref = useRef<HTMLDivElement>(null);
    const reduce = useReducedMotion();
    // 0 when the frame's top is at 95% of the viewport, 1 when it reaches 20%.
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "start 0.2"] });
    const eased = useTransform(scrollYProgress, (p) => 1 - Math.pow(1 - p, 2));
    const scale = useTransform(eased, [0, 1], [0.86, 1]);
    const rotateX = useTransform(eased, [0, 1], [22, 0]);
    return { ref, scale: reduce ? 1 : scale, rotateX: reduce ? 0 : rotateX };
}

export function HeroDesktop() {
    const reduce = useReducedMotion();
    const t = useTranslations("home.hero");
    const tc = useTranslations("common.cta");
    const title = titleLayout(t("title"));
    const frame = useFrameTilt();

    // Pointer, as -0.5…0.5 across the hero (smoothed), and the cursor's spotlight position in px.
    const sectionRef = useRef<HTMLElement>(null);
    const rawX = useMotionValue(0);
    const rawY = useMotionValue(0);
    const px = useSpring(rawX, { stiffness: 50, damping: 18, mass: 0.6 });
    const py = useSpring(rawY, { stiffness: 50, damping: 18, mass: 0.6 });
    const spotX = useMotionValue(-1000);
    const spotY = useMotionValue(-1000);
    const spotlight = useMotionTemplate`radial-gradient(620px circle at ${spotX}px ${spotY}px, rgba(63,148,99,0.09), transparent 62%)`;
    const { scrollY } = useScroll();
    const pointer: Pointer = { px, py, scrollY };

    const onPointerMove = (e: PointerEvent<HTMLElement>) => {
        const r = sectionRef.current?.getBoundingClientRect();
        if (!r) return;
        rawX.set((e.clientX - r.left) / r.width - 0.5);
        rawY.set((e.clientY - r.top) / Math.min(r.height, window.innerHeight) - 0.5);
        spotX.set(e.clientX - r.left);
        spotY.set(e.clientY - r.top);
    };

    // Load-in: copy rises in sequence; floating pieces fade/unblur (their own transforms hold tilt, bob and parallax).
    const rise = (i: number) =>
        reduce ? {} : { initial: { opacity: 0, y: 18, filter: "blur(8px)" }, animate: { opacity: 1, y: 0, filter: "blur(0px)" }, transition: { duration: 0.9, ease: EASE, delay: 0.35 + i * 0.12 } };
    const fade = (i: number) =>
        reduce ? {} : { initial: { opacity: 0, scale: 0.94, filter: "blur(10px)" }, animate: { opacity: 1, scale: 1, filter: "blur(0px)" }, transition: { duration: 1, ease: EASE, delay: 0.9 + i * 0.14 } };
    const grow = (delay: number, axis: "x" | "y") =>
        reduce ? {} : { initial: { [axis === "x" ? "scaleX" : "scaleY"]: 0 }, animate: { [axis === "x" ? "scaleX" : "scaleY"]: 1 }, transition: { duration: 1.1, ease: EASE, delay } };

    return (
        <div className="cl-root">
            {/* HERO */}
            <section
                ref={sectionRef}
                onPointerMove={onPointerMove}
                style={{ position: "relative", marginTop: -UNDER_NAV, overflowX: "clip", padding: `calc(${HERO_TOP_SPACE} + ${UNDER_NAV}px) 24px 56px`, boxSizing: "border-box" }}
            >
                {/* backdrop: white panel ending partway down the product image, fine grid, aura and cursor light */}
                <div aria-hidden="true" style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 380, background: "#ffffff" }} />
                <div aria-hidden="true" className="hx-grid" />
                <div aria-hidden="true" className="hx-aura hx-aura-a" />
                <div aria-hidden="true" className="hx-aura hx-aura-b" />
                {!reduce && <motion.div aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none", background: spotlight }} />}

                {/* floating layer, placed within the design's 1440px artboard (1416 = 1440 - section margins) */}
                <div aria-hidden="true" style={{ position: "absolute", top: UNDER_NAV, bottom: 0, left: "50%", width: "100%", maxWidth: 1416, transform: "translateX(-50%)", pointerEvents: "none", zIndex: 3 }}>
                    {!reduce && GLINTS.map((g, i) => <Glint key={i} size={g.size} style={g.style} delay={g.delay} />)}

                    <Depth depth={0.9} pointer={pointer} style={{ left: "3%", top: 318 }}>
                        <motion.div {...fade(0)} className="cl-float cl-bob" style={{ ...chipBase, width: 220, padding: 16, flexDirection: "column", gap: 12, transform: "rotate(-4deg)" }}>
                            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                                <span style={{ fontSize: 13, fontWeight: 500, color: "#5b6360" }}>{t("chips.totalCost")}</span>
                                <span style={{ width: 28, height: 28, borderRadius: 8, background: "#e3f1e7", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={ACCENT} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M6 3h12l4 6-10 12L2 9z" />
                                        <path d="M2 9h20" />
                                    </svg>
                                </span>
                            </div>
                            <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: "-0.02em", color: "#0c0c10", lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>
                                <CountUp to={2.1} prefix="$" suffix="M" decimals={1} delay={1.1} />
                            </div>
                            <div style={{ display: "flex", alignItems: "flex-end", gap: 5, height: 40 }}>
                                {BAR_HEIGHTS.map(([h, c], i) => (
                                    <motion.span key={c} {...grow(1.15 + i * 0.07, "y")} style={{ flex: 1, height: h, borderRadius: 4, background: c, transformOrigin: "50% 100%" }} />
                                ))}
                            </div>
                            <div style={{ fontSize: 12, color: "#6b736f" }}>{t("chips.stockSummary", { stock: "309", carats: "5,669.08" })}</div>
                        </motion.div>
                    </Depth>

                    <Depth depth={1.1} pointer={pointer} style={{ right: "3%", top: 340 }}>
                        <motion.div {...fade(1)} className="cl-float cl-bob2" style={{ ...chipBase, width: 230, padding: "14px 16px", flexDirection: "column", gap: 10, transform: "rotate(4deg)" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                <span style={{ width: 36, height: 36, borderRadius: 10, background: ACCENT, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 6px 14px rgba(44,111,75,0.35)" }}>
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="m22 2-7 20-4-9-9-4z" />
                                        <path d="M22 2 11 13" />
                                    </svg>
                                </span>
                                <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                                    <span style={{ fontSize: 13, fontWeight: 500, color: "#5b6360" }}>{t("chips.outOnMemo")}</span>
                                    <span style={{ fontSize: 20, fontWeight: 700, color: "#0c0c10", letterSpacing: "-0.02em", fontVariantNumeric: "tabular-nums" }}>
                                        <CountUp to={1.2} prefix="$" suffix="M" decimals={1} delay={1.25} />
                                    </span>
                                </div>
                            </div>
                            <div style={{ height: 6, borderRadius: 999, background: "#e7efe9", overflow: "hidden", display: "flex" }}>
                                <motion.span {...grow(1.3, "x")} style={{ width: "64%", background: ACCENT, borderRadius: 999, transformOrigin: "0 50%" }} />
                            </div>
                            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#6b736f" }}>
                                <span>{t("chips.memos", { count: "64" })}</span>
                                <span>1,489.70 ct</span>
                            </div>
                        </motion.div>
                    </Depth>

                    {/* the 3D diamond, resting against the frame's left edge */}
                    <Depth depth={1.5} pointer={pointer} style={{ left: "6.5%", top: 492 }}>
                        <motion.div {...fade(2)} className="cl-float hx-gem" data-cursor="gem" style={{ position: "relative", width: 190, height: 190, pointerEvents: "auto" }}>
                            <span className="hx-gem-glow" />
                            <HeroDiamond size={190} still={!!reduce} />
                            <span className="hx-gem-shadow" />
                        </motion.div>
                    </Depth>
                </div>

                {/* copy */}
                <div style={{ position: "relative", zIndex: 4, maxWidth: 1280, margin: "0 auto", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 24 }}>
                    <MotionLink {...rise(0)} href="/inventory" className="hx-pill" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "9px 18px", borderRadius: 999, fontSize: 15, fontWeight: 600, color: "#111114" }}>
                        <span className="hx-pill-dot" aria-hidden="true" />
                        {t("pill")}
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#111114" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="m9 6 6 6-6 6" />
                        </svg>
                    </MotionLink>
                    <h1 style={{ margin: "8px 0 0", maxWidth: 1180, fontSize: title.fontSize, lineHeight: 1.04, fontWeight: 600, letterSpacing: "-0.035em", color: "#0c0c10", textWrap: "balance" }}>
                        <RevealWords text={t("title")} style={{ whiteSpace: title.whiteSpace }} />{" "}
                        <motion.span
                            className="hx-shine"
                            {...(reduce ? {} : { initial: { opacity: 0, y: 22, filter: "blur(10px)" }, animate: { opacity: 1, y: 0, filter: "blur(0px)" }, transition: { duration: 1, ease: EASE, delay: 0.62 } })}
                            style={{ display: "block", whiteSpace: "nowrap", paddingBottom: "0.06em" }}
                        >
                            {t("titleMuted")}
                        </motion.span>
                    </h1>
                    <motion.p {...rise(3)} style={{ margin: 0, maxWidth: 860, fontSize: "clamp(18px, 1.9vw, 28px)", lineHeight: 1.45, color: "#6b6b75", letterSpacing: "-0.01em" }}>
                        {t.rich("lead", { dark: (c) => <span style={{ color: "#111114" }}>{c}</span> })}
                    </motion.p>
                    <motion.div {...rise(4)} style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 20, marginTop: 16 }}>
                        <Link href="/contact-us" className="hx-cta" style={{ display: "flex", alignItems: "center", gap: 16, background: "#111827", padding: "10px 10px 10px 32px", borderRadius: 999, fontSize: 20, fontWeight: 600, color: "#ffffff", boxShadow: "0 0 0 5px #ffffff, 0 0 0 6px #e0e0e8, 0 12px 28px rgba(0,0,0,0.2)" }}>
                            <span style={{ color: "#ffffff" }}>{t("getStartedFree")}</span>
                            <span className="hx-knob" style={{ width: 44, height: 44, borderRadius: 999, background: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                <ArrowRight size={18} stroke="#111827" />
                            </span>
                        </Link>
                        <Link href="/contact-us?tab=demo" className="hx-cta" style={{ display: "flex", alignItems: "center", gap: 16, background: `linear-gradient(90deg, #245c3e 0%, ${ACCENT} 55%, #3f9463 100%)`, padding: "10px 10px 10px 32px", borderRadius: 999, fontSize: 20, fontWeight: 600, color: "#ffffff", boxShadow: "0 0 0 5px #ffffff, 0 0 0 6px #cfe8d0, 0 12px 28px rgba(44,111,75,0.3)" }}>
                            <span style={{ color: "#ffffff" }}>{tc("bookDemo")}</span>
                            <span className="hx-knob" style={{ width: 44, height: 44, borderRadius: 999, background: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                <ArrowRight size={18} stroke="#245c3e" />
                            </span>
                        </Link>
                    </motion.div>
                </div>

                {/* product frame: leans back, then straightens as it scrolls up */}
                <div style={{ position: "relative", zIndex: 2, maxWidth: 1180, margin: `${FRAME_GAP} auto 0`, perspective: 2200, perspectiveOrigin: "50% 0%" }}>
                    <div aria-hidden="true" className="hx-fire" />
                    <motion.div ref={frame.ref} style={{ position: "relative", scale: frame.scale, rotateX: frame.rotateX, transformOrigin: "50% 0%", willChange: "transform" }}>
                        <motion.div
                            {...(reduce ? {} : { initial: { opacity: 0, y: 64 }, animate: { opacity: 1, y: 0 }, transition: { duration: 1.2, ease: EASE, delay: 0.5 } })}
                            className="hx-frame"
                            data-cursor="view"
                            style={{ position: "relative", padding: 14, borderRadius: 26, boxSizing: "border-box" }}
                        >
                            <div style={{ background: "#ffffff", borderRadius: 14, overflow: "hidden", boxShadow: "0 0 0 1px rgba(16,24,20,0.06)" }}>
                                <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 8, padding: "11px 16px", borderBottom: "1px solid #eef0f4", background: "linear-gradient(#fbfcfb, #f6f8f7)" }}>
                                    <span style={{ width: 11, height: 11, borderRadius: 999, background: "#ff5f57" }} />
                                    <span style={{ width: 11, height: 11, borderRadius: 999, background: "#febc2e" }} />
                                    <span style={{ width: 11, height: 11, borderRadius: 999, background: "#28c840" }} />
                                    <span style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", display: "flex", alignItems: "center", gap: 6, padding: "4px 14px", borderRadius: 8, background: "#ffffff", border: "1px solid #e8ebea", fontSize: 12, color: "#5f6663" }}>
                                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#5f6663" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                            <rect x="5" y="11" width="14" height="10" rx="2" />
                                            <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                                        </svg>
                                        caratlogic.com
                                    </span>
                                    <span style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 7, fontSize: 12, fontWeight: 600, color: "#245c3e" }}>
                                        <span className="hx-live" aria-hidden="true" />
                                        {t("live")}
                                    </span>
                                </div>
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src="/design/dashboard.png" alt={t("dashboardAlt")} style={{ display: "block", width: "100%", height: "auto" }} />
                            </div>

                            {/* live activity, popping out over the frame's right edge */}
                            <motion.div
                                {...(reduce ? {} : { initial: { opacity: 0, x: 24 }, animate: { opacity: 1, x: 0 }, transition: { duration: 0.9, ease: EASE, delay: 1.5 } })}
                                className="cl-float"
                                style={{ position: "absolute", right: -44, top: 78, zIndex: 4 }}
                            >
                                <HeroToasts width={318} />
                            </motion.div>
                        </motion.div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
