"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { useFormatter, useTranslations } from "next-intl";
import { MotionLink } from "@/i18n/MotionLink";
import { EASE } from "@/components/landing/motion";
import type { BlogCategory } from "@/content/blogs";
import { BLOG_CATEGORIES, BLOG_DATE_FORMAT, blogDate, type BlogPost } from "./posts";
import "./blog-parts.css";

/*
 * Pieces shared by the desktop and phone blog listings: the category filter, the post card (with its category on
 * the cover) and the wide "featured" card for the newest post.
 */

export const cardVariants: Variants = {
    hidden: { opacity: 0, y: 0 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: EASE } },
    exit: { opacity: 0, scale: 0.96, transition: { duration: 0.2, ease: EASE } },
};

export type CategoryFilter = "all" | BlogCategory;

/** "All", then each category; the chosen one fills green (its fill slides between chips). */
export function CategoryChips({ value, onChange, counts, idPrefix }: { value: CategoryFilter; onChange: (c: CategoryFilter) => void; counts: Record<CategoryFilter, number>; idPrefix: string }) {
    const t = useTranslations("blogs");
    const tl = useTranslations("common.links");
    const reduce = useReducedMotion();
    const items: CategoryFilter[] = ["all", ...BLOG_CATEGORIES];
    return (
        <div className="bl-chips" role="group" aria-label={t("title")}>
            {items.map((c) => {
                const on = c === value;
                return (
                    <button key={c} type="button" className={on ? "bl-chip on" : "bl-chip"} aria-pressed={on} onClick={() => onChange(c)}>
                        {on && <motion.span layoutId={`${idPrefix}-chip`} className="bl-chip-fill" aria-hidden="true" transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 }} />}
                        <span className="bl-chip-l">{c === "all" ? t("all") : tl(c)}</span>
                        <span className="bl-chip-n">{counts[c]}</span>
                    </button>
                );
            })}
        </div>
    );
}

/** Date · reading time. */
function Meta({ p }: { p: BlogPost }) {
    const t = useTranslations("blogs");
    const format = useFormatter();
    return (
        <span className="bl-meta">
            {format.dateTime(blogDate(p.d), BLOG_DATE_FORMAT)} · {t("readTime", { minutes: p.r })}
        </span>
    );
}

/** The cover image with the post's category on it. */
function Cover({ p, wide = false }: { p: BlogPost; wide?: boolean }) {
    const tl = useTranslations("common.links");
    return (
        <span className={wide ? "bl-cover bl-cover-wide" : "bl-cover"}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.img} alt="" />
            <span className="bl-tag">{tl(p.c)}</span>
        </span>
    );
}

export function PostCard({ p, compact = false }: { p: BlogPost; compact?: boolean }) {
    const reduce = useReducedMotion();
    return (
        <MotionLink href={p.href} className={compact ? "bl-post bl-post-m" : "bl-post"} layout={!reduce} variants={cardVariants} exit={reduce ? undefined : "exit"} transition={{ layout: { duration: 0.45, ease: EASE } }}>
            <Cover p={p} />
            <span className="bl-body">
                <Meta p={p} />
                <span className="bl-title">{p.t}</span>
                <span className="bl-excerpt">{p.e}</span>
            </span>
        </MotionLink>
    );
}

/** The newest post, as a wide card: the cover on one side, the post and "Read article" on the other. */
export function FeaturedCard({ p, compact = false }: { p: BlogPost; compact?: boolean }) {
    const t = useTranslations("blogs");
    return (
        <MotionLink href={p.href} className={compact ? "bl-feat bl-feat-m" : "bl-feat"} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE, delay: 0.15 }}>
            <Cover p={p} wide />
            <span className="bl-feat-body">
                <Meta p={p} />
                <span className="bl-feat-title">{p.t}</span>
                <span className="bl-excerpt">{p.e}</span>
                <span className="bl-read">
                    {t("read")}
                    <span className="bl-read-ic" aria-hidden="true">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14" />
                            <path d="m13 6 6 6-6 6" />
                        </svg>
                    </span>
                </span>
            </span>
        </MotionLink>
    );
}
