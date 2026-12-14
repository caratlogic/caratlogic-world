"use client";

import { motion, useInView, useReducedMotion, type Variants } from "motion/react";
import { useRef, type CSSProperties } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { EASE, Reveal } from "./motion";
import { ScrubHeading, TiltCard, spotlightMove } from "./section2-fx";
import { PlatformPill } from "./Platform";
import { AddedList, type AddonCounts, Euro, PLAN_BASE, PlanBuilder, PriceBreakdown, usePlanBuilder } from "./PricingBuilder";
import "./pricing.css";

/*
 * Plans are dealt out like cards: they start gathered in the middle and spread to their places.
 * Above them, "Build your plan" turns the add-ons into options: each package's price shows the monthly total.
 * The closing cards rise in out of a slight blur.
 */
const DEAL_FROM = [
    { x: "62%", rotate: -7, y: 30 },
    { x: "0%", rotate: 0, y: 60 },
    { x: "-62%", rotate: 7, y: 30 },
];
const dealGroup: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };
const dealIn: Variants = {
    hidden: (i: number) => ({ opacity: 0, scale: 0.92, ...DEAL_FROM[i % 3] }),
    show: { opacity: 1, scale: 1, x: "0%", y: 0, rotate: 0, transition: { type: "spring", stiffness: 120, damping: 18, mass: 0.9, opacity: { duration: 0.4 } } },
};
const riseGroup: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } };
const riseIn: Variants = {
    hidden: { opacity: 0, y: 36, filter: "blur(6px)" },
    show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: EASE } },
};

type PlanInput = {
    name: string;
    base: number;
    users: number;
    desc: string;
    features: string[];
    featured?: boolean;
    tag?: string;
};

/* User counts (the client's current pricing; prices are PLAN_BASE); names, descriptions and features are home.pricing.plans (same order). */
const PLAN_DATA: { users: number; featured?: boolean }[] = [{ users: 1 }, { users: 3 }, { users: 5, featured: true }];

function usePlans(): PlanInput[] {
    const t = useTranslations("home.pricing");
    const plans = t.raw("plans") as Omit<PlanInput, "base" | "users" | "featured">[];
    return PLAN_DATA.map((p, i) => ({ ...plans[i], ...p, base: PLAN_BASE[i] }));
}

function cardStyle(featured: boolean): CSSProperties {
    return {
        position: "relative",
        display: "flex",
        flexDirection: "column",
        gap: 26,
        padding: "32px 30px",
        borderRadius: 26,
        background: "#ffffff",
        boxSizing: "border-box",
        ...(featured
            ? { border: "1px solid #cfe3d6", boxShadow: "0 0 0 6px #edf5f0, 0 30px 60px rgba(16,24,20,0.12)" }
            : { border: "1px solid #e6e9e8", boxShadow: "0 0 0 6px #f3f4f4, 0 16px 36px rgba(16,24,20,0.06)" }),
    };
}

function btnStyle(featured: boolean): CSSProperties {
    return {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 14,
        minHeight: 54,
        padding: "6px 6px 6px 24px",
        borderRadius: 999,
        fontSize: 17,
        fontWeight: 600,
        boxSizing: "border-box",
        ...(featured
            ? { background: "linear-gradient(90deg, #245c3e 0%, #317a51 55%, #3f9463 100%)", boxShadow: "0 0 0 4px #ffffff, 0 0 0 5px #cfe3d6, 0 12px 26px rgba(44,111,75,0.3)" }
            : { background: "#111827", boxShadow: "0 0 0 4px #ffffff, 0 0 0 5px #dfe3e1, 0 12px 24px rgba(17,24,39,0.18)" }),
    };
}

function ArrowRight({ stroke }: { stroke: string }) {
    return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14" />
            <path d="m13 6 6 6-6 6" />
        </svg>
    );
}

function PlanCard({ plan, index, seen, extra, extraUsers, counts }: { plan: PlanInput; index: number; seen: boolean; extra: number; extraUsers: number; counts: AddonCounts }) {
    const reduce = useReducedMotion();
    const featured = !!plan.featured;
    const t = useTranslations("home.pricing");
    const tc = useTranslations("common.cta");
    const usersLabel = t("users", { count: plan.users + extraUsers });

    return (
        <motion.div variants={dealIn} custom={index} style={{ display: "flex" }}>
        <TiltCard max={4} style={{ flex: 1, display: "flex" }}>
        <article className={featured ? "pc-card pc-featured" : "pc-card"} style={{ ...cardStyle(featured), flex: 1 }} onPointerMove={spotlightMove}>
            {featured && (
                <span style={{ position: "absolute", top: -16, right: 28, padding: "8px 16px", borderRadius: 999, background: "linear-gradient(90deg, #245c3e, #317a51 55%, #3f9463)", color: "#ffffff", fontSize: 13, fontWeight: 700, boxShadow: "0 8px 18px rgba(44,111,75,0.3)" }}>{plan.tag}</span>
            )}
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <h3 style={{ margin: 0, fontSize: 17, fontWeight: 500, color: "#4f5753" }}>{plan.name}</h3>
                <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
                    <span style={{ fontSize: 48, fontWeight: 600, letterSpacing: "-0.04em", color: "#0c0c10", lineHeight: 1.05, fontVariantNumeric: "tabular-nums" }}>
                        <Euro value={plan.base + extra} run={!!reduce || seen} />
                    </span>
                    <span style={{ fontSize: 16, color: "#5f6663" }}>{t("perMonth")}</span>
                </div>
                <PriceBreakdown base={plan.base} extra={extra} />
                <p style={{ margin: "2px 0 0", fontSize: 15, lineHeight: 1.5, color: "#5f6663", minHeight: 68 }}>{plan.desc}</p>
            </div>

            {/* active users (with any extra users from Build your plan) */}
            <span style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: 8, padding: "7px 12px", borderRadius: 10, background: "linear-gradient(90deg, #245c3e, #317a51 60%, #3f9463)", color: "#ffffff", fontSize: 14, fontWeight: 600 }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="9" cy="8" r="3.5" />
                    <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
                    <path d="M16 4.5a3.5 3.5 0 0 1 0 7" />
                    <path d="M21.5 20a6.5 6.5 0 0 0-4-6" />
                </svg>
                {usersLabel}
            </span>

            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
                {plan.features.map((f, fi) => {
                    // the users line follows Build your plan (extra users), shown in green while it differs
                    const live = fi === 1 && extraUsers > 0;
                    return (
                    <li key={f} className={live ? "pc-feat-live" : undefined} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 15, lineHeight: 1.45, color: "#2b302e" }}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#317a51" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: 1 }}>
                            <path d="m5 12 5 5L20 7" />
                        </svg>
                        <span>
                            {live ? usersLabel : f}
                            {live && <span className="pc-upfrom"> · {t("config.upFrom", { count: plan.users })}</span>}
                        </span>
                    </li>
                );
                })}
            </ul>

            {/* what Build your plan has added to this package */}
            <AddedList counts={counts} />

            <Link className="cl-btn" href="/contact-us?tab=demo" style={btnStyle(featured)}>
                <span style={{ color: "#ffffff" }}>{tc("bookDemoTitle")}</span>
                <span style={{ width: 42, height: 42, borderRadius: 999, background: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <ArrowRight stroke={featured ? "#245c3e" : "#111827"} />
                </span>
            </Link>
        </article>
        </TiltCard>
        </motion.div>
    );
}

export function Pricing() {
    const t = useTranslations("home.pricing");
    const tn = useTranslations("common.nav");
    const tc = useTranslations("common.cta");
    const PLANS = usePlans();
    const builder = usePlanBuilder();
    const reduce = useReducedMotion();
    const plansRef = useRef<HTMLDivElement>(null);
    const plansSeen = useInView(plansRef, { once: true, amount: 0.25 });
    return (
        <section className="lp-pricing" style={{ position: "relative", color: "#111114", padding: "64px 24px 72px", boxSizing: "border-box" }}>
            <div aria-hidden="true" className="pc-bg" />
            <div style={{ position: "relative", maxWidth: 1160, margin: "0 auto", display: "flex", flexDirection: "column", gap: 48 }}>
                {/* heading */}
                <div style={{ maxWidth: 820, margin: "0 auto", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
                    <Reveal>
                        <PlatformPill>{tn("pricing")}</PlatformPill>
                    </Reveal>
                    <ScrubHeading
                        text={t("title")}
                        accent={t("titleAccent")}
                        muted={t("titleMuted")}
                        style={{ margin: 0, fontSize: "clamp(36px, 4.8vw, 66px)", lineHeight: 1.04, fontWeight: 600, letterSpacing: "-0.045em", color: "#0c0c10" }}
                    />
                    <Reveal delay={0.1}>
                        <p style={{ margin: 0, maxWidth: 620, fontSize: "clamp(17px, 1.6vw, 20px)", lineHeight: 1.55, color: "#5f6663" }}>{t("lead")}</p>
                    </Reveal>
                </div>

                {/* add-ons as options: pick them and every package shows its monthly total */}
                <Reveal y={20}>
                    <PlanBuilder builder={builder} />
                </Reveal>

                {/* plans */}
                <motion.div ref={plansRef} className="cl-plans" variants={dealGroup} initial={reduce ? false : "hidden"} whileInView="show" viewport={{ once: true, amount: 0.2 }}>
                    {PLANS.map((p, i) => (
                        <PlanCard key={p.name} plan={p} index={i} seen={plansSeen} extra={builder.extra} extraUsers={builder.extraUsers} counts={builder.counts} />
                    ))}
                </motion.div>

                {/* bottom: unlimited + help */}
                <motion.div className="cl-bottom" variants={riseGroup} initial={reduce ? false : "hidden"} whileInView="show" viewport={{ once: true, amount: 0.3 }}>
                    <motion.div variants={riseIn} className="pc-addon" onPointerMove={spotlightMove} style={{ position: "relative", display: "flex", gap: 18, alignItems: "flex-start", padding: 32, borderRadius: 24, background: "#ffffff", border: "1px solid #e6e9e8", boxSizing: "border-box" }}>
                        <span style={{ flex: "none", width: 52, height: 52, borderRadius: 16, background: "#111827", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M6 9a3 3 0 1 0 0 6c3 0 9-6 12-6a3 3 0 1 1 0 6c-3 0-9-6-12-6z" />
                            </svg>
                        </span>
                        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                            <h3 style={{ margin: 0, fontSize: 22, lineHeight: 1.25, fontWeight: 600, letterSpacing: "-0.02em", color: "#0c0c10" }}>{t("unlimited.title")}</h3>
                            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "#5f6663" }}>{t("unlimited.text")}</p>
                        </div>
                    </motion.div>
                    <motion.div variants={riseIn} className="pc-help" style={{ position: "relative", overflow: "hidden", display: "flex", flexDirection: "column", gap: 18, justifyContent: "space-between", padding: 32, borderRadius: 24, background: "#111827", color: "#ffffff", boxSizing: "border-box" }}>
                        <span aria-hidden="true" className="pc-aurora" />
                        <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: 8 }}>
                            <h3 style={{ margin: 0, fontSize: 22, lineHeight: 1.25, fontWeight: 600, letterSpacing: "-0.02em", color: "#ffffff" }}>{t("help.title")}</h3>
                            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "rgba(255,255,255,0.78)" }}>
                                {t("help.text")}
                            </p>
                        </div>
                        <Link className="cl-btn" href="/contact-us?tab=demo" style={{ position: "relative", alignSelf: "flex-start", display: "flex", alignItems: "center", gap: 14, padding: "6px 6px 6px 22px", borderRadius: 999, background: "#ffffff", color: "#111827", fontSize: 16, fontWeight: 700 }}>
                            <span style={{ color: "#111827" }}>{tc("bookDemoTitle")}</span>
                            <span style={{ width: 38, height: 38, borderRadius: 999, background: "#317a51", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                <ArrowRight stroke="#ffffff" />
                            </span>
                        </Link>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
