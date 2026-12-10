"use client";

import { motion, useReducedMotion } from "motion/react";
import { Reveal, Stagger, StaggerItem } from "@/components/landing/motion";
import { VideoSlot } from "@/components/site/VideoSlot";
import { CHAPTERS } from "./chapters";
import "./walkthrough.css";

const DEMO = "/contact-us?tab=demo";

const Arrow = ({ stroke, size, width }: { stroke: string; size: number; width: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
    </svg>
);

const Check = () => (
    <span style={{ flex: "none", marginTop: 2, width: 20, height: 20, borderRadius: 999, background: "#e3f1e7", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#245c3e" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m5 12 5 5L20 7" />
        </svg>
    </span>
);

export function WalkthroughDesktop() {
    const reduce = useReducedMotion();

    return (
        <div className="pg-walk" style={{ color: "#111114", background: "#ffffff" }}>
            {/* ============ PAGE HEADER ============ */}
            <section style={{ padding: "96px 24px 24px" }}>
                <div style={{ maxWidth: 920, margin: "0 auto", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
                    <Reveal>
                        <span style={{ display: "inline-block", padding: "6px 14px", borderRadius: 999, border: "1px solid rgba(49,122,81,0.35)", background: "#eef6f0", fontSize: 13, fontWeight: 600, color: "#245c3e" }}>{CHAPTERS.length} short videos</span>
                    </Reveal>
                    <Reveal delay={0.06}>
                        <h1 style={{ margin: 0, fontSize: 64, lineHeight: 1.04, fontWeight: 600, letterSpacing: "-0.045em", color: "#0c0c10" }}>Carat Logic Product Walkthrough</h1>
                    </Reveal>
                    <Reveal delay={0.12}>
                        <p style={{ margin: 0, fontSize: 19, lineHeight: 1.6, color: "#5f6663" }}>
                            A short tour of everything Carat Logic does for diamond, gemstone and jewellery businesses, one feature at a time. Read a little about each feature, then watch it in action.
                        </p>
                    </Reveal>
                    <Reveal delay={0.18} style={{ marginTop: 8 }}>
                        <motion.a
                            href={DEMO}
                            className="cl-btn"
                            whileHover={reduce ? undefined : "hover"}
                            whileTap={reduce ? undefined : { scale: 0.97 }}
                            style={{ display: "flex", alignItems: "center", gap: 14, padding: "8px 8px 8px 26px", borderRadius: 999, background: "linear-gradient(90deg, #245c3e 0%, #317a51 55%, #3f9463 100%)", color: "#ffffff", fontSize: 17, fontWeight: 600, boxShadow: "0 0 0 5px #ffffff, 0 0 0 6px #cfe8d0, 0 12px 28px rgba(44,111,75,0.3)" }}
                        >
                            <span style={{ color: "#ffffff" }}>Book a demo</span>
                            <motion.span variants={{ hover: { x: 3 } }} style={{ width: 40, height: 40, borderRadius: 999, background: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                <Arrow stroke="#245c3e" size={17} width={2.2} />
                            </motion.span>
                        </motion.a>
                    </Reveal>
                </div>

                <nav aria-label="Walkthrough chapters" style={{ maxWidth: 1200, margin: "64px auto 0" }}>
                    <Stagger stagger={0.05} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 12 }}>
                        {CHAPTERS.map((c, i) => (
                            <StaggerItem key={c.id}>
                                <a href={`#${c.id}`} className="cl-chap" style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", borderRadius: 14, border: "1px solid #e6e9e8", background: "#ffffff", textAlign: "left" }}>
                                    <span style={{ flex: "none", width: 30, height: 30, borderRadius: 999, background: "#eef6f0", color: "#245c3e", fontSize: 13, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</span>
                                    <span style={{ fontSize: 15, fontWeight: 500, color: "#1d2320" }}>{c.nav}</span>
                                </a>
                            </StaggerItem>
                        ))}
                    </Stagger>
                </nav>
            </section>

            {/* ============ CHAPTERS ============ */}
            {CHAPTERS.map((c) => (
                <section key={c.id} id={c.id} style={{ padding: "104px 24px 0", overflowX: "clip" }}>
                    <Reveal style={{ maxWidth: 900, margin: "0 auto", display: "flex", flexDirection: "column", alignItems: "center", gap: 18, textAlign: "center" }}>
                        <span style={{ fontSize: 13, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: "#245c3e" }}>{c.kicker}</span>
                        <h2 style={{ margin: 0, fontSize: 44, lineHeight: 1.1, fontWeight: 600, letterSpacing: "-0.035em", color: "#0c0c10" }}>{c.title}</h2>
                        <p style={{ margin: 0, fontSize: 18, lineHeight: 1.65, color: "#5f6663" }}>{c.text}</p>
                    </Reveal>
                    <Reveal delay={0.08} style={{ margin: "48px -24px 0" }}>
                        <VideoSlot video={c.video} label={c.videoLabel} />
                    </Reveal>
                    <div style={{ maxWidth: 1200, margin: "32px auto 0", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 32, flexWrap: "wrap", paddingBottom: 104, borderBottom: "1px solid #eceeed" }}>
                        <Stagger stagger={0.06} style={{ display: "flex", flexWrap: "wrap", gap: "14px 32px" }}>
                            {c.points.map((p) => (
                                <StaggerItem key={p} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 15, lineHeight: 1.5, color: "#3a403d" }}>
                                    <Check />
                                    {p}
                                </StaggerItem>
                            ))}
                        </Stagger>
                        <Reveal delay={0.12}>
                            <a href={c.link.href} className="cl-tl">
                                {c.link.label}{" "}
                                <span aria-hidden="true" className="cl-arr">
                                    →
                                </span>
                            </a>
                        </Reveal>
                    </div>
                </section>
            ))}

            {/* ============ CLOSING CTA ============ */}
            <section style={{ padding: "104px 24px 120px" }}>
                <Reveal style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 32, flexWrap: "wrap", padding: 48, borderRadius: 28, background: "#111827", boxSizing: "border-box" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 640 }}>
                        <h2 style={{ margin: 0, fontSize: 36, lineHeight: 1.12, fontWeight: 600, letterSpacing: "-0.03em", color: "#ffffff" }}>See Carat Logic with your own stock</h2>
                        <p style={{ margin: 0, fontSize: 17, lineHeight: 1.6, color: "rgba(255,255,255,0.78)" }}>Book a demo and we will walk you through the features that matter most to your business.</p>
                    </div>
                    <motion.a
                        href={DEMO}
                        className="cl-btn"
                        whileHover={reduce ? undefined : "hover"}
                        whileTap={reduce ? undefined : { scale: 0.97 }}
                        style={{ flex: "none", display: "flex", alignItems: "center", gap: 14, padding: "8px 8px 8px 26px", borderRadius: 999, background: "#ffffff", color: "#111827", fontSize: 17, fontWeight: 600 }}
                    >
                        <span style={{ color: "#111827" }}>Book a demo</span>
                        <motion.span variants={{ hover: { x: 3 } }} style={{ width: 40, height: 40, borderRadius: 999, background: "#317a51", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <Arrow stroke="#ffffff" size={17} width={2.2} />
                        </motion.span>
                    </motion.a>
                </Reveal>
            </section>
        </div>
    );
}
