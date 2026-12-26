"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState, type CSSProperties } from "react";
import { Reveal, Stagger } from "@/components/landing/motion";
import { AccentLast } from "@/components/landing/hero-fx";
import { useTranslations } from "next-intl";
import { MotionLink } from "@/i18n/MotionLink";
import { Showcase } from "@/components/site/Showcase";
import { VideoSlot } from "@/components/site/VideoSlot";
import { DocBlocks } from "./DocBlocks";
import { Arrow, DocFaqItem, DocNote, GREEN_CARD, GroupPill, useTocItems } from "./DocParts";
import type { FeatureDocContent } from "./types";
import "./feature-doc.css";

/*
 * Feature / integration doc page, desktop: a centred header (the "Features" / "Integrations" pill, the title with its
 * last word in the serif, the intro, "Book a demo"), the full-width walkthrough video, then a sticky "On this page"
 * list beside the sections, the "Example" card, the FAQs and the closing card.
 */

/** Fixed site header height + the design's 24px sticky offset. */
const STICKY_TOP = 112;

const secStyle = (first: boolean): CSSProperties =>
    first
        ? { display: "flex", flexDirection: "column", gap: 18, paddingTop: 0 }
        : { display: "flex", flexDirection: "column", gap: 18, paddingTop: 56, borderTop: "1px solid #eceeed", marginTop: 56 };

/** Highlights the section currently under the sticky offset. */
function useScrollSpy(idsKey: string) {
    const [active, setActive] = useState(idsKey.split("|")[0]);
    useEffect(() => {
        const ids = idsKey.split("|");
        let raf = 0;
        const update = () => {
            raf = 0;
            let cur = ids[0];
            for (const id of ids) {
                const el = document.getElementById(id);
                if (el && el.getBoundingClientRect().top - STICKY_TOP - 40 <= 0) cur = id;
            }
            setActive(cur);
        };
        const onScroll = () => {
            if (!raf) raf = requestAnimationFrame(update);
        };
        raf = requestAnimationFrame(update);
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
            if (raf) cancelAnimationFrame(raf);
        };
    }, [idsKey]);
    return [active, setActive] as const;
}

export function FeatureDocDesktop({ content }: { content: FeatureDocContent }) {
    const tc = useTranslations("common");
    const { key, title, intro, video, sections, example, faq, cta } = content;
    const reduce = useReducedMotion();
    const [open, setOpen] = useState(0);

    const toc = useTocItems(content);
    const [active, setActive] = useScrollSpy([...new Set(toc.map(([id]) => id))].join("|"));
    const activeIdx = toc.findIndex(([id]) => id === active);

    return (
        <div className="pg-fdoc" style={{ color: "#111114", background: "#ffffff" }}>
            {/* ============ PAGE HEADER ============ */}
            <section style={{ position: "relative", padding: "96px 24px 96px", overflowX: "clip" }}>
                <span aria-hidden="true" className="fd-glow" />
                <div style={{ position: "relative", maxWidth: 920, margin: "0 auto", textAlign: "center" }}>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
                        <Reveal first>
                            <GroupPill />
                        </Reveal>
                        <Reveal first as="div">
                            <h1 style={{ margin: 0, fontSize: 56, lineHeight: 1.06, fontWeight: 600, letterSpacing: "-0.04em", color: "#0c0c10", textWrap: "balance" }}>
                                <AccentLast text={title} />
                            </h1>
                        </Reveal>
                        <Reveal first delay={0.08}>
                            <p style={{ margin: 0, fontSize: 19, lineHeight: 1.6, color: "#5f6663" }}>{intro}</p>
                        </Reveal>
                        <Reveal first delay={0.16} style={{ alignSelf: "center", marginTop: 8 }}>
                            <MotionLink
                                href="/contact-us?tab=demo"
                                className="cl-btn"
                                data-magnetic="0.6"
                                whileHover={reduce ? undefined : "hover"}
                                style={{ display: "flex", alignItems: "center", gap: 14, padding: "8px 8px 8px 26px", borderRadius: 999, background: "linear-gradient(90deg, #245c3e 0%, #317a51 55%, #3f9463 100%)", color: "#ffffff", fontSize: 17, fontWeight: 600, boxShadow: "0 0 0 5px #ffffff, 0 0 0 6px #cfe8d0, 0 12px 28px rgba(44,111,75,0.3)" }}
                            >
                                <span style={{ color: "#ffffff" }}>{tc("cta.bookDemo")}</span>
                                <motion.span variants={{ hover: { x: 3 } }} style={{ width: 40, height: 40, borderRadius: 999, background: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                    <Arrow stroke="#245c3e" size={17} width={2.2} />
                                </motion.span>
                            </MotionLink>
                        </Reveal>
                    </div>
                </div>
                {video && (
                    <Reveal first delay={0.2} style={{ marginTop: 72 }}>
                        <Showcase>
                            <VideoSlot video={video} />
                        </Showcase>
                    </Reveal>
                )}
            </section>

            {/* ============ MAIN CONTENT ============ */}
            <div style={{ padding: "0 24px 104px" }}>
                <div className="cl-dbody" style={{ maxWidth: 1200, margin: "0 auto" }}>
                    <aside className="cl-tocwrap" style={{ position: "sticky", top: STICKY_TOP }}>
                        <Reveal first>
                            <span style={{ display: "block", padding: "0 16px 12px", fontSize: 13, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#6b736f" }}>{tc("doc.onThisPage")}</span>
                            <nav className="cl-toc" aria-label={tc("doc.onThisPage")} style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                                {toc.map(([id, label], i) => {
                                    const on = i === activeIdx;
                                    return (
                                        <a key={`${id}-${i}`} href={`#${id}`} className={on ? "on" : undefined} aria-current={on ? "location" : undefined} onClick={() => setActive(id)}>
                                            {on && <motion.span layoutId={`pg-fdoc-${key}-toc`} aria-hidden="true" className="cl-tocpill" transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 }} />}
                                            <span style={{ position: "relative" }}>{label}</span>
                                        </a>
                                    );
                                })}
                            </nav>
                        </Reveal>
                    </aside>
                    <div style={{ display: "flex", flexDirection: "column", maxWidth: 820 }}>
                        {sections.map((s, i) => (
                            <section key={s.id} id={s.id} className="cl-sec" style={secStyle(i === 0)}>
                                <Reveal first={i === 0} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                                    <h2>{s.title}</h2>
                                    {s.paragraphs.map((p) => (
                                        <p key={p}>{p}</p>
                                    ))}
                                    {s.blocks && <DocBlocks blocks={s.blocks} />}
                                    {s.callout && <DocNote text={s.callout} />}
                                    {s.example && <DocNote label={s.example.label} text={s.example.text} />}
                                    {s.video && (
                                        <Showcase>
                                            <VideoSlot video={s.video} />
                                        </Showcase>
                                    )}
                                </Reveal>
                            </section>
                        ))}
                        {example && (
                            <section id="example" style={{ marginTop: 56 }}>
                                <Reveal className="cl-sec fd-card" style={{ display: "flex", flexDirection: "column", gap: 16, padding: 32, borderRadius: 22, background: GREEN_CARD, color: "#ffffff" }}>
                                    <span style={{ alignSelf: "flex-start", padding: "5px 12px", borderRadius: 999, background: "rgba(255,255,255,0.14)", color: "#bdf0cc", fontSize: 12, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" }}>{tc("doc.example")}</span>
                                    <h2 style={{ color: "#ffffff", fontSize: 28 }}>{example.title}</h2>
                                    {(Array.isArray(example.text) ? example.text : [example.text]).map((p) => (
                                        <p key={p.slice(0, 40)} style={{ color: "rgba(255,255,255,0.86)" }}>
                                            {p}
                                        </p>
                                    ))}
                                </Reveal>
                            </section>
                        )}
                        <section id="faqs" className="cl-sec" style={{ marginTop: 56, paddingTop: 56, borderTop: "1px solid #eceeed", display: "flex", flexDirection: "column", gap: 22 }}>
                            <Reveal>
                                <h2>
                                    <AccentLast text={tc("doc.faqTitle")} />
                                </h2>
                            </Reveal>
                            <Stagger style={{ display: "flex", flexDirection: "column", gap: 12 }} stagger={0.06}>
                                {faq.map(([q, a], i) => (
                                    <DocFaqItem key={q} q={q} a={a} id={`pg-fdoc-${key}-faq-${i}`} open={i === open} onToggle={() => setOpen(i === open ? -1 : i)} />
                                ))}
                            </Stagger>
                        </section>
                        {cta && (
                            <Reveal as="section" className="cl-sec fd-card" style={{ marginTop: 56, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 28, padding: 32, borderRadius: 22, background: GREEN_CARD }}>
                                <h2 style={{ color: "#ffffff", fontSize: 26, maxWidth: 460 }}>{cta.title}</h2>
                                <MotionLink
                                    href="/contact-us?tab=demo"
                                    className="cl-btn"
                                    whileHover={reduce ? undefined : "hover"}
                                    style={{ flex: "none", display: "flex", alignItems: "center", gap: 14, padding: "7px 7px 7px 24px", borderRadius: 999, background: "#ffffff", color: "#0c0c10", fontSize: 16, fontWeight: 600 }}
                                >
                                    <span style={{ color: "#0c0c10" }}>{tc("cta.bookDemo")}</span>
                                    <motion.span variants={{ hover: { x: 3 } }} style={{ width: 38, height: 38, borderRadius: 999, background: "#245c3e", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                        <Arrow stroke="#ffffff" />
                                    </motion.span>
                                </MotionLink>
                            </Reveal>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
