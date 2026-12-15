"use client";

import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { MotionLink } from "@/i18n/MotionLink";
import { EASE } from "./motion";
import { AccentLast, CountUp, RevealWords } from "./hero-fx";
import { HeroField } from "./HeroField";
import { HeroToasts } from "./HeroToasts";
import "./hero.css";
import "./hero-mobile.css";

const PHONE_SHOT = "/design/dd0c33c162c5ffcd836fd0c11b18e95c.png";

function Arrow({ stroke }: { stroke: string }) {
    return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14" />
            <path d="m13 6 6 6-6 6" />
        </svg>
    );
}

/** The two pill CTAs used by the sticky action bar and the mobile menu footer. */
export function MobileCtas({ elevated = true }: { elevated?: boolean }) {
    const base = { flex: 1, minHeight: 52, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, padding: "5px 5px 5px 18px", borderRadius: 999, color: "#ffffff", fontSize: 15, fontWeight: 600 } as const;
    const knob = { flex: "none", width: 40, height: 40, borderRadius: 999, background: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center" } as const;
    const t = useTranslations("common.cta");
    return (
        <>
            {/* getting started is the quiet white pill; booking a demo, the main action, is wider and filled */}
            <Link href="/contact-us" style={{ ...base, background: "#ffffff", color: "#245c3e", border: "1px solid #cfe2d6", ...(elevated ? { boxShadow: "0 6px 14px rgba(16,24,20,0.06)" } : {}) }}>
                <span style={{ color: "#245c3e", whiteSpace: "nowrap" }}>{t("getStarted")}</span>
                <span style={{ ...knob, background: "#eef6f0" }}>
                    <Arrow stroke="#245c3e" />
                </span>
            </Link>
            <Link href="/contact-us?tab=demo" style={{ ...base, flex: 1.35, background: "linear-gradient(90deg, #245c3e 0%, #317a51 55%, #3f9463 100%)", ...(elevated ? { boxShadow: "inset 0 1px 0 rgba(255,255,255,0.18), 0 8px 18px rgba(44,111,75,0.3)" } : {}) }}>
                <span style={{ color: "#ffffff", whiteSpace: "nowrap" }}>{t("bookDemo")}</span>
                <span style={knob}>
                    <Arrow stroke="#245c3e" />
                </span>
            </Link>
        </>
    );
}

/** Sticky bottom action bar from the mobile hero design; stays pinned while scrolling on phones. */
export function MobileActionBar() {
    const reduce = useReducedMotion();
    return (
        <motion.div
            className="lp-actionbar"
            initial={reduce ? false : { y: 90, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.5 }}
            style={{ position: "fixed", left: 12, right: 12, bottom: 18, zIndex: 40, padding: 8, borderRadius: 999, background: "rgba(255,255,255,0.9)", backdropFilter: "blur(18px)", WebkitBackdropFilter: "blur(18px)", border: "1px solid #e3e6e5", boxShadow: "0 18px 40px rgba(16,24,20,0.16), 0 2px 6px rgba(16,24,20,0.06)", display: "flex", gap: 8, boxSizing: "border-box" }}
        >
            <MobileCtas />
        </motion.div>
    );
}

export function HeroMobile() {
    const reduce = useReducedMotion();
    const t = useTranslations("home.hero");
    const copyRef = useRef<HTMLDivElement>(null);
    const phoneRef = useRef<HTMLDivElement>(null);
    const rise = (i: number) =>
        reduce ? {} : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, ease: EASE, delay: 0.1 + i * 0.1 } };
    const fade = (i: number) =>
        reduce ? {} : { initial: { opacity: 0, filter: "blur(6px)" }, animate: { opacity: 1, filter: "blur(0px)" }, transition: { duration: 0.8, ease: EASE, delay: 0.7 + i * 0.15 } };

    return (
        <div className="lp-hero-m">
            <section style={{ position: "relative", margin: "0 8px", padding: "44px 16px 0", boxSizing: "border-box" }}>
                <div aria-hidden="true" style={{ position: "absolute", top: 0, left: 0, right: 0, height: 760, borderRadius: "24px 24px 0 0", background: "#ffffff" }} />
                <div aria-hidden="true" className="hx-aura hx-aura-a hx-aura-m" />
                <HeroField clearRef={copyRef} stopRef={phoneRef} labels={[]} compact />

                <div ref={copyRef} style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 18 }}>
                    <MotionLink {...rise(0)} href="/inventory" className="hx-badge" style={{ gap: 6, maxWidth: "100%", padding: "4px 10px 4px 4px", fontSize: 11.5, lineHeight: 1.25, textAlign: "left", boxSizing: "border-box" }}>
                        <span className="hx-badge-gem" aria-hidden="true" style={{ width: 22, height: 22 }}>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src="/design/logo-mark-96.png" alt="" style={{ width: 12 }} />
                        </span>
                        {t("pill")}
                        <svg className="hx-badge-chev" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#111114" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="m9 6 6 6-6 6" />
                        </svg>
                    </MotionLink>
                    <h1 style={{ margin: "4px 0 0", fontSize: 40, lineHeight: 1.04, fontWeight: 600, letterSpacing: "-0.034em", color: "#0c0c10", textWrap: "balance" }}>
                        <RevealWords text={t("title")} style={{ display: "inline" }} />{" "}
                        <motion.span
                            {...(reduce ? {} : { initial: { opacity: 0, y: 14, filter: "blur(8px)" }, animate: { opacity: 1, y: 0, filter: "blur(0px)" }, transition: { duration: 0.9, ease: EASE, delay: 0.55 } })}
                            style={{ display: "inline-block", color: "#7a817e", paddingBottom: "0.08em" }}
                        >
                            <AccentLast text={t("titleMuted")} />
                        </motion.span>
                    </h1>
                    <motion.p {...rise(3)} style={{ margin: 0, fontSize: 17, lineHeight: 1.5, color: "#6b6b75" }}>
                        {t.rich("lead", { dark: (c) => <span style={{ color: "#111114" }}>{c}</span> })}
                    </motion.p>
                </div>

                {/* phone mockup with mobile dashboard */}
                <div ref={phoneRef} style={{ position: "relative", margin: "48px auto 0", width: 272 }}>
                    <motion.div
                        {...(reduce ? {} : { initial: { opacity: 0, y: 60 }, animate: { opacity: 1, y: 0 }, transition: { duration: 1, ease: EASE, delay: 0.4 } })}
                        style={{ height: 520, padding: "10px 10px 0", borderRadius: "46px 46px 0 0", background: "linear-gradient(160deg, #2a2e2c 0%, #0c0f0e 100%)", boxShadow: "inset 0 0 0 2px #3a3f3c, 0 30px 60px rgba(16,24,20,0.22)", boxSizing: "border-box" }}
                    >
                        <div style={{ position: "relative", height: "100%", borderRadius: "36px 36px 0 0", overflow: "hidden", background: "#ffffff" }}>
                            <div style={{ position: "relative", height: 38, display: "flex", alignItems: "center", justifyContent: "center", background: "#ffffff" }}>
                                <span aria-hidden="true" style={{ width: 84, height: 22, borderRadius: 999, background: "#0c0f0e" }} />
                            </div>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={PHONE_SHOT} alt={t("phoneAlt")} style={{ display: "block", width: "calc(100% + 4px)", marginLeft: -2, height: "auto" }} />
                            {/* live activity, arriving like the phone's own notifications */}
                            <motion.div
                                {...(reduce ? {} : { initial: { opacity: 0, y: -16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, ease: EASE, delay: 1.0 } })}
                                style={{ position: "absolute", left: 10, right: 10, top: 46, display: "flex", justifyContent: "center" }}
                            >
                                <HeroToasts width={232} compact />
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* floating chips */}
                    <motion.div {...fade(0)} className="cl-bob" aria-hidden="true" style={{ position: "absolute", left: -48, top: 150, width: 150, padding: "10px 12px", borderRadius: 16, background: "rgba(255,255,255,0.94)", border: "1px solid #e6e9e8", boxShadow: "0 18px 36px rgba(16,24,20,0.16)", display: "flex", flexDirection: "column", gap: 6, transform: "rotate(-4deg)", boxSizing: "border-box" }}>
                        <span style={{ fontSize: 11, fontWeight: 500, color: "#5b6360" }}>{t("chips.totalCost")}</span>
                        <span style={{ fontSize: 20, fontWeight: 700, letterSpacing: "-0.02em", color: "#0c0c10", lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>
                            <CountUp to={2.1} prefix="$" suffix="M" decimals={1} delay={1} />
                        </span>
                        <span style={{ display: "flex", alignItems: "flex-end", gap: 3, height: 22 }}>
                            {[
                                ["40%", "#d3eadb"],
                                ["55%", "#a7d7b2"],
                                ["48%", "#7fc391"],
                                ["75%", "#5fae7a"],
                                ["100%", "#317a51"],
                            ].map(([h, c]) => (
                                <span key={c} style={{ flex: 1, height: h, borderRadius: 3, background: c }} />
                            ))}
                        </span>
                    </motion.div>
                    <motion.div {...fade(1)} className="cl-bob2" aria-hidden="true" style={{ position: "absolute", right: -44, top: 310, width: 156, padding: "10px 12px", borderRadius: 16, background: "rgba(255,255,255,0.94)", border: "1px solid #e6e9e8", boxShadow: "0 18px 36px rgba(16,24,20,0.16)", display: "flex", alignItems: "center", gap: 10, transform: "rotate(4deg)", boxSizing: "border-box" }}>
                        <span style={{ flex: "none", width: 30, height: 30, borderRadius: 9, background: "#317a51", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="m22 2-7 20-4-9-9-4z" />
                                <path d="M22 2 11 13" />
                            </svg>
                        </span>
                        <span style={{ display: "flex", flexDirection: "column", gap: 1 }}>
                            <span style={{ fontSize: 11, color: "#5b6360" }}>{t("chips.outOnMemo")}</span>
                            <span style={{ fontSize: 16, fontWeight: 700, color: "#0c0c10", fontVariantNumeric: "tabular-nums" }}>
                                <CountUp to={1.2} prefix="$" suffix="M" decimals={1} delay={1.15} />
                            </span>
                        </span>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
