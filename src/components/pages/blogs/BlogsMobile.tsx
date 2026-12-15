"use client";

import { AnimatePresence, motion, useReducedMotion, type Variants } from "motion/react";
import { useId, useState } from "react";
import { useTranslations } from "next-intl";
import { EASE, REVEAL_VIEWPORT } from "@/components/landing/motion";
import { AccentLast } from "@/components/landing/hero-fx";
import { PlatformPill } from "@/components/landing/Platform";
import { Link } from "@/i18n/navigation";
import { BLOG_CATEGORIES, PAGE_SIZE, filterPosts, type BlogPost } from "./posts";
import { CategoryChips, FeaturedCard, PostCard, type CategoryFilter } from "./BlogParts";
import "./blogs-mobile.css";

const listVariants: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };

function Arrow({ stroke }: { stroke: string }) {
    return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14" />
            <path d="m13 6 6 6-6 6" />
        </svg>
    );
}

export function BlogsMobile({ posts: all }: { posts: BlogPost[] }) {
    const reduce = useReducedMotion();
    const t = useTranslations("blogs");
    const tc = useTranslations("common");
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
    const searchId = `m-${useId()}`;

    return (
        <div className="pg-blogs-m" style={{ position: "relative", overflowX: "clip", boxSizing: "border-box", color: "#111114", background: "#ffffff" }}>
            {/* page header */}
            <section style={{ position: "relative", padding: "44px 20px 0", textAlign: "center" }}>
                <span aria-hidden="true" className="blm-glow" />
                <motion.div initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }} style={{ position: "relative" }}>
                    <PlatformPill>{tc("nav.resources")}</PlatformPill>
                </motion.div>
                <motion.h1
                    initial={reduce ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: EASE }}
                    style={{ position: "relative", margin: "16px 0 0", fontSize: 48, lineHeight: 1.05, fontWeight: 600, letterSpacing: "-0.04em", color: "#0c0c10" }}
                >
                    <AccentLast text={t("title")} />
                </motion.h1>
                <p style={{ position: "relative", margin: "14px 0 0", fontSize: 16, lineHeight: 1.6, color: "#5f6663" }}>{t("meta.description")}</p>

                {/* search (not in the artboard): filters the posts below by title / excerpt */}
                <motion.form
                    role="search"
                    onSubmit={(e) => e.preventDefault()}
                    initial={reduce ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
                    style={{ position: "relative", marginTop: 24, textAlign: "left" }}
                >
                    <label htmlFor={searchId} className="cl-sr">
                        {t("search")}
                    </label>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6b736f" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>
                        <circle cx="11" cy="11" r="7" />
                        <path d="m20 20-3.5-3.5" />
                    </svg>
                    <input id={searchId} type="search" className="cl-in" placeholder={t("search")} value={query} onChange={(e) => setQuery(e.target.value)} autoComplete="off" style={{ paddingLeft: 46 }} />
                </motion.form>
                {/* categories: one row that scrolls sideways */}
                <div className="blm-chips" data-lenis-prevent="">
                    <CategoryChips
                        value={cat}
                        counts={counts}
                        idPrefix="blm"
                        onChange={(c) => {
                            setCat(c);
                            setShown(PAGE_SIZE);
                        }}
                    />
                </div>
                <div style={{ height: 110 }} />
            </section>

            {/* action bar: sits over the bottom of the hero on first load, then stays pinned to the bottom of the screen while scrolling */}
            <motion.div
                initial={reduce ? false : { y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: EASE, delay: 0.35 }}
                style={{ position: "sticky", top: "calc(100vh - 86px)", margin: "-86px 12px 18px", zIndex: 10, padding: 8, borderRadius: 999, background: "rgba(255,255,255,0.9)", backdropFilter: "blur(18px)", WebkitBackdropFilter: "blur(18px)", border: "1px solid #e3e6e5", boxShadow: "0 18px 40px rgba(16,24,20,0.16), 0 2px 6px rgba(16,24,20,0.06)", display: "flex", gap: 8, boxSizing: "border-box" }}
            >
                <Link href="/contact-us" className="cl-btn" style={{ flex: 1, minHeight: 52, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, padding: "5px 5px 5px 18px", borderRadius: 999, background: "#1e4d33", color: "#ffffff", fontSize: 15, fontWeight: 600, boxShadow: "inset 0 1px 0 rgba(255,255,255,0.14), 0 8px 18px rgba(30,77,51,0.22)" }}>
                    <span style={{ color: "#ffffff", whiteSpace: "nowrap" }}>{tc("cta.getStarted")}</span>
                    <span style={{ flex: "none", width: 40, height: 40, borderRadius: 999, background: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Arrow stroke="#1e4d33" />
                    </span>
                </Link>
                <Link href="/contact-us?tab=demo" className="cl-btn" style={{ flex: 1, minHeight: 52, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, padding: "5px 5px 5px 18px", borderRadius: 999, background: "linear-gradient(90deg, #245c3e 0%, #317a51 55%, #3f9463 100%)", color: "#ffffff", fontSize: 15, fontWeight: 600, boxShadow: "inset 0 1px 0 rgba(255,255,255,0.18), 0 8px 18px rgba(44,111,75,0.3)" }}>
                    <span style={{ color: "#ffffff", whiteSpace: "nowrap" }}>{tc("cta.bookDemo")}</span>
                    <span style={{ flex: "none", width: 40, height: 40, borderRadius: 999, background: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Arrow stroke="#245c3e" />
                    </span>
                </Link>
            </motion.div>

            {/* posts */}
            <motion.section
                variants={listVariants}
                initial={reduce ? false : "hidden"}
                whileInView="show"
                viewport={REVEAL_VIEWPORT}
                style={{ position: "relative", padding: hasMore ? "8px 16px 32px" : "8px 16px 64px", display: "flex", flexDirection: "column", gap: 36 }}
            >
                <AnimatePresence mode="popLayout">
                    {featured && <FeaturedCard key={featured.href} p={featured} compact />}
                    {posts.map((p) => (
                        <PostCard key={p.href} p={p} compact />
                    ))}
                    {matches.length === 0 && (
                        <motion.p
                            key="empty"
                            role="status"
                            initial={reduce ? false : { opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3, ease: EASE }}
                            style={{ margin: 0, padding: "24px 4px", textAlign: "center", fontSize: 15, lineHeight: 1.6, color: "#5f6663" }}
                        >
                            {t("empty", { query: query.trim() })}
                        </motion.p>
                    )}
                </AnimatePresence>
            </motion.section>
            {hasMore && (
                <div style={{ display: "flex", justifyContent: "center", marginTop: 0, padding: "0 16px 64px" }}>
                    <button type="button" className="cl-more" onClick={() => setShown((n) => n + PAGE_SIZE)} style={{ display: "flex", alignItems: "center", gap: 10, minHeight: 48, padding: "12px 26px", borderRadius: 999, border: "1px solid #dfe3e1", background: "#ffffff", color: "#111827", fontFamily: "inherit", fontSize: 16, fontWeight: 600, cursor: "pointer" }}>
                        {t("showMore")}
                        <span style={{ fontSize: 14, fontWeight: 500, color: "#6b736f" }}>{t("shownOf", { shown: posts.length + (featured ? 1 : 0), total: matches.length })}</span>
                    </button>
                </div>
            )}
        </div>
    );
}
