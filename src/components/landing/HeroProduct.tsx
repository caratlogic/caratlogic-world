"use client";

import { useCallback, useEffect, useReducer, useRef, useSyncExternalStore, type CSSProperties, type ReactNode, type RefObject } from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useTranslations } from "next-intl";
import { EASE } from "./motion";
import { LiveNumber } from "./hero-fx";
import { HeroToasts, type ToastFeedItem } from "./HeroToasts";
import { ledgerAt, type Ledger, type Step } from "./demo/demo-data";
import type { DemoEvent } from "./demo/LiveDemo";
import { enter, enterRise, NO_IMAGE } from "@/components/site/enter";

/*
 * The desktop hero's product: the frame that straightens as it scrolls up, the live demo working inside it, the bar
 * that jumps between the demo's chapters, and the cards around it, which read the same book the demo changes.
 */

/** Loaded only on desktop layouts, once the frame is near the screen. */
const LiveDemo = dynamic(() => import("./demo/LiveDemo").then((m) => m.LiveDemo), { ssr: false });
const DemoDock = dynamic(() => import("./demo/DemoDock").then((m) => m.DemoDock), { ssr: false });

const ACCENT = "#317A51";
/** The notifications hang 76px outside the frame's sides, pulled in on narrower screens so they stay 12px inside the viewport. */
const CARD_SIDE = "max(-76px, calc((min(1180px, 100vw - 48px) - 100vw) / 2 + 12px))";

const chipBase: CSSProperties = { boxSizing: "border-box", borderRadius: 20 };

const BARS: [string, string][] = [
    ["35%", "#d3eadb"],
    ["50%", "#bfe0c9"],
    ["42%", "#a7d7b2"],
    ["66%", "#7fc391"],
    ["58%", "#5fae7a"],
    ["82%", "#3f9463"],
    ["100%", ACCENT],
];

/** False while the server renders and the page hydrates, true after: for choices the server can't make. */
const noSubscribe = () => () => {};
const useHydrated = () => useSyncExternalStore(noSubscribe, () => true, () => false);

/** How often a floating card takes a new place while the pointer moves (ms); the glide between is a CSS transition. */
const FOLLOW_EVERY = 90;

/**
 * Places a floating element at a depth: it follows the pointer and drifts up with the scroll by `depth`, so nearer
 * things (larger depth) move more than the product frame behind them. Both movements are CSS (`.hx-side`), so they
 * stay smooth while the page is busy: the script only says where to go, a few times a second.
 */
function Depth({ depth, className, children }: { depth: number; className: string; children: ReactNode }) {
    const ref = useRef<HTMLDivElement>(null);
    const reduce = useReducedMotion();
    useEffect(() => {
        const el = ref.current;
        if (!el || reduce) return;
        let timer = 0;
        let x = 0;
        let y = 0;
        const place = () => {
            timer = 0;
            el.style.translate = `${((x / window.innerWidth - 0.5) * depth * 34).toFixed(1)}px ${((y / window.innerHeight - 0.5) * depth * 26).toFixed(1)}px`;
        };
        const onMove = (e: PointerEvent) => {
            if (e.pointerType !== "mouse" || window.scrollY > window.innerHeight) return;
            x = e.clientX;
            y = e.clientY;
            if (!timer) timer = window.setTimeout(place, FOLLOW_EVERY);
        };
        window.addEventListener("pointermove", onMove, { passive: true });
        return () => {
            window.clearTimeout(timer);
            window.removeEventListener("pointermove", onMove);
        };
    }, [reduce, depth]);
    return (
        <div ref={ref} className={className} style={{ position: "absolute", "--depth": depth } as CSSProperties}>
            {children}
        </div>
    );
}

/** The product frame leans back and sits a little smaller, then straightens to full size as it scrolls up. */
function useFrameTilt() {
    const ref = useRef<HTMLDivElement>(null);
    const reduce = useReducedMotion();
    // 0 when the frame's top is at 95% of the viewport, 1 when it reaches 20%.
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "start 0.2"] });
    const eased = useTransform(scrollYProgress, (p) => 1 - Math.pow(1 - p, 2));
    const scale = useTransform(eased, [0, 1], [0.88, 1]);
    const rotateX = useTransform(eased, [0, 1], [18, 0]);
    return { ref, scale: reduce ? 1 : scale, rotateX: reduce ? 0 : rotateX };
}

const millions = (n: number) => `$${n.toFixed(1)}M`;
const whole = (n: number) => String(Math.round(n));

type DemoState = { on: boolean; paused: boolean; playing: boolean; step: Step | null; jump: { n: number; step: Step }; run: number; ledger: Ledger; feed: ToastFeedItem[] | null; seen: number };
const START: DemoState = { on: false, paused: false, playing: false, step: null, jump: { n: 0, step: "add" }, run: 0, ledger: ledgerAt("add"), feed: null, seen: 0 };

export function HeroProduct({ wrapRef, gap }: { wrapRef: RefObject<HTMLDivElement | null>; gap: string }) {
    const reduce = useReducedMotion();
    const t = useTranslations("home.hero");
    const { ref: frameRef, scale, rotateX } = useFrameTilt();
    const [demo, set] = useReducer((s: DemoState, p: Partial<DemoState> | ((s: DemoState) => Partial<DemoState>)) => ({ ...s, ...(typeof p === "function" ? p(s) : p) }), START);
    const { on, paused, playing, step, jump, run, ledger, feed } = demo;

    // the demo takes the picture's place once the browser is idle and the frame is near the screen (with reduced
    // motion it waits to be started from the bar)
    useEffect(() => {
        if (reduce !== false || on) return;
        const el = wrapRef.current;
        if (!el || !window.matchMedia("(min-width: 768px)").matches) return;
        const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
        let idle = 0;
        const start = () => set({ on: true });
        const io = new IntersectionObserver(
            ([e]) => {
                if (!e.isIntersecting) return;
                io.disconnect();
                idle = w.requestIdleCallback ? w.requestIdleCallback(start, { timeout: 1500 }) : window.setTimeout(start, 600);
            },
            { rootMargin: "300px 0px" },
        );
        io.observe(el);
        return () => {
            io.disconnect();
            if (w.cancelIdleCallback) w.cancelIdleCallback(idle);
            else window.clearTimeout(idle);
        };
    }, [reduce, on, wrapRef]);

    const onStep = useCallback((s: Step) => set((d) => ({ step: s, run: d.run + 1 })), []);
    const onPlaying = useCallback((p: boolean) => set({ playing: p }), []);
    const onLedger = useCallback((l: Ledger) => set({ ledger: l }), []);
    const onEvent = useCallback((e: DemoEvent) => set((d) => ({ seen: d.seen + 1, feed: [{ id: d.seen + 1, ...e }, ...(d.feed ?? [])].slice(0, 3) })), []);
    // a notification stays long enough to read, then leaves the app's top bar clear
    const newest = feed?.[0]?.id;
    useEffect(() => {
        if (!newest) return;
        const id = window.setTimeout(() => set({ feed: [] }), 4200);
        return () => window.clearTimeout(id);
    }, [newest]);
    const onPick = useCallback((s: Step) => set((d) => ({ on: true, paused: false, step: s, jump: { n: d.jump.n + 1, step: s } })), []);
    const onToggle = useCallback(() => set((d) => (d.on ? { paused: !d.paused } : { on: true, paused: false })), []);

    // with motion allowed the demo is coming, so the notifications wait for its events (decided after hydration:
    // the server can't know the reader's motion setting)
    const hydrated = useHydrated();
    const toasts = (hydrated && reduce === false) || on ? (feed ?? []) : null;

    // load-in: the floating pieces fade and sharpen (their own transforms hold the tilt, the bob and the parallax)
    const fade = (i: number) =>
        reduce ? {} : { initial: { opacity: 0, scale: 0.94, filter: "blur(10px)" }, animate: { opacity: 1, scale: 1, filter: "blur(0px)" }, transition: { duration: 1, ease: EASE, delay: 0.9 + i * 0.14 } };
    const grow = (delay: number, axis: "x" | "y") =>
        reduce ? {} : { initial: { [axis === "x" ? "scaleX" : "scaleY"]: 0 }, animate: { [axis === "x" ? "scaleX" : "scaleY"]: 1 }, transition: { duration: 1.1, ease: EASE, delay } };

    return (
        <div ref={wrapRef} style={{ position: "relative", zIndex: 2, maxWidth: 1180, margin: `${gap} auto 0`, perspective: 2200, perspectiveOrigin: "50% 0%" }}>
            <div aria-hidden="true" className="hx-fire" />

            {/* the book's two totals, above the frame on either side of the copy: they move as the demo adds, sends and sells */}
            <Depth depth={0.9} className="hx-side hx-side-l">
                <motion.div {...fade(0)} aria-hidden="true" data-field-avoid className="cl-float cl-bob cl-glass hx-solid hx-card" style={{ ...chipBase, width: 228, padding: 16, flexDirection: "column", gap: 12, rotate: -5 }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <span style={{ fontSize: 14.5, fontWeight: 500, color: "#5b6360" }}>{t("chips.totalCost")}</span>
                        <span style={{ flex: "none", width: 32, height: 32, borderRadius: 10, background: "#e3f1e7", display: "grid", placeItems: "center" }}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={ACCENT} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M6 3h12l4 6-10 12L2 9z" />
                                <path d="M2 9h20" />
                            </svg>
                        </span>
                    </div>
                    <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: "-0.02em", color: "#0c0c10", lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>
                        <LiveNumber v={ledger.value} format={millions} />
                    </div>
                    <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 46 }}>
                        {BARS.map(([h, c], i) => (
                            <motion.span key={c} {...grow(1.15 + i * 0.07, "y")} style={{ flex: 1, height: h, borderRadius: 5, background: c, transformOrigin: "50% 100%" }} />
                        ))}
                    </div>
                    <motion.div key={ledger.stock[0]} initial={{ opacity: 0.2, y: 3 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE }} style={{ fontSize: 13.5, color: "#6b736f", fontVariantNumeric: "tabular-nums" }}>
                        {t("chips.stockSummary", { stock: String(ledger.stock[0]), carats: ledger.stock[1] })}
                    </motion.div>
                </motion.div>
            </Depth>
            <Depth depth={0.7} className="hx-side hx-side-r">
                <motion.div {...fade(1)} aria-hidden="true" data-field-avoid className="cl-float cl-bob2 cl-glass hx-solid hx-card" style={{ ...chipBase, width: 228, padding: 16, flexDirection: "column", gap: 12, rotate: 4 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <span style={{ width: 42, height: 42, borderRadius: 12, background: ACCENT, display: "grid", placeItems: "center", boxShadow: "0 6px 14px rgba(44,111,75,0.35)" }}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="m22 2-7 20-4-9-9-4z" />
                                <path d="M22 2 11 13" />
                            </svg>
                        </span>
                        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                            <span style={{ fontSize: 14.5, fontWeight: 500, color: "#5b6360" }}>{t("chips.outOnMemo")}</span>
                            <span style={{ fontSize: 24, fontWeight: 700, color: "#0c0c10", letterSpacing: "-0.02em", fontVariantNumeric: "tabular-nums" }}>
                                <LiveNumber v={1.2} format={millions} delay={1.25} />
                            </span>
                        </div>
                    </div>
                    <div style={{ height: 7, borderRadius: 999, background: "#e7efe9", overflow: "hidden", display: "flex" }}>
                        <motion.span {...grow(1.3, "x")} style={{ width: ledger.memo[0] > 64 ? "70%" : "64%", background: ACCENT, borderRadius: 999, transformOrigin: "0 50%", transition: "width 0.9s cubic-bezier(0.16, 1, 0.3, 1)" }} />
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13.5, color: "#6b736f", fontVariantNumeric: "tabular-nums" }}>
                        <span>{t("chips.memos", { count: whole(ledger.memo[0]) })}</span>
                        <span>{ledger.memo[1]} ct</span>
                    </div>
                </motion.div>
            </Depth>

            <motion.div ref={frameRef} style={{ position: "relative", scale, rotateX, transformOrigin: "50% 0%", willChange: "transform" }}>
                <motion.div
                    {...enterRise}
                    className="hx-frame"
                    data-cursor={on ? undefined : "view"}
                    style={{ position: "relative", padding: 14, borderRadius: 26, boxSizing: "border-box" }}
                >
                    <div style={{ background: "#ffffff", borderRadius: 14, overflow: "hidden", boxShadow: "0 0 0 1px rgba(16,24,20,0.06)" }}>
                        <div className="hx-chrome">
                            <i style={{ background: "#ff5f57" }} />
                            <i style={{ background: "#febc2e" }} />
                            <i style={{ background: "#28c840" }} />
                            <span className="hx-url">
                                <span>
                                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <rect x="5" y="11" width="14" height="10" rx="2" />
                                        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                                    </svg>
                                    caratlogic.com
                                </span>
                                <span>
                                    <i className="hx-live" aria-hidden="true" />
                                    {t("live")}
                                </span>
                            </span>
                        </div>
                        <div style={{ position: "relative" }}>
                            <picture>
                                <source media="(max-width: 767px)" srcSet={NO_IMAGE} />
                                <img src="/design/dashboard.webp" srcSet="/design/dashboard-1280.webp 1280w, /design/dashboard.webp 1912w" sizes="(min-width: 1360px) 1180px, 88vw" width={1912} height={915} fetchPriority="high" alt={t("dashboardAlt")} aria-hidden={on || undefined} style={{ display: "block", width: "100%", height: "auto" }} />
                            </picture>
                            {on && <LiveDemo paused={paused} jump={jump} onStep={onStep} onPlaying={onPlaying} onLedger={onLedger} onEvent={onEvent} />}
                        </div>
                    </div>

                    {/* what the demo has just done, over the browser bar: clear of the app's own buttons */}
                    <motion.div {...enter(1.0)} className="cl-float" style={{ position: "absolute", right: CARD_SIDE, top: -6, zIndex: 4 }}>
                        <HeroToasts width={310} feed={toasts} />
                    </motion.div>
                    <div className="hx-dock">
                        <DemoDock step={on ? step : null} run={run} playing={playing} onPick={onPick} onToggle={onToggle} />
                    </div>
                </motion.div>
            </motion.div>
        </div>
    );
}
