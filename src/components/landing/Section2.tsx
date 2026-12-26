"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
    animate,
    motion,
    useAnimationFrame,
    useInView,
    useMotionTemplate,
    useMotionValue,
    useMotionValueEvent,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
    type Variants,
} from "motion/react";
import { useTranslations } from "next-intl";
import { EASE, Reveal } from "./motion";
import { ScrubHeading, TiltCard, spotlightMove } from "./section2-fx";
import "./section2.css";


/** Where the strands start and the tube ends, far beyond the screen edges, so the pipe runs off both sides. */
const OFF_LEFT = -1800;
const OFF_RIGHT = 3000;
const RIBBON_PATH =
    "M 200 162 C 280 160, 300 110, 380 110 C 460 110, 500 190, 560 190 C 650 190, 660 70, 600 70 C 540 70, 545 185, 640 185 C 720 185, 760 120, 840 118 C 920 116, 960 175, 1030 172 C 1090 170, 1120 120, 1240 118";
/** The tube carried on past the right edge of the screen (the pulses use the on-screen part only). */
/** The three incoming strands (they meet at the tube's start, 200,162). */
const STRANDS = [
    `M ${OFF_LEFT} 60 L -40 60 C 60 60, 110 150, 200 160`,
    `M ${OFF_LEFT} 160 L -40 160 C 40 160, 120 165, 200 162`,
    `M ${OFF_LEFT} 240 L -40 240 C 60 240, 120 180, 200 165`,
];
/** The tube from its start, carried on past the right edge of the screen. */
const TUBE_REST = `${RIBBON_PATH.replace(/^M 200 162 /, "")} C 1340 116, 1420 152, 1540 152 C 1680 152, 1760 132, 1900 132 L ${OFF_RIGHT} 132`;
/** The pulses' routes: in along each strand from far left, through the whole tube, out far right. */
const PULSE_ROUTES = STRANDS.map((strand) => `${strand} ${TUBE_REST}`);
const RIBBON_FULL = `${RIBBON_PATH} ${TUBE_REST.slice(TUBE_REST.indexOf(" C 1340"))}`;

const card: CSSProperties = {
    width: "100%",
    background: "#ffffff",
    border: "1px solid #e6ebe8",
    borderRadius: 14,
    boxShadow: "0 14px 30px rgba(28,72,48,0.12)",
    padding: 14,
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: 8,
    fontSize: 12.5,
};
const cardHead: CSSProperties = { display: "flex", justifyContent: "space-between", alignItems: "center" };
const cardTitle: CSSProperties = { fontWeight: 600, fontSize: 14, color: "#0c0c10" };
const muted: CSSProperties = { color: "#6b736f" };
const row: CSSProperties = { display: "flex", justifyContent: "space-between", padding: "6px 0", borderTop: "1px solid #f0f2f1" };
const rowC: CSSProperties = { ...row, alignItems: "center" };
const stack: CSSProperties = { display: "flex", flexDirection: "column" };
const strong: CSSProperties = { fontWeight: 600, color: "#2b302e" };
const sub: CSSProperties = { color: "#6b736f", fontSize: 11 };

function Pill({ bg, color, children }: { bg: string; color: string; children: ReactNode }) {
    return <span style={{ padding: "2px 8px", borderRadius: 999, background: bg, color, fontWeight: 600, fontSize: 11 }}>{children}</span>;
}

/** How far (in % of a column row) past a column's left edge the line's head must be for its card to drop in. */
const STEP_COUNT = 5;
const STEP_LEAD = 6;

/* No blur here: blurring a tilted card made the graphics chip stop for up to half a second the first time. */
const cardIn = { opacity: 1, y: 0, rotateX: 0, scale: 1 };
const cardOut = { opacity: 0, y: -28, rotateX: 38, scale: 0.94 };
const cardTransition = { default: { type: "spring", stiffness: 240, damping: 21 }, opacity: { duration: 0.35 } } as const;

function Step({ n, padTop, title, text, on, current, children }: { n: number; padTop: number; title: string; text: string; on: boolean; current: boolean; children: ReactNode }) {
    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
            <div style={{ height: 230, display: "flex", alignItems: "flex-start", paddingTop: padTop, boxSizing: "border-box", perspective: 900 }}>
                {/* a little wider than its column (6px into the gap each side), so the ribbon reads as passing behind the cards */}
                <motion.div style={{ width: "calc(100% + 12px)", marginLeft: -6, transformOrigin: "50% 0%" }} initial={false} animate={on ? cardIn : cardOut} transition={cardTransition}>
                    <TiltCard data-cursor="tilt">{children}</TiltCard>
                </motion.div>
            </div>
            <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                <motion.span
                    className={current ? "s2-badge s2-badge-now" : "s2-badge"}
                    initial={false}
                    animate={on ? { backgroundColor: "#317a51", color: "#ffffff", scale: [1, 1.25, 1] } : { backgroundColor: "#eef4f0", color: "#245c3e", scale: 1 }}
                    transition={{ duration: 0.45, ease: EASE }}
                    style={{
                        position: "relative",
                        flex: "none",
                        width: 26,
                        height: 26,
                        borderRadius: 999,
                        fontSize: 12,
                        fontWeight: 600,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                    }}
                >
                    {n}
                </motion.span>
                {/* a waiting step is a softer grey (still 4.5:1 on white), not faded out */}
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600, color: on ? "#0c0c10" : "#717875", lineHeight: 1.3, transition: "color 0.5s ease" }}>{title}</h3>
                    <p style={{ margin: 0, fontSize: 14, lineHeight: 1.5, color: on ? "#5f6663" : "#717875", transition: "color 0.5s ease" }}>{text}</p>
                </div>
            </div>
        </div>
    );
}

const benefitCard: CSSProperties = {
    position: "relative",
    overflow: "hidden",
    borderRadius: 22,
    padding: "36px 32px",
    minHeight: 230,
    boxSizing: "border-box",
    background: "#ffffff",
    border: "1px solid #e3ebe6",
    boxShadow: "0 18px 40px rgba(16,40,28,0.07)",
    color: "#111114",
    display: "flex",
    flexDirection: "column",
    gap: 14,
};

/** Benefit card icons; titles and texts are home.section2.benefits (same order). */
const BENEFIT_ICONS: ReactNode[] = [
    <>
        <circle cx="11" cy="11" r="7" />
        <path d="m21 21-4.3-4.3" />
    </>,
    <>
        <path d="m22 2-7 20-4-9-9-4z" />
        <path d="M22 2 11 13" />
    </>,
    <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 10h18" />
        <path d="M7 15h4" />
    </>,
];

type Copy = { title: string; text: string };

/** White pulses flowing through the pipe: how many ride each strand, and their speed in viewBox units per ms. */
const PULSES_PER_ROUTE = 2;
const PULSE_SPEED = 0.22;
const PULSE_COUNT = PULSE_ROUTES.length * PULSES_PER_ROUTE;

/** Benefit cards rise out of a slight backwards lean, one after another. */
const benefitGroup: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } };
const benefitIn: Variants = {
    hidden: { opacity: 0, y: 40, rotateX: 14, transformPerspective: 900 },
    show: { opacity: 1, y: 0, rotateX: 0, transformPerspective: 900, transition: { duration: 0.75, ease: EASE } },
};

export function Section2() {
    const reduce = useReducedMotion();
    const t = useTranslations("home.section2");
    const tk = useTranslations("common.kycStatus");
    const steps = t.raw("steps") as Copy[];
    const benefits = t.raw("benefits") as Copy[];
    const graphicRef = useRef<HTMLDivElement>(null);
    const routeRefs = useRef<(SVGPathElement | null)[]>([]);
    const pulseRefs = useRef<(SVGCircleElement | null)[]>([]);
    const graphicOnScreen = useInView(graphicRef);
    // Part of each route between the screen's two edges (in path length), found once per screen size.
    const pulseSpans = useRef<[number, number][] | null>(null);

    // The ribbon draws itself as the reader scrolls through the graphic; each step's card drops onto it
    // when the line's head reaches its column (cards stay once they are in).
    // Scroll can push the line ahead, and once the graphic is properly on screen the line finishes its
    // whole run on its own, so it is always complete while it is being looked at (never filling up
    // behind the reader as they leave). It never draws backwards.
    const { scrollYProgress } = useScroll({ target: graphicRef, offset: ["start 0.85", "start 0.35"] });
    const auto = useMotionValue(0);
    const graphicSeen = useInView(graphicRef, { once: true, amount: 0.45 });
    useEffect(() => {
        if (!graphicSeen) return;
        const controls = animate(auto, 1, { duration: 1.5, ease: [0.45, 0, 0.2, 1] });
        return () => controls.stop();
    }, [graphicSeen, auto]);
    const furthest = useRef(0);
    const target = useTransform(() => (furthest.current = Math.max(furthest.current, scrollYProgress.get(), auto.get())));
    const draw = useSpring(target, { stiffness: 170, damping: 30, restDelta: 0.001 });
    // The line runs from the screen's left edge to its right edge. `overhang` is how far each screen edge
    // sits beyond the graphic, in % of the graphic's width; `edge` is where the line's head is, in the same unit.
    const overhang = useMotionValue(12);
    useEffect(() => {
        const el = graphicRef.current;
        if (!el) return;
        const measure = () => overhang.set(((document.documentElement.clientWidth - el.offsetWidth) / 2 / el.offsetWidth) * 100 + 3);
        measure();
        const ro = new ResizeObserver(measure);
        ro.observe(el);
        window.addEventListener("resize", measure);
        return () => {
            ro.disconnect();
            window.removeEventListener("resize", measure);
        };
    }, [overhang]);
    const edgeAt = (p: number) => -overhang.get() + p * (100 + 2 * overhang.get());
    const edge = useTransform(() => edgeAt(draw.get()));
    const clipRight = useTransform(() => 100 - edge.get());
    const clipLeft = useTransform(() => -overhang.get() - 5);
    const ribbonClip = useMotionTemplate`inset(-50% ${clipRight}% -50% ${clipLeft}%)`;
    const headLeft = useMotionTemplate`${edge}%`;
    const headOpacity = useTransform(draw, [0, 0.04, 0.9, 1], [0, 1, 1, 0]);
    const [lit, setLit] = useState(0);
    const sync = (v: number) => {
        const head = edgeAt(v);
        let n = 0;
        while (n < STEP_COUNT && head >= (n * 100) / STEP_COUNT + STEP_LEAD) n++;
        setLit((prev) => (n > prev ? n : prev));
    };
    useMotionValueEvent(draw, "change", sync);
    // Arriving already scrolled past (reload, anchor link): show what the scroll position has reached.
    useEffect(() => {
        const id = requestAnimationFrame(() => sync(scrollYProgress.get()));
        return () => cancelAnimationFrame(id);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    const shownSteps = reduce ? STEP_COUNT : lit;

    // Pulses enter at the screen's left edge along all three strands, run the whole pipe and leave at the
    // right edge, then loop round while out of sight. They share one period (each route's speed is nudged
    // to fit it), so they stay evenly spaced in the tube. Small on the thin strands, full size in the tube.
    // Skipped while the graphic is off screen.
    useMotionValueEvent(overhang, "change", () => (pulseSpans.current = null));
    useAnimationFrame((t) => {
        const paths = routeRefs.current;
        if (reduce || !graphicOnScreen || paths.some((p) => !p)) return;
        if (!pulseSpans.current) {
            const beyond = (overhang.get() / 100) * 1200 + 16;
            // The routes always run left to right, so the screen edges are found by binary search (a dozen
            // point lookups per edge; stepping along the long paths cost a visible stall on first sight).
            const firstAt = (p: SVGPathElement, total: number, x: number) => {
                let lo = 0;
                let hi = total;
                while (hi - lo > 4) {
                    const mid = (lo + hi) / 2;
                    if (p.getPointAtLength(mid).x >= x) hi = mid;
                    else lo = mid;
                }
                return hi;
            };
            pulseSpans.current = paths.map((path) => {
                const p = path!;
                const total = p.getTotalLength();
                return [firstAt(p, total, -beyond), Math.max(0, firstAt(p, total, 1200 + beyond) - 4)];
            });
        }
        const spans = pulseSpans.current;
        const period = Math.max(...spans.map(([a, b]) => b - a)) / PULSE_SPEED;
        for (let i = 0; i < PULSE_COUNT; i++) {
            const c = pulseRefs.current[i];
            if (!c) continue;
            const route = i % PULSE_ROUTES.length;
            const [from, to] = spans[route];
            const phase = ((t + (i * period) / PULSE_COUNT) % period) / period;
            const pt = paths[route]!.getPointAtLength(from + phase * (to - from));
            const r = 3 + 2 * Math.min(1, Math.max(0, (pt.x - 120) / 120));
            c.setAttribute("cx", String(pt.x));
            c.setAttribute("cy", String(pt.y));
            c.setAttribute("r", String(r));
        }
    });

    return (
        <section className="lp-section2" style={{ color: "#111114", background: "#ffffff", padding: "72px 24px 64px", boxSizing: "border-box", overflowX: "clip" }}>
            {/* heading */}
            <div style={{ maxWidth: 980, margin: "0 auto", textAlign: "center", display: "flex", flexDirection: "column", gap: 18 }}>
                <ScrubHeading
                    text={t("title")}
                    accent={t("titleAccent")}
                    style={{ margin: 0, fontSize: "clamp(34px, 4.4vw, 60px)", lineHeight: 1.06, fontWeight: 600, letterSpacing: "-0.035em", color: "#0c0c10" }}
                />
                <Reveal delay={0.1}>
                    <p style={{ margin: "0 auto", maxWidth: 760, fontSize: "clamp(17px, 1.5vw, 20px)", lineHeight: 1.55, color: "#5f6663" }}>{t("lead")}</p>
                </Reveal>
            </div>

            {/* connected graphic */}
            <div ref={graphicRef} style={{ position: "relative", maxWidth: 1200, margin: "64px auto 0" }}>
                {/* Ribbon drawn by scroll (clip on the wrapper); the blurred tube (static) and the moving pulses live in
                    separate SVG layers so the pulses don't force the blur filter to repaint every frame. */}
                <motion.div
                    className="cl-ribbon"
                    aria-hidden="true"
                    style={{ position: "absolute", left: 0, top: 0, width: "100%", height: 250, pointerEvents: "none", clipPath: reduce ? "none" : ribbonClip }}
                >
                    <svg viewBox="0 0 1200 250" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: 250, overflow: "visible" }}>
                        <defs>
                            <linearGradient id="lps2Tube" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
                                <stop offset="0" stopColor="#dcefe0" />
                                <stop offset="0.35" stopColor="#a7d7b2" />
                                <stop offset="0.7" stopColor="#5fae7a" />
                                <stop offset="1" stopColor="#2c6f4b" />
                            </linearGradient>
                            <filter id="lps2Soft" x="-10%" y="-50%" width="120%" height="200%">
                                <feGaussianBlur stdDeviation="8" />
                            </filter>
                        </defs>
                        {/* incoming strands: information arriving from different places */}
                        <path d={STRANDS[0]} fill="none" stroke="#cfe6d5" strokeWidth="7" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                        <path d={STRANDS[2]} fill="none" stroke="#cfe6d5" strokeWidth="7" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                        <path d={STRANDS[1]} fill="none" stroke="#bfe0c9" strokeWidth="9" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                        {/* main tube */}
                        <path d={RIBBON_FULL} fill="none" stroke="rgba(44,111,75,0.22)" strokeWidth="30" strokeLinecap="round" filter="url(#lps2Soft)" transform="translate(0 12)" vectorEffect="non-scaling-stroke" />
                        <path d={RIBBON_FULL} fill="none" stroke="url(#lps2Tube)" strokeWidth="28" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                        {/* the routes the pulses travel (not drawn) */}
                        {PULSE_ROUTES.map((d, i) => (
                            <path
                                key={i}
                                ref={(el) => {
                                    routeRefs.current[i] = el;
                                }}
                                d={d}
                                fill="none"
                                stroke="none"
                            />
                        ))}
                        <path d={RIBBON_FULL} fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="7" strokeLinecap="round" transform="translate(0 -6)" vectorEffect="non-scaling-stroke" />
                    </svg>
                    <svg viewBox="0 0 1200 250" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: 250, overflow: "visible", willChange: "transform" }}>
                        {/* data pulses travelling along the tube */}
                        {Array.from({ length: PULSE_COUNT }, (_, i) => (
                            <circle
                                key={i}
                                ref={(el) => {
                                    pulseRefs.current[i] = el;
                                }}
                                className="cl-pulse"
                                r="5"
                                cx="-100"
                                cy="162"
                                fill="#ffffff"
                            />
                        ))}
                    </svg>
                </motion.div>
                {/* the glowing head of the line while it draws */}
                {!reduce && (
                    <motion.div
                        className="cl-ribbon s2-head"
                        aria-hidden="true"
                        style={{ position: "absolute", top: 40, left: headLeft, opacity: headOpacity, width: 180, height: 200, marginLeft: -90, pointerEvents: "none" }}
                    />
                )}

                <div className="cl-steps" style={{ position: "relative" }}>
                    {/* 1 Inventory */}
                    <Step n={1} padTop={64} on={shownSteps >= 1} current={shownSteps === 1} title={steps[0].title} text={steps[0].text}>
                        <div style={card}>
                            <div style={cardHead}>
                                <span style={cardTitle}>{t("cards.inventory")}</span>
                                <Pill bg="#e3f1e7" color="#245c3e">{t("cards.available")}</Pill>
                            </div>
                            <div style={row}>
                                <span style={{ color: "#2b302e" }}>RD 1.02ct · F · VS1</span>
                                <span style={{ fontWeight: 600 }}>$6,840</span>
                            </div>
                            <div style={row}>
                                <span style={{ color: "#2b302e" }}>OV 0.90ct · G · VVS2</span>
                                <span style={{ fontWeight: 600 }}>$4,120</span>
                            </div>
                            <div style={row}>
                                <span style={{ color: "#2b302e" }}>PR 1.51ct · E · SI1</span>
                                <span style={{ fontWeight: 600 }}>$9,310</span>
                            </div>
                        </div>
                    </Step>

                    {/* 2 KYC */}
                    <Step n={2} padTop={6} on={shownSteps >= 2} current={shownSteps === 2} title={steps[1].title} text={steps[1].text}>
                        <div style={card}>
                            <div style={cardHead}>
                                <span style={cardTitle}>{t("cards.kycReview")}</span>
                                <span style={muted}>{t("cards.open", { count: "3" })}</span>
                            </div>
                            <div style={rowC}>
                                <span style={stack}>
                                    <span style={strong}>Shah Diamonds</span>
                                    <span style={sub}>{t("cards.customer")}</span>
                                </span>
                                <Pill bg="#e3f1e7" color="#245c3e">{tk("approved")}</Pill>
                            </div>
                            <div style={rowC}>
                                <span style={stack}>
                                    <span style={strong}>Gemline LLP</span>
                                    <span style={sub}>{t("cards.supplier")}</span>
                                </span>
                                <Pill bg="#fdf0d8" color="#8a5300">{tk("inReview")}</Pill>
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: 5, paddingTop: 6, borderTop: "1px solid #f0f2f1" }}>
                                <span style={{ display: "flex", justifyContent: "space-between", color: "#6b736f", fontSize: 11 }}>
                                    <span>{t("cards.documents")}</span>
                                    <span>4 / 5</span>
                                </span>
                                <span style={{ height: 5, borderRadius: 999, background: "#e7efe9", display: "flex" }}>
                                    <motion.span
                                        style={{ width: "80%", borderRadius: 999, background: "#317a51", transformOrigin: "0 50%" }}
                                        initial={reduce ? false : { scaleX: 0 }}
                                        animate={{ scaleX: shownSteps >= 2 ? 1 : 0 }}
                                        transition={{ duration: 1, ease: EASE, delay: 0.35 }}
                                    />
                                </span>
                            </div>
                        </div>
                    </Step>

                    {/* 3 Memos */}
                    <Step n={3} padTop={52} on={shownSteps >= 3} current={shownSteps === 3} title={steps[2].title} text={steps[2].text}>
                        <div style={card}>
                            <div style={cardHead}>
                                <span style={cardTitle}>{t("cards.memos")}</span>
                                <span style={muted}>{t("cards.outOnMemo")}</span>
                            </div>
                            <div style={rowC}>
                                <span style={stack}>
                                    <span style={strong}>#M-1042</span>
                                    <span style={sub}>{t("cards.stones", { count: "8", carats: "12.40" })}</span>
                                </span>
                                <Pill bg="#e6eefc" color="#1f4fa8">{t("cards.out")}</Pill>
                            </div>
                            <div style={rowC}>
                                <span style={stack}>
                                    <span style={strong}>#M-1039</span>
                                    <span style={sub}>{t("cards.stones", { count: "3", carats: "4.15" })}</span>
                                </span>
                                <Pill bg="#fdf0d8" color="#8a5300">{t("cards.dueSoon")}</Pill>
                            </div>
                        </div>
                    </Step>

                    {/* 4 Orders */}
                    <Step n={4} padTop={0} on={shownSteps >= 4} current={shownSteps === 4} title={steps[3].title} text={steps[3].text}>
                        <div style={card}>
                            <div style={cardHead}>
                                <span style={cardTitle}>{t("cards.orders")}</span>
                                <span style={muted}>{t("cards.thisWeek")}</span>
                            </div>
                            <div style={rowC}>
                                <span style={{ color: "#2b302e", fontWeight: 600 }}>#SO-2320</span>
                                <Pill bg="#e3f1e7" color="#245c3e">{t("cards.shipped")}</Pill>
                            </div>
                            <div style={rowC}>
                                <span style={{ color: "#2b302e", fontWeight: 600 }}>#SO-2321</span>
                                <Pill bg="#e6eefc" color="#1f4fa8">{t("cards.packed")}</Pill>
                            </div>
                            <div style={rowC}>
                                <span style={{ color: "#2b302e", fontWeight: 600 }}>#SO-2322</span>
                                <Pill bg="#f0f2f1" color="#4a514e">{t("cards.confirmed")}</Pill>
                            </div>
                        </div>
                    </Step>

                    {/* 5 Financial overview */}
                    <Step n={5} padTop={40} on={shownSteps >= 5} current={shownSteps === 5} title={steps[4].title} text={steps[4].text}>
                        <div style={{ ...card, boxShadow: "0 14px 30px rgba(28,72,48,0.14), 0 0 0 4px rgba(49,122,81,0.12)", gap: 10 }}>
                            <div style={cardHead}>
                                <span style={cardTitle}>{t("cards.receivables")}</span>
                                <span style={{ width: 22, height: 22, borderRadius: 999, background: "#317a51", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="m5 12 5 5L20 7" />
                                    </svg>
                                </span>
                            </div>
                            <span style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em", color: "#0c0c10", lineHeight: 1 }}>$2.8M</span>
                            <motion.span
                                style={{ display: "flex", height: 8, borderRadius: 999, overflow: "hidden", gap: 2, transformOrigin: "0 50%" }}
                                initial={reduce ? false : { clipPath: "inset(0 100% 0 0)" }}
                                animate={{ clipPath: shownSteps >= 5 ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)" }}
                                transition={{ duration: 1.1, ease: EASE, delay: 0.35 }}
                            >
                                <span style={{ width: "58%", background: "#317a51" }} />
                                <span style={{ width: "30%", background: "#e0a53a" }} />
                                <span style={{ width: "12%", background: "#c9d3ce" }} />
                            </motion.span>
                            <span style={{ display: "flex", gap: 10, flexWrap: "wrap", color: "#4a514e", fontSize: 11 }}>
                                <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                                    <span style={{ width: 7, height: 7, borderRadius: 2, background: "#317a51" }} />
                                    {t("cards.paid")}
                                </span>
                                <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                                    <span style={{ width: 7, height: 7, borderRadius: 2, background: "#e0a53a" }} />
                                    {t("cards.outstanding")}
                                </span>
                                <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                                    <span style={{ width: 7, height: 7, borderRadius: 2, background: "#c9d3ce" }} />
                                    {t("cards.overdue")}
                                </span>
                            </span>
                        </div>
                    </Step>
                </div>
            </div>

            {/* benefit cards */}
            <motion.div
                className="cl-cards"
                style={{ maxWidth: 1200, margin: "80px auto 0" }}
                variants={benefitGroup}
                initial={reduce ? false : "hidden"}
                whileInView="show"
                viewport={{ once: true, amount: 0.25 }}
            >
                {benefits.map((b, i) => (
                    <motion.div key={i} className="s2-spot" style={benefitCard} variants={benefitIn} whileHover={reduce ? undefined : { y: -6 }} onPointerMove={spotlightMove}>
                        <span className="s2-icon" style={{ width: 44, height: 44, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                {BENEFIT_ICONS[i]}
                            </svg>
                        </span>
                        <h3 style={{ margin: "8px 0 0", fontSize: 26, lineHeight: 1.15, fontWeight: 600, letterSpacing: "-0.02em", color: "#0c0c10" }}>{b.title}</h3>
                        <p style={{ margin: 0, fontSize: 16, lineHeight: 1.55, color: "#5f6663" }}>{b.text}</p>
                        <span aria-hidden="true" className="s2-dash" style={{ position: "absolute", left: 32, right: 32, bottom: 18, height: 2 }} />
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
}
