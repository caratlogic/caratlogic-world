"use client";

import { useEffect, useMemo, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { EASE } from "./motion";
import { CountUp } from "./hero-fx";
import "./platform-viz.css";

/*
 * The live mini demos at the top of each Platform card (desktop and mobile; styles in platform.css,
 * prefixed pv-). Each one only runs while its card is on screen (`active`), and holds a still, finished
 * frame with reduced motion.
 */

/** Steps through `count` states while `active`, waiting `ms[i]` in state i. */
function useSteps(active: boolean, ms: readonly number[]) {
    const [i, setI] = useState(0);
    useEffect(() => {
        if (!active) return;
        const id = window.setTimeout(() => setI((v) => (v + 1) % ms.length), ms[i]);
        return () => window.clearTimeout(id);
    }, [active, i, ms]);
    return i;
}

const Gem = ({ size = 14, color = "#317a51" }: { size?: number; color?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M6 3h12l4 6-10 12L2 9z" />
        <path d="M2 9h20" />
    </svg>
);

export function Panel({ children, height = 188 }: { children: ReactNode; height?: number }) {
    return (
        <div className="pv-panel" aria-hidden="true" style={{ height }}>
            {children}
        </div>
    );
}

/* 1 ─ Find the right stone: a query types itself and the results re-sort. */

const STONES = [
    { spec: "RD 1.02ct · F · VS1", loc: "Antwerp", price: "$6,840" },
    { spec: "RD 1.00ct · F · VS2", loc: "Mumbai", price: "$5,910" },
    { spec: "RD 1.01ct · G · VS1", loc: "New York", price: "$5,480" },
    { spec: "OV 0.90ct · G · VVS2", loc: "Antwerp", price: "$4,120" },
    { spec: "OV 1.20ct · G · VVS2", loc: "Dubai", price: "$7,260" },
    { spec: "EM 3.04ct · Colombia", loc: "Bogotá", price: "$18,400" },
];
const QUERIES = [
    { q: "Round 1ct F VS1", rows: [0, 1, 2], found: 24 },
    { q: "Oval G VVS2 GIA", rows: [3, 4, 0], found: 11 },
    { q: "Emerald 3ct", rows: [5, 3, 4], found: 6 },
];

export function SearchViz({ active }: { active: boolean }) {
    const reduce = useReducedMotion();
    const t = useTranslations("home.platform");
    const [qi, setQi] = useState(0);
    const [typed, setTyped] = useState(reduce ? QUERIES[0].q.length : 0);
    const [phase, setPhase] = useState<"type" | "hold" | "erase">("type");
    const query = QUERIES[qi].q;
    useEffect(() => {
        if (!active || reduce) return;
        let id = 0;
        if (phase === "type") {
            id = window.setTimeout(() => (typed < query.length ? setTyped(typed + 1) : setPhase("hold")), typed < query.length ? 55 : 0);
        } else if (phase === "hold") {
            id = window.setTimeout(() => setPhase("erase"), 2200);
        } else {
            id = window.setTimeout(() => {
                if (typed > 0) setTyped(typed - 1);
                else {
                    setQi((qi + 1) % QUERIES.length);
                    setPhase("type");
                }
            }, 22);
        }
        return () => window.clearTimeout(id);
    }, [active, reduce, phase, typed, query, qi]);
    const done = phase !== "type" || typed === query.length;
    const rows = QUERIES[qi].rows;
    return (
        <Panel>
            <div className="pv-search">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#6b736f" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                    <circle cx="11" cy="11" r="7" />
                    <path d="m20 20-4-4" />
                </svg>
                <span className="pv-typed">
                    {query.slice(0, typed)}
                    <span className="pv-caret" />
                </span>
                <motion.span className="pv-found" animate={{ opacity: done && phase !== "erase" ? 1 : 0 }} transition={{ duration: 0.25 }}>
                    {t("viz.found", { count: String(QUERIES[qi].found) })}
                </motion.span>
            </div>
            <div className="pv-rows">
                <AnimatePresence mode="popLayout" initial={false}>
                    {rows.map((r, i) => (
                        <motion.div
                            key={`${qi}-${r}`}
                            layout
                            className={i === 0 ? "pv-row pv-row-top" : "pv-row"}
                            initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
                            animate={{ opacity: done ? 1 : 0.35, y: 0, filter: "blur(0px)" }}
                            exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                            transition={{ duration: 0.45, ease: EASE, delay: i * 0.06 }}
                        >
                            <span className="pv-gem">
                                <Gem size={12} />
                            </span>
                            <span className="pv-spec">{STONES[r].spec}</span>
                            <span className="pv-loc">{STONES[r].loc}</span>
                            <span className="pv-price">{STONES[r].price}</span>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </Panel>
    );
}

/* 2 ─ Sales and memos: a document travels Quote → Memo → Invoice; an alert pops up at the memo stage. */

const FLOW_MS = [1300, 2600, 2000] as const;

export function MemoFlowViz({ active }: { active: boolean }) {
    const reduce = useReducedMotion();
    const t = useTranslations("home.platform");
    const step = useSteps(active && !reduce, FLOW_MS);
    const at = reduce ? 2 : step;
    const stages = [t("viz.quote"), t("viz.memo"), t("viz.invoice")];
    const pos = ["16.66%", "50%", "83.33%"];
    return (
        <Panel>
            <div className="pv-flow">
                <div className="pv-track">
                    <motion.div className="pv-track-fill" initial={false} animate={{ scaleX: at / 2 }} transition={{ duration: 0.7, ease: EASE }} />
                </div>
                {stages.map((s, i) => (
                    <div key={i} className="pv-stage" style={{ left: pos[i] }}>
                        <motion.span
                            className="pv-node"
                            initial={false}
                            animate={i <= at ? { backgroundColor: "#317a51", borderColor: "#317a51", scale: i === at ? 1.12 : 1 } : { backgroundColor: "#ffffff", borderColor: "#cfd8d3", scale: 1 }}
                            transition={{ duration: 0.4, ease: EASE }}
                        >
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="m5 12 5 5L20 7" />
                            </svg>
                        </motion.span>
                        <span className="pv-stage-label" style={{ color: i <= at ? "#0c0c10" : "#8a928e" }}>
                            {s}
                        </span>
                    </div>
                ))}
                {/* the document riding along the track */}
                <motion.div className="pv-doc" initial={false} animate={{ left: pos[at] }} transition={{ type: "spring", stiffness: 170, damping: 22 }}>
                    <span className="pv-doc-lines" />
                    #M-1042
                </motion.div>
            </div>
            <AnimatePresence>
                {at === 1 && (
                    <motion.div
                        className="pv-alert"
                        initial={{ opacity: 0, y: 18, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.98 }}
                        transition={{ duration: 0.4, ease: EASE, delay: 0.35 }}
                    >
                        <span className="pv-bell">
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#8a5300" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                                <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
                            </svg>
                        </span>
                        {t("viz.memoDue")}
                    </motion.div>
                )}
            </AnimatePresence>
        </Panel>
    );
}

/* 3 ─ Share stock: a stone goes out in a chat, is seen, and the buyer answers. */

const CHAT_MS = [600, 1000, 900, 1300, 2800] as const;

export function ShareViz({ active }: { active: boolean }) {
    const reduce = useReducedMotion();
    const t = useTranslations("home.platform");
    const step = useSteps(active && !reduce, CHAT_MS);
    const s = reduce ? 4 : step;
    return (
        <Panel>
            <div className="pv-chat">
                <AnimatePresence>
                    {s >= 1 && (
                        <motion.div
                            key="out"
                            className="pv-bubble pv-out"
                            initial={{ opacity: 0, y: 16, scale: 0.92 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, transition: { duration: 0.25 } }}
                            transition={{ type: "spring", stiffness: 380, damping: 26 }}
                            style={{ transformOrigin: "100% 100%" }}
                        >
                            <span className="pv-stone">
                                <span className="pv-gem pv-gem-lg">
                                    <Gem size={16} />
                                </span>
                                <span style={{ display: "flex", flexDirection: "column", gap: 1 }}>
                                    <span className="pv-spec">RD 1.02ct · F · VS1</span>
                                    <span className="pv-loc">GIA · $6,840</span>
                                </span>
                            </span>
                            <span className="pv-ticks" style={{ color: s >= 2 ? "#317a51" : "#9aa39f" }}>
                                {s >= 2 ? t("viz.seen") : ""}
                                <svg width="16" height="10" viewBox="0 0 16 10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="m1 5 3 3 5-6" />
                                    <path d="m7 7.5.5.5 6-6" />
                                </svg>
                            </span>
                        </motion.div>
                    )}
                    {s === 3 && (
                        <motion.div key="typing" className="pv-bubble pv-in pv-typing" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.15 } }}>
                            <i />
                            <i />
                            <i />
                        </motion.div>
                    )}
                    {s >= 4 && (
                        <motion.div
                            key="in"
                            className="pv-bubble pv-in"
                            initial={{ opacity: 0, y: 12, scale: 0.92 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, transition: { duration: 0.25 } }}
                            transition={{ type: "spring", stiffness: 380, damping: 26 }}
                            style={{ transformOrigin: "0% 100%" }}
                        >
                            {t("viz.reply")}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </Panel>
    );
}

/* 4 ─ Know what's owed: KPIs count up and a revenue line draws; a crosshair follows the cursor. */

const REVENUE = [42, 48, 45, 56, 61, 58, 66, 72, 69, 81, 88, 96];
const W = 520;
const H = 120;
const PAD = 8;
const px = (i: number) => (i / (REVENUE.length - 1)) * W;
const py = (v: number) => H - PAD - ((v - 30) / 75) * (H - PAD * 2);

function smoothPath(points: [number, number][]) {
    let d = `M ${points[0][0]} ${points[0][1]}`;
    for (let i = 1; i < points.length; i++) {
        const [x0, y0] = points[i - 1];
        const [x1, y1] = points[i];
        const cx = (x0 + x1) / 2;
        d += ` C ${cx} ${y0}, ${cx} ${y1}, ${x1} ${y1}`;
    }
    return d;
}

export function ChartViz({ active, height = 188 }: { active: boolean; height?: number }) {
    const reduce = useReducedMotion();
    const t = useTranslations("home.platform");
    const locale = useLocale();
    const [seen, setSeen] = useState(false);
    // Latches on the first time the card is on screen (state adjusted during render, not in an effect).
    if (active && !seen) setSeen(true);
    const [hover, setHover] = useState<number | null>(null);
    const idx = hover ?? REVENUE.length - 1;
    const months = useMemo(() => {
        const f = new Intl.DateTimeFormat(locale, { month: "short" });
        return REVENUE.map((_, i) => f.format(new Date(2026, i, 1)));
    }, [locale]);
    const pts = REVENUE.map((v, i) => [px(i), py(v)] as [number, number]);
    const line = smoothPath(pts);
    const area = `${line} L ${W} ${H} L 0 ${H} Z`;
    const onMove = (e: PointerEvent<HTMLDivElement>) => {
        const r = e.currentTarget.getBoundingClientRect();
        const f = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
        setHover(Math.round(f * (REVENUE.length - 1)));
    };
    const show = seen || !!reduce;
    return (
        <Panel height={height}>
            <div className="pv-kpis">
                <span className="pv-kpi">
                    <span className="pv-kpi-label">
                        {t("viz.revenue")}
                        <span className="pv-chip-up">+18.2%</span>
                    </span>
                    <span className="pv-kpi-value">{show ? <CountUp to={1.24} prefix="$" suffix="M" decimals={2} delay={0.2} /> : "$0.00M"}</span>
                </span>
                <span className="pv-kpi">
                    <span className="pv-kpi-label">
                        <i style={{ background: "#e0a53a" }} />
                        {t("viz.outstanding")}
                    </span>
                    <span className="pv-kpi-value pv-kpi-sm">{show ? <CountUp to={312} prefix="$" suffix="K" delay={0.35} /> : "$0K"}</span>
                </span>
            </div>
            <div className="pv-chart" onPointerMove={onMove} onPointerLeave={() => setHover(null)}>
                <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" width="100%" height="100%" style={{ display: "block", overflow: "visible" }}>
                    <defs>
                        <linearGradient id="pvArea" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0" stopColor="#317a51" stopOpacity="0.22" />
                            <stop offset="1" stopColor="#317a51" stopOpacity="0" />
                        </linearGradient>
                    </defs>
                    <motion.path d={area} fill="url(#pvArea)" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: show ? 1 : 0 }} transition={{ duration: 0.8, delay: 0.7 }} />
                    <motion.path
                        d={line}
                        fill="none"
                        stroke="#317a51"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        vectorEffect="non-scaling-stroke"
                        initial={reduce ? false : { pathLength: 0 }}
                        animate={{ pathLength: show ? 1 : 0 }}
                        transition={{ duration: 1.4, ease: [0.45, 0, 0.2, 1], delay: 0.15 }}
                    />
                </svg>
                {/* crosshair + tooltip (HTML, so they are never stretched with the chart) */}
                <motion.div style={{ position: "absolute", inset: 0, pointerEvents: "none" }} initial={false} animate={{ opacity: show ? 1 : 0 }} transition={{ duration: 0.4, delay: show && hover === null ? 1.4 : 0 }}>
                    <motion.div className="pv-cross" initial={false} animate={{ left: `${(idx / (REVENUE.length - 1)) * 100}%` }} transition={{ type: "spring", stiffness: 700, damping: 45 }}>
                        <span className="pv-cross-line" />
                        <span className="pv-cross-dot" style={{ top: `${(py(REVENUE[idx]) / H) * 100}%` }} />
                        <span className="pv-tip" style={{ top: `${(py(REVENUE[idx]) / H) * 100}%`, translate: idx > REVENUE.length - 4 ? "-100% 0" : idx < 3 ? "0 0" : "-50% 0" }}>
                            <b>${REVENUE[idx]}K</b> {months[idx]}
                        </span>
                    </motion.div>
                </motion.div>
            </div>
        </Panel>
    );
}

/* 5 ─ Team access: who can see cost prices flips on and off; encryption and backups stay live. */

const ACCESS_MS = [2200, 2200] as const;

export function AccessViz({ active, compact = false }: { active: boolean; compact?: boolean }) {
    const reduce = useReducedMotion();
    const t = useTranslations("home.platform");
    const flip = useSteps(active && !reduce, ACCESS_MS) === 1;
    const people = [
        { initials: "AS", name: "Aarav S.", role: t("viz.owner"), color: "#317a51", on: true },
        { initials: "RK", name: "Rhea K.", role: t("viz.sales"), color: "#3b6fd8", on: !flip },
        { initials: "MT", name: "Mark T.", role: t("viz.accounts"), color: "#c27a12", on: true },
    ];
    return (
        <Panel>
            <div className="pv-access" style={{ gridTemplateColumns: compact ? "1fr" : "minmax(0, 1.5fr) minmax(0, 1fr)" }}>
                <div className="pv-people">
                    <div className="pv-people-head">
                        <span />
                        <span>{t("viz.costPrices")}</span>
                    </div>
                    {people.map((p) => (
                        <div key={p.initials} className="pv-person">
                            <span className="pv-avatar" style={{ background: p.color }}>
                                {p.initials}
                            </span>
                            <span className="pv-person-name">
                                {p.name}
                                <span className="pv-role">{p.role}</span>
                            </span>
                            <span className={p.on ? "pv-switch pv-switch-on" : "pv-switch"}>
                                <motion.i layout transition={{ type: "spring", stiffness: 500, damping: 32 }} />
                            </span>
                        </div>
                    ))}
                </div>
                {!compact && (
                    <div className="pv-vault">
                        <span className="pv-shield">
                            <span className="pv-scan" />
                            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#317a51" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                <rect x="9" y="10.5" width="6" height="5" rx="1" />
                                <path d="M10.5 10.5V9a1.5 1.5 0 0 1 3 0v1.5" />
                            </svg>
                        </span>
                        <span className="pv-vault-text">
                            <b>{t("viz.encrypted")}</b>
                            <span>
                                <i className="pv-live" />
                                {t("viz.backedUp")}
                            </span>
                        </span>
                    </div>
                )}
            </div>
        </Panel>
    );
}

/** Is the element at least partly on screen (for pausing the demos)? */
export function useOnScreen<T extends Element>() {
    const ref = useRef<T>(null);
    const [on, setOn] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { rootMargin: "0px 0px -15% 0px", threshold: 0.2 });
        io.observe(el);
        return () => io.disconnect();
    }, []);
    return [ref, on] as const;
}
