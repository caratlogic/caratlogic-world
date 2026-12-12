"use client";

import { AnimatePresence, motion, useReducedMotion, type Variants } from "motion/react";
import { useId, useState } from "react";
import { useFormatter, useTranslations } from "next-intl";
import { MotionLink } from "@/i18n/MotionLink";
import { EASE, REVEAL_VIEWPORT } from "@/components/landing/motion";
import { Link } from "@/i18n/navigation";
import { BLOG_DATE_FORMAT, PAGE_SIZE, blogDate, filterPosts, type BlogPost } from "./posts";
import "./blogs-mobile.css";

const listVariants: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const cardVariants: Variants = {
    hidden: { opacity: 0, y: 0 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: EASE } },
    exit: { opacity: 0, scale: 0.96, transition: { duration: 0.2, ease: EASE } },
};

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
    const format = useFormatter();
    const tc = useTranslations("common");
    const [query, setQuery] = useState("");
    const [shown, setShown] = useState(PAGE_SIZE);
    const searching = query.trim() !== "";
    const matches = filterPosts(all, query);
    // a search covers every post; otherwise the list grows PAGE_SIZE at a time
    const posts = searching ? matches : matches.slice(0, shown);
    const hasMore = !searching && matches.length > shown;
    const searchId = `m-${useId()}`;

    return (
        <div className="pg-blogs-m" style={{ position: "relative", overflowX: "clip", boxSizing: "border-box", color: "#111114", background: "#ffffff" }}>
            {/* page header */}
            <section style={{ padding: "48px 20px 0", textAlign: "center" }}>
                <motion.h1
                    initial={reduce ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: EASE }}
                    style={{ margin: 0, fontSize: 40, lineHeight: 1.1, fontWeight: 600, letterSpacing: "-0.04em", color: "#0c0c10" }}
                >
                    {t("title")}
                </motion.h1>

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
                <div style={{ height: 110 }} />
            </section>

            {/* action bar: sits over the bottom of the hero on first load, then stays pinned to the bottom of the screen while scrolling */}
            <motion.div
                initial={reduce ? false : { y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: EASE, delay: 0.35 }}
                style={{ position: "sticky", top: "calc(100vh - 86px)", margin: "-86px 12px 18px", zIndex: 10, padding: 8, borderRadius: 999, background: "rgba(255,255,255,0.9)", backdropFilter: "blur(18px)", WebkitBackdropFilter: "blur(18px)", border: "1px solid #e3e6e5", boxShadow: "0 18px 40px rgba(16,24,20,0.16), 0 2px 6px rgba(16,24,20,0.06)", display: "flex", gap: 8, boxSizing: "border-box" }}
            >
                <Link href="/contact-us" className="cl-btn" style={{ flex: 1, minHeight: 52, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, padding: "5px 5px 5px 18px", borderRadius: 999, background: "#111827", color: "#ffffff", fontSize: 15, fontWeight: 600, boxShadow: "inset 0 1px 0 rgba(255,255,255,0.12)" }}>
                    <span style={{ color: "#ffffff", whiteSpace: "nowrap" }}>{tc("cta.getStarted")}</span>
                    <span style={{ flex: "none", width: 40, height: 40, borderRadius: 999, background: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Arrow stroke="#111827" />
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
                    {posts.map((p) => (
                        <MotionLink
                            key={p.href}
                            href={p.href}
                            className="cl-post"
                            layout={!reduce}
                            variants={cardVariants}
                            exit={reduce ? undefined : "exit"}
                            transition={{ layout: { duration: 0.45, ease: EASE } }}
                            style={{ display: "flex", flexDirection: "column", gap: 14 }}
                        >
                            <span style={{ display: "block", aspectRatio: "16 / 10", borderRadius: 18, overflow: "hidden", background: "#f4f5f5", border: "1px solid #eceeed" }}>
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={p.img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "left top", display: "block" }} />
                            </span>
                            <span style={{ display: "flex", flexDirection: "column", gap: 8, padding: "0 2px" }}>
                                <span style={{ fontSize: 13, color: "#6b736f" }}>
                                    {format.dateTime(blogDate(p.d), BLOG_DATE_FORMAT)} · {t("readTime", { minutes: p.r })}
                                </span>
                                <span style={{ fontSize: 19, lineHeight: 1.3, fontWeight: 600, letterSpacing: "-0.02em", color: "#0c0c10" }}>{p.t}</span>
                                <span style={{ fontSize: 15, lineHeight: 1.6, color: "#5f6663" }}>{p.e}</span>
                            </span>
                        </MotionLink>
                    ))}
                    {posts.length === 0 && (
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
                        <span style={{ fontSize: 14, fontWeight: 500, color: "#6b736f" }}>{t("shownOf", { shown: posts.length, total: matches.length })}</span>
                    </button>
                </div>
            )}
        </div>
    );
}
