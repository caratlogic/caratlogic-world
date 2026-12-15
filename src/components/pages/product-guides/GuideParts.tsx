"use client";

import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { EASE } from "@/components/landing/motion";
import type { Guide } from "./guides";
import "../blogs/blog-parts.css";

/*
 * Pieces shared by the desktop and phone Product Guides pages, in the blog listing's style (blog-parts.css):
 * the product filter and the guide card (with its product on the screenshot).
 */

/** "All", then each product the guides cover (the product names come with the guides, already translated). */
export function ProductChips({ products, value, onChange, counts, idPrefix }: { products: string[]; value: string; onChange: (p: string) => void; counts: Record<string, number>; idPrefix: string }) {
    const t = useTranslations("productGuides");
    const reduce = useReducedMotion();
    return (
        <div className="bl-chips" role="group" aria-label={t("title")}>
            {["", ...products].map((p) => {
                const on = p === value;
                return (
                    <button key={p || "all"} type="button" className={on ? "bl-chip on" : "bl-chip"} aria-pressed={on} onClick={() => onChange(p)}>
                        {on && <motion.span layoutId={`${idPrefix}-chip`} className="bl-chip-fill" aria-hidden="true" transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 }} />}
                        <span className="bl-chip-l">{p || t("all")}</span>
                        <span className="bl-chip-n">{counts[p]}</span>
                    </button>
                );
            })}
        </div>
    );
}

export function GuideCard({ g, compact = false }: { g: Guide; compact?: boolean }) {
    const reduce = useReducedMotion();
    return (
        <motion.a
            href="#"
            className={compact ? "bl-post bl-post-m" : "bl-post"}
            layout={!reduce}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0, scale: 0.96, transition: { duration: 0.2, ease: EASE } }}
            transition={{ duration: 0.5, ease: EASE, layout: { duration: 0.45, ease: EASE } }}
        >
            <span className="bl-cover">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={g.img} alt="" />
                <span className="bl-tag">{g.d}</span>
            </span>
            <span className="bl-body">
                <span className="bl-meta">{g.r}</span>
                <span className="bl-title">{g.t}</span>
                <span className="bl-excerpt">{g.e}</span>
            </span>
        </motion.a>
    );
}
