"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { EASE } from "./motion";

/*
 * The hero's live activity feed: notifications from the product (a memo coming back, an invoice paid, a KYC
 * approval, a marketplace sync, a new stone) stack up one after another, newest in front, like the app's own
 * notifications. Texts are home.hero.toasts (same order as KINDS).
 *
 * Given a `feed`, it shows those instead: what the hero's live demo has just done (a stone added, its label
 * printed, a memo or an invoice created…), newest in front.
 */

type Kind = { bg: string; fg: string; icon: ReactNode };

const KINDS: Kind[] = [
    // memo returned
    { bg: "#e6eefc", fg: "#1f4fa8", icon: <><path d="M9 14 4 9l5-5" /><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11" /></> },
    // invoice paid
    { bg: "#e3f1e7", fg: "#245c3e", icon: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m8.5 12 2.5 2.5L16 9.5" /></> },
    // KYC approved
    { bg: "#e9f4ee", fg: "#2c6f4b", icon: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></> },
    // marketplace sync
    { bg: "#efeafe", fg: "#5b3fc4", icon: <><path d="M21 12a9 9 0 0 1-15.5 6.2L3 16" /><path d="M3 12A9 9 0 0 1 18.5 5.8L21 8" /><path d="M21 3v5h-5" /><path d="M3 21v-5h5" /></> },
    // stone added
    { bg: "#fdf0d8", fg: "#8a5300", icon: <><path d="M6 3h12l4 6-10 12L2 9z" /><path d="M2 9h20" /><path d="m10 3-2 6 4 12 4-12-2-6" /></> },
];

/** A new notification every 2.2s; the first one arrives sooner, so the stack feels live right away. */
const INTERVAL = 2200;
const FIRST = 1200;
/** Toasts kept on screen: the newest in front, one tucked behind it. */
const VISIBLE = 2;

type Item = { id: number; kind: number };

export type ToastFeedItem = { id: number; kind: "added" | "label" | "saved" | "memo" | "invoice" | "imported"; title: string; text: string };

const FEED_KINDS: Record<ToastFeedItem["kind"], Kind> = {
    added: KINDS[4],
    // barcode label printed
    label: { bg: "#e3f1e7", fg: "#245c3e", icon: <path d="M3 5v14M7 5v14M10 5v14M14 5v14M17 5v14M21 5v14" /> },
    // stone updated
    saved: { bg: "#e9f4ee", fg: "#2c6f4b", icon: <><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" /></> },
    // memo out created
    memo: { bg: "#e6eefc", fg: "#1f4fa8", icon: <><path d="m22 2-7 20-4-9-9-4z" /><path d="M22 2 11 13" /></> },
    // invoice created
    invoice: { bg: "#e3f1e7", fg: "#245c3e", icon: <><path d="M4 2v20l3-2 3 2 2-2 2 2 3-2 3 2V2l-3 2-3-2-2 2-2-2-3 2Z" /><path d="M8 9h8M8 13h6" /></> },
    // stock sheet imported
    imported: { bg: "#e9f4ee", fg: "#2c6f4b", icon: <><path d="M4 14.9A7 7 0 1 1 15.7 8h1.8a4.5 4.5 0 0 1 2.5 8.2" /><path d="M12 12v9M16 16l-4-4-4 4" /></> },
};

export function HeroToasts({ width = 300, compact = false, feed = null }: { width?: number; compact?: boolean; feed?: ToastFeedItem[] | null }) {
    const t = useTranslations("home.hero");
    const toasts = t.raw("toasts") as { title: string; text: string }[];
    const reduce = useReducedMotion();
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { amount: 0.2 });
    const [items, setItems] = useState<Item[]>([{ id: 0, kind: 0 }]);

    useEffect(() => {
        if (reduce || !inView || feed) return;
        const tick = () => {
            if (document.hidden) return;
            setItems((prev) => {
                const next = prev[0].id + 1;
                return [{ id: next, kind: next % KINDS.length }, ...prev].slice(0, VISIBLE + 1);
            });
        };
        let timer = 0;
        const first = window.setTimeout(() => {
            tick();
            timer = window.setInterval(tick, INTERVAL);
        }, FIRST);
        return () => {
            window.clearTimeout(first);
            window.clearInterval(timer);
        };
    }, [reduce, inView, feed]);

    // what to show: the demo's own events, or the cycle of product notifications
    const shown = feed
        ? feed.slice(0, VISIBLE + 1).map((f) => ({ key: `f${f.id}`, kind: FEED_KINDS[f.kind], title: f.title, text: f.text }))
        : items.map((item) => ({ key: `c${item.id}`, kind: KINDS[item.kind], title: toasts[item.kind].title, text: toasts[item.kind].text }));

    const pad = compact ? "10px 12px" : "12px 14px";
    return (
        <div ref={ref} aria-hidden="true" style={{ position: "relative", width, height: compact ? 74 : 86 }}>
            <AnimatePresence initial={false}>
                {shown.map((item, depth) => {
                    const kind = item.kind;
                    const hidden = depth >= VISIBLE;
                    return (
                        <motion.div
                            key={item.key}
                            className={feed ? "cl-glass hx-solid" : "cl-glass"}
                            initial={{ opacity: 0, y: -26, scale: 1.04 }}
                            animate={{
                                opacity: hidden ? 0 : depth === 0 ? 1 : 0.62,
                                y: depth * (compact ? 9 : 11),
                                scale: 1 - depth * 0.05,
                            }}
                            exit={{ opacity: 0, y: 26, scale: 0.88 }}
                            transition={{ duration: 0.45, ease: EASE }}
                            style={{
                                position: "absolute",
                                top: 0,
                                left: 0,
                                right: 0,
                                zIndex: 10 - depth,
                                transformOrigin: "50% 100%",
                                display: "flex",
                                alignItems: "center",
                                gap: compact ? 10 : 12,
                                padding: pad,
                                borderRadius: compact ? 16 : 18,
                                boxSizing: "border-box",
                            }}
                        >
                            <span style={{ flex: "none", width: compact ? 32 : 38, height: compact ? 32 : 38, borderRadius: compact ? 10 : 12, background: kind.bg, display: "flex", alignItems: "center", justifyContent: "center" }}>
                                <svg width={compact ? 16 : 19} height={compact ? 16 : 19} viewBox="0 0 24 24" fill="none" stroke={kind.fg} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    {kind.icon}
                                </svg>
                            </span>
                            <span style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 2 }}>
                                <span style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 8 }}>
                                    <span style={{ fontSize: compact ? 12.5 : 13.5, fontWeight: 600, color: "#0c0c10", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.title}</span>
                                    {!compact && <span style={{ flex: "none", fontSize: 11, color: "#8a918e" }}>{t("justNow")}</span>}
                                </span>
                                <span style={{ fontSize: compact ? 11 : 12, color: "#5f6663", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.text}</span>
                            </span>
                        </motion.div>
                    );
                })}
            </AnimatePresence>
        </div>
    );
}
