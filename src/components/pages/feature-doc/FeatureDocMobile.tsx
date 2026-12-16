"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState, type CSSProperties } from "react";
import { EASE, Reveal, Stagger } from "@/components/landing/motion";
import { AccentLast } from "@/components/landing/hero-fx";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Showcase } from "@/components/site/Showcase";
import { VideoSlot } from "@/components/site/VideoSlot";
import { DocBlocks } from "./DocBlocks";
import { Arrow, DocFaqItem, DocNote, GREEN_CARD, GroupPill } from "./DocParts";
import type { FeatureDocContent } from "./types";
import "./feature-doc-mobile.css";

const secStyle = (first: boolean): CSSProperties =>
    first
        ? { display: "flex", flexDirection: "column", gap: 16, padding: "40px 0 0" }
        : { display: "flex", flexDirection: "column", gap: 16, padding: "40px 0 0", marginTop: 40, borderTop: "1px solid #eceeed" };

const barBtn: CSSProperties = { flex: 1, minHeight: 52, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, padding: "5px 5px 5px 18px", borderRadius: 999, color: "#ffffff", fontSize: 15, fontWeight: 600 };
const barIcon: CSSProperties = { flex: "none", width: 40, height: 40, borderRadius: 999, background: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center" };

export function FeatureDocMobile({ content }: { content: FeatureDocContent }) {
    const tc = useTranslations("common");
    const { key, title, intro, video, sections, example, faq, cta } = content;
    const reduce = useReducedMotion();
    const [open, setOpen] = useState(0);

    return (
        <div className="pg-fdoc-m" style={{ position: "relative", overflowX: "clip", boxSizing: "border-box", color: "#111114", background: "#ffffff" }}>
            {/* page header */}
            <section style={{ padding: "48px 20px 0", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
                <Reveal>
                    <GroupPill />
                </Reveal>
                <Reveal as="div">
                    <h1 style={{ margin: "16px 0 0", fontSize: 34, lineHeight: 1.1, fontWeight: 600, letterSpacing: "-0.04em", color: "#0c0c10", textWrap: "balance" }}>
                        <AccentLast text={title} />
                    </h1>
                </Reveal>
                <Reveal delay={0.08}>
                    <p style={{ margin: "16px 0 0", fontSize: 16, lineHeight: 1.6, color: "#5f6663" }}>{intro}</p>
                </Reveal>
                <div style={{ height: 120 }} />
            </section>

            {/* action bar: sits over the bottom of the hero on first load, then stays pinned to the bottom of the screen while scrolling */}
            <motion.div
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE, delay: 0.2 }}
                style={{ position: "sticky", top: "calc(100vh - 86px)", margin: "-86px 12px 18px", zIndex: 10, padding: 8, borderRadius: 999, background: "rgba(255,255,255,0.9)", backdropFilter: "blur(18px)", WebkitBackdropFilter: "blur(18px)", border: "1px solid #e3e6e5", boxShadow: "0 18px 40px rgba(16,24,20,0.16), 0 2px 6px rgba(16,24,20,0.06)", display: "flex", gap: 8, boxSizing: "border-box" }}
            >
                <Link href="/contact-us" className="cl-bar" style={{ ...barBtn, background: "#1e4d33", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.14), 0 8px 18px rgba(30,77,51,0.22)" }}>
                    <span style={{ color: "#ffffff", whiteSpace: "nowrap" }}>{tc("cta.getStarted")}</span>
                    <span style={barIcon}>
                        <Arrow stroke="#1e4d33" />
                    </span>
                </Link>
                <Link href="/contact-us?tab=demo" className="cl-bar" style={{ ...barBtn, background: "linear-gradient(90deg, #245c3e 0%, #317a51 55%, #3f9463 100%)", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.18), 0 8px 18px rgba(44,111,75,0.3)" }}>
                    <span style={{ color: "#ffffff", whiteSpace: "nowrap" }}>{tc("cta.bookDemo")}</span>
                    <span style={barIcon}>
                        <Arrow stroke="#245c3e" />
                    </span>
                </Link>
            </motion.div>

            {video && (
                <Reveal style={{ margin: "22px 16px 0" }}>
                    <Showcase compact>
                        <VideoSlot video={video} />
                    </Showcase>
                </Reveal>
            )}

            {/* content */}
            <div style={{ padding: "8px 20px 64px" }}>
                {sections.map((s, i) => (
                    <section key={s.id} id={`m-${s.id}`} className="cl-m" style={secStyle(i === 0)}>
                        <Reveal style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                            <h2>{s.title}</h2>
                            {s.paragraphs.map((p) => (
                                <p key={p}>{p}</p>
                            ))}
                            {s.blocks && <DocBlocks blocks={s.blocks} />}
                            {s.callout && <DocNote text={s.callout} compact />}
                            {s.example && <DocNote label={s.example.label} text={s.example.text} compact />}
                            {s.video && (
                                <Showcase compact>
                                    <VideoSlot video={s.video} />
                                </Showcase>
                            )}
                        </Reveal>
                    </section>
                ))}
                {example && (
                    <section id="m-example" style={{ marginTop: 40 }}>
                        <Reveal className="cl-m" style={{ display: "flex", flexDirection: "column", gap: 14, padding: "24px 20px", borderRadius: 20, background: GREEN_CARD }}>
                            <span style={{ alignSelf: "flex-start", padding: "4px 10px", borderRadius: 999, background: "rgba(255,255,255,0.14)", color: "#bdf0cc", fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" }}>{tc("doc.example")}</span>
                            <h2 style={{ color: "#ffffff", fontSize: 23 }}>{example.title}</h2>
                            {(Array.isArray(example.text) ? example.text : [example.text]).map((p) => (
                                <p key={p.slice(0, 40)} style={{ color: "rgba(255,255,255,0.86)", fontSize: 15 }}>
                                    {p}
                                </p>
                            ))}
                        </Reveal>
                    </section>
                )}
                <section id="m-faqs" className="cl-m" style={{ marginTop: 40, paddingTop: 40, borderTop: "1px solid #eceeed", display: "flex", flexDirection: "column", gap: 18 }}>
                    <Reveal>
                        <h2>
                            <AccentLast text={tc("doc.faqTitle")} />
                        </h2>
                    </Reveal>
                    <Stagger style={{ display: "flex", flexDirection: "column", gap: 10 }} stagger={0.06}>
                        {faq.map(([q, a], i) => (
                            <DocFaqItem key={q} q={q} a={a} id={`m-pg-fdoc-${key}-faq-${i}`} open={i === open} onToggle={() => setOpen(i === open ? -1 : i)} compact />
                        ))}
                    </Stagger>
                </section>
                {cta && (
                    <Reveal as="section" className="cl-m" style={{ marginTop: 40, padding: "24px 20px", borderRadius: 20, background: GREEN_CARD }}>
                        <h2 style={{ color: "#ffffff", fontSize: 23 }}>{cta.title}</h2>
                    </Reveal>
                )}
            </div>
        </div>
    );
}
