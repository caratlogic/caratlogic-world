"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { EASE, itemVariants } from "@/components/landing/motion";
import { PlatformPill } from "@/components/landing/Platform";
import { usePathname } from "@/i18n/navigation";
import type { FeatureDocContent } from "./types";

/* Pieces shared by the desktop and phone feature-doc pages. */

export const Arrow = ({ stroke, size = 16, width = 2.4 }: { stroke: string; size?: number; width?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
    </svg>
);

/** The small pill above the title, as on the home page: "Features" or "Integrations", from where the page lives. */
export function GroupPill() {
    const tc = useTranslations("common");
    const path = usePathname();
    return <PlatformPill>{path.includes("/integrations") ? tc("links.integrations") : tc("nav.features")}</PlatformPill>;
}

/** The "On this page" entries: explicit, or each section with a label, the example if it has one, then the FAQs. */
export function useTocItems(content: FeatureDocContent): [string, string][] {
    const tc = useTranslations("common");
    if (content.tocItems) return content.tocItems;
    return [
        ...content.sections.filter((s) => s.toc).map((s) => [s.id, s.toc] as [string, string]),
        ...(content.example?.toc ? [["example", content.example.toc] as [string, string]] : []),
        ["faqs", tc("links.faq")],
    ];
}

/** A note inside a section (a tip, or "Example: …"): a soft green panel with a green rule. */
export function DocNote({ text, label, compact = false }: { text: string; label?: string; compact?: boolean }) {
    return (
        <div className="fd-note" style={{ padding: compact ? "14px 16px" : "18px 20px", borderRadius: compact ? 14 : 16 }}>
            <span className="fd-note-bar" />
            <p style={{ fontSize: compact ? 15 : 16, color: "#2b302e" }}>
                {label && <strong style={{ color: "#0c0c10", fontWeight: 600 }}>{label} </strong>}
                {text}
            </p>
        </div>
    );
}

/** One question: the answer opens below; the round toggle turns brand green and its plus becomes a minus. */
export function DocFaqItem({ q, a, open, onToggle, id, compact = false }: { q: string; a: string; open: boolean; onToggle: () => void; id: string; compact?: boolean }) {
    const reduce = useReducedMotion();
    const t = reduce ? { duration: 0 } : { duration: 0.35, ease: EASE };
    return (
        <motion.div
            variants={itemVariants}
            style={{
                borderRadius: compact ? 16 : 18,
                background: "#ffffff",
                border: `1px solid ${open ? "#cfe2d6" : "#e6e9e8"}`,
                boxShadow: open ? "0 14px 30px rgba(16,24,20,0.07)" : undefined,
                transition: "border-color .2s ease, box-shadow .2s ease",
            }}
        >
            <button
                type="button"
                className="cl-q"
                onClick={onToggle}
                aria-expanded={open}
                aria-controls={`${id}-panel`}
                id={`${id}-btn`}
                style={{ width: "100%", minHeight: compact ? 60 : 64, display: "flex", alignItems: "center", justifyContent: "space-between", gap: compact ? 14 : 18, padding: compact ? "15px 16px 15px 18px" : "16px 20px", border: "none", background: "transparent", cursor: "pointer", fontFamily: "inherit", textAlign: "left" }}
            >
                <span style={{ fontSize: compact ? 15 : 17, fontWeight: 500, lineHeight: 1.4, color: "#0c0c10" }}>{q}</span>
                <motion.span
                    initial={false}
                    animate={{ backgroundColor: open ? "#245c3e" : "#f1f3f2" }}
                    transition={reduce ? { duration: 0 } : { duration: 0.2 }}
                    style={{ flex: "none", width: 30, height: 30, borderRadius: 999, display: "flex", alignItems: "center", justifyContent: "center" }}
                >
                    <motion.svg width={compact ? 13 : 14} height={compact ? 13 : 14} viewBox="0 0 24 24" fill="none" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true" initial={false} animate={{ rotate: open ? 180 : 0, stroke: open ? "#ffffff" : "#111827" }} transition={t}>
                        <path d="M5 12h14" />
                        <motion.path d="M12 5v14" initial={false} animate={{ rotate: open ? 90 : 0, opacity: open ? 0 : 1 }} transition={t} style={{ transformOrigin: "center", transformBox: "fill-box" }} />
                    </motion.svg>
                </motion.span>
            </button>
            <AnimatePresence initial={false}>
                {open && (
                    <motion.div key="panel" id={`${id}-panel`} role="region" aria-labelledby={`${id}-btn`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={t} style={{ overflow: "hidden" }}>
                        <p style={{ margin: 0, padding: compact ? "0 18px 18px" : "0 20px 20px", fontSize: compact ? 14 : 16, lineHeight: compact ? 1.65 : 1.7, color: "#5f6663" }}>{a}</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

/** The brand-green card background used by the "Example" and closing cards (in place of the old navy). */
export const GREEN_CARD = "linear-gradient(135deg, #1f5236 0%, #245c3e 50%, #2f7650 100%)";
