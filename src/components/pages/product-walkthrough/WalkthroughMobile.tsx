"use client";

import { motion, useReducedMotion } from "motion/react";
import { EASE, Reveal, Stagger, StaggerItem } from "@/components/landing/motion";
import { MobileCtas } from "@/components/landing/HeroMobile";
import { VideoSlot } from "@/components/site/VideoSlot";
import { CHAPTERS } from "./chapters";
import "./walkthrough.css";

const Check = () => (
    <span style={{ flex: "none", marginTop: 1, width: 18, height: 18, borderRadius: 999, background: "#e3f1e7", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#245c3e" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m5 12 5 5L20 7" />
        </svg>
    </span>
);

export function WalkthroughMobile() {
    const reduce = useReducedMotion();

    return (
        <div className="pg-walk-m" style={{ position: "relative", overflowX: "clip", color: "#111114", background: "#ffffff" }}>
            {/* page header */}
            <section style={{ padding: "48px 20px 0", textAlign: "center" }}>
                <Reveal>
                    <h1 style={{ margin: 0, fontSize: 34, lineHeight: 1.1, fontWeight: 600, letterSpacing: "-0.04em", color: "#0c0c10" }}>Carat Logic Product Walkthrough</h1>
                </Reveal>
                <Reveal delay={0.08}>
                    <p style={{ margin: "16px 0 0", fontSize: 16, lineHeight: 1.6, color: "#5f6663" }}>
                        A short tour of everything Carat Logic does for diamond, gemstone and jewellery businesses, one feature at a time. Read a little about each feature, then watch it in action.
                    </p>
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
                <MobileCtas />
            </motion.div>

            {/* chapter list */}
            <nav aria-label="Walkthrough chapters" style={{ margin: "8px 20px 0" }}>
                <Stagger stagger={0.04} style={{ display: "flex", flexDirection: "column" }}>
                    {CHAPTERS.map((c, i) => (
                        <StaggerItem key={c.id}>
                            <a href={`#m-${c.id}`} style={{ display: "flex", alignItems: "center", gap: 12, minHeight: 44, padding: "8px 4px", borderTop: "1px solid #eceeed", fontSize: 15, color: "#1d2320" }}>
                                <span style={{ flex: "none", width: 26, height: 26, borderRadius: 999, background: "#eef6f0", color: "#245c3e", fontSize: 12, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</span>
                                {c.nav}
                            </a>
                        </StaggerItem>
                    ))}
                </Stagger>
            </nav>

            {/* chapters */}
            {CHAPTERS.map((c) => (
                <section key={c.id} id={`m-${c.id}`} style={{ padding: "56px 20px 0", borderTop: "1px solid #eceeed", marginTop: 56 }}>
                    <Reveal style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                        <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#245c3e" }}>{c.kicker}</span>
                        <h2 style={{ margin: 0, fontSize: 28, lineHeight: 1.15, fontWeight: 600, letterSpacing: "-0.03em", color: "#0c0c10" }}>{c.title}</h2>
                        <p style={{ margin: 0, fontSize: 16, lineHeight: 1.65, color: "#5f6663" }}>{c.text}</p>
                        <div style={{ margin: "8px -20px" }}>
                            <VideoSlot video={c.video} label={c.videoLabel} />
                        </div>
                        <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                            {c.points.map((p) => (
                                <li key={p} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 14, lineHeight: 1.5, color: "#3a403d" }}>
                                    <Check />
                                    {p}
                                </li>
                            ))}
                        </ul>
                        <a href={c.link.href} className="cl-tl" style={{ alignSelf: "flex-start", marginTop: 4 }}>
                            {c.link.label} <span aria-hidden="true">→</span>
                        </a>
                    </Reveal>
                </section>
            ))}

            {/* closing CTA */}
            <section style={{ padding: "56px 20px 64px" }}>
                <Reveal style={{ display: "flex", flexDirection: "column", gap: 14, padding: "26px 20px", borderRadius: 22, background: "#111827" }}>
                    <h2 style={{ margin: 0, fontSize: 26, lineHeight: 1.15, fontWeight: 600, letterSpacing: "-0.03em", color: "#ffffff" }}>See Carat Logic with your own stock</h2>
                    <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "rgba(255,255,255,0.78)" }}>Book a demo and we will walk you through the features that matter most to your business.</p>
                </Reveal>
            </section>
        </div>
    );
}
