"use client";

import { AnimatePresence, motion, useReducedMotion, type Variants } from "motion/react";
import { useId, useState } from "react";
import { useTranslations } from "next-intl";
import { EASE, REVEAL_VIEWPORT } from "@/components/landing/motion";
import { AccentLast } from "@/components/landing/hero-fx";
import { PlatformPill } from "@/components/landing/Platform";
import { BLOG_CATEGORIES, PAGE_SIZE, filterPosts, type BlogPost } from "./posts";
import { CategoryChips, FeaturedCard, PostCard, type CategoryFilter } from "./BlogParts";
import "./blogs.css";

/*
 * Blog listing, desktop: the "Resources" pill, the title (in the serif) and lead, a search field and the category
 * filter; then the newest post as a wide featured card (when nothing is filtered) and the rest in a grid that grows
 * PAGE_SIZE at a time.
 */

const gridVariants: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };

export function BlogsDesktop({ posts: all }: { posts: BlogPost[] }) {
    const reduce = useReducedMotion();
    const t = useTranslations("blogs");
    const tn = useTranslations("common.nav");
    const [query, setQuery] = useState("");
    const [cat, setCat] = useState<CategoryFilter>("all");
    const [shown, setShown] = useState(PAGE_SIZE);
    const searching = query.trim() !== "";
    const inCat = cat === "all" ? all : all.filter((p) => p.c === cat);
    const matches = filterPosts(inCat, query);
    // the newest post leads as a wide card while nothing is searched or filtered
    const featured = !searching && cat === "all" ? matches[0] : undefined;
    const rest = featured ? matches.slice(1) : matches;
    // a search covers every post; otherwise the list grows PAGE_SIZE at a time
    const posts = searching ? rest : rest.slice(0, shown);
    const hasMore = !searching && rest.length > shown;
    const counts = Object.fromEntries([["all", all.length], ...BLOG_CATEGORIES.map((c) => [c, all.filter((p) => p.c === c).length])]) as Record<CategoryFilter, number>;
    const searchId = useId();

    return (
        <div className="pg-blogs" style={{ color: "#111114", background: "#ffffff" }}>
            {/* ============ TITLE ============ */}
            <section className="bl-hero">
                <span aria-hidden="true" className="bl-glow" />
                <div className="bl-hero-in">
                    <motion.div initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}>
                        <PlatformPill>{tn("resources")}</PlatformPill>
                    </motion.div>
                    <motion.h1 initial={reduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE }}>
                        <AccentLast text={t("title")} />
                    </motion.h1>
                    <motion.p className="bl-lead" initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE, delay: 0.08 }}>
                        {t("meta.description")}
                    </motion.p>

                    {/* search: filters the posts below by title / excerpt */}
                    <motion.form role="search" onSubmit={(e) => e.preventDefault()} initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE, delay: 0.12 }} className="bl-search">
                        <label htmlFor={searchId} className="cl-sr">
                            {t("search")}
                        </label>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6b736f" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ position: "absolute", left: 18, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>
                            <circle cx="11" cy="11" r="7" />
                            <path d="m20 20-3.5-3.5" />
                        </svg>
                        <input id={searchId} type="search" className="cl-in" placeholder={t("search")} value={query} onChange={(e) => setQuery(e.target.value)} autoComplete="off" style={{ paddingLeft: 48 }} />
                    </motion.form>
                    <motion.div initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.2 }}>
                        <CategoryChips
                            value={cat}
                            counts={counts}
                            idPrefix="bl"
                            onChange={(c) => {
                                setCat(c);
                                setShown(PAGE_SIZE);
                            }}
                        />
                    </motion.div>
                </div>
            </section>

            {/* ============ POSTS ============ */}
            <section style={{ padding: "0 24px 120px" }}>
                <div style={{ maxWidth: 1200, margin: "0 auto" }}>
                    <AnimatePresence mode="wait">{featured && <FeaturedCard key={featured.href} p={featured} />}</AnimatePresence>
                    <motion.div className="cl-blog" variants={gridVariants} initial={reduce ? false : "hidden"} whileInView="show" viewport={REVEAL_VIEWPORT} style={{ position: "relative" }}>
                        <AnimatePresence mode="popLayout">
                            {posts.map((p) => (
                                <PostCard key={p.href} p={p} />
                            ))}
                        </AnimatePresence>
                    </motion.div>
                </div>
                {hasMore && (
                    <div style={{ display: "flex", justifyContent: "center", marginTop: 48, padding: "0" }}>
                        <button type="button" className="cl-more" onClick={() => setShown((n) => n + PAGE_SIZE)} style={{ display: "flex", alignItems: "center", gap: 10, minHeight: 48, padding: "12px 26px", borderRadius: 999, border: "1px solid #dfe3e1", background: "#ffffff", color: "#111827", fontFamily: "inherit", fontSize: 16, fontWeight: 600, cursor: "pointer" }}>
                            {t("showMore")}
                            <span style={{ fontSize: 14, fontWeight: 500, color: "#6b736f" }}>{t("shownOf", { shown: posts.length + (featured ? 1 : 0), total: matches.length })}</span>
                        </button>
                    </div>
                )}
                <AnimatePresence>
                    {matches.length === 0 && (
                        <motion.p
                            key="empty"
                            role="status"
                            initial={reduce ? false : { opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3, ease: EASE }}
                            style={{ margin: "0 auto", maxWidth: 1200, textAlign: "center", fontSize: 17, lineHeight: 1.6, color: "#5f6663" }}
                        >
                            {t("empty", { query: query.trim() })}
                        </motion.p>
                    )}
                </AnimatePresence>
            </section>
        </div>
    );
}
