"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState, type CSSProperties } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { EASE, Reveal, Stagger, itemVariants } from "./motion";
import { ScrubHeading } from "./section2-fx";
import { PlatformPill } from "./Platform";
import { AddedList, type AddonCounts, Euro, euro, PLAN_BASE, PlanBuilder, PriceBreakdown, usePlanBuilder } from "./PricingBuilder";
import "./pricing-mobile.css";

type PlanInput = {
    name: string;
    short: string;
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
        gap: 22,
        padding: "28px 22px 22px",
        borderRadius: 24,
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
        padding: "6px 6px 6px 22px",
        borderRadius: 999,
        fontSize: 16,
        fontWeight: 600,
        boxSizing: "border-box",
        ...(featured
            ? { background: "linear-gradient(90deg, #245c3e 0%, #317a51 55%, #3f9463 100%)", boxShadow: "0 0 0 4px #ffffff, 0 0 0 5px #cfe3d6, 0 12px 26px rgba(44,111,75,0.3)" }
            : { background: "#111827", boxShadow: "0 0 0 4px #ffffff, 0 0 0 5px #dfe3e1, 0 12px 24px rgba(17,24,39,0.18)" }),
    };
}

function PlanCard({ plan, extra, extraUsers, counts }: { plan: PlanInput; extra: number; extraUsers: number; counts: AddonCounts }) {
    const featured = !!plan.featured;
    const t = useTranslations("home.pricing");
    const tc = useTranslations("common.cta");
    const usersLabel = t("users", { count: plan.users + extraUsers });

    return (
        <article style={cardStyle(featured)}>
            {featured && (
                <span style={{ position: "absolute", top: -15, right: 20, padding: "7px 14px", borderRadius: 999, background: "linear-gradient(90deg, #245c3e, #317a51 55%, #3f9463)", color: "#ffffff", fontSize: 13, fontWeight: 700, boxShadow: "0 8px 18px rgba(44,111,75,0.3)" }}>{plan.tag}</span>
            )}
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <h3 style={{ margin: 0, fontSize: 17, fontWeight: 500, color: "#4f5753" }}>{plan.name}</h3>
                <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
                    <span style={{ fontSize: 44, fontWeight: 600, letterSpacing: "-0.04em", color: "#0c0c10", lineHeight: 1.05, fontVariantNumeric: "tabular-nums" }}>
                        <Euro value={plan.base + extra} run intro={false} />
                    </span>
                    <span style={{ fontSize: 16, color: "#5f6663" }}>{t("perMonth")}</span>
                </div>
                <PriceBreakdown base={plan.base} extra={extra} />
                <p style={{ margin: "2px 0 0", fontSize: 15, lineHeight: 1.5, color: "#5f6663" }}>{plan.desc}</p>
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
            <AddedList counts={counts} compact />

            <Link className="cl-btn" href="/contact-us?tab=demo" style={btnStyle(featured)}>
                <span style={{ color: "#ffffff" }}>{tc("bookDemoTitle")}</span>
                <span style={{ width: 42, height: 42, borderRadius: 999, background: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={featured ? "#245c3e" : "#111827"} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12h14" />
                        <path d="m13 6 6 6-6 6" />
                    </svg>
                </span>
            </Link>
        </article>
    );
}

export function PricingMobile() {
    const t = useTranslations("home.pricing");
    const tn = useTranslations("common.nav");
    const PLANS = usePlans();
    const builder = usePlanBuilder();
    const [sel, setSel] = useState(2);
    // Which way the plan card turns when switching (towards the newly picked tab).
    const [dir, setDir] = useState(1);
    const reduce = useReducedMotion();
    const plan = PLANS[sel];

    return (
        <section className="lp-pricing-m" style={{ color: "#111114", background: "linear-gradient(180deg, #ffffff 0%, #f7f9f8 10%, #f7f9f8 90%, #ffffff 100%)", padding: "48px 20px 56px", boxSizing: "border-box" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
                {/* heading */}
                <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
                    <Reveal>
                        <PlatformPill>{tn("pricing")}</PlatformPill>
                    </Reveal>
                    <ScrubHeading
                        text={t("title")}
                        accent={t("titleAccent")}
                        muted={t("titleMuted")}
                        offset={["start 0.95", "start 0.55"]}
                        style={{ margin: 0, fontSize: 34, lineHeight: 1.08, fontWeight: 600, letterSpacing: "-0.045em", color: "#0c0c10" }}
                    />
                    <Reveal delay={0.1}>
                        <p style={{ margin: 0, fontSize: 16, lineHeight: 1.55, color: "#5f6663" }}>{t("lead")}</p>
                    </Reveal>
                </div>

                {/* add-ons as options: pick them and the package prices show the monthly total */}
                <Reveal delay={0.05} y={16}>
                    <PlanBuilder builder={builder} compact />
                </Reveal>

                {/* package switcher */}
                <Reveal delay={0.08} y={16}>
                    <div role="tablist" aria-label={t("choosePackage")} style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0,1fr))", gap: 4, padding: 5, borderRadius: 999, background: "#ffffff", border: "1px solid #e3e6e5", boxShadow: "0 6px 16px rgba(16,24,20,0.05)" }}>
                        {PLANS.map((p, i) => {
                            const on = i === sel;
                            return (
                                <button
                                    key={p.short}
                                    type="button"
                                    role="tab"
                                    id={`m-pricing-tab-${i}`}
                                    aria-selected={on}
                                    aria-controls="m-pricing-panel"
                                    onClick={() => {
                                        setDir(i > sel ? 1 : -1);
                                        setSel(i);
                                    }}
                                    style={{ position: "relative", minHeight: 52, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 1, border: "none", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13, fontWeight: 600, background: "transparent", color: on ? "#ffffff" : "#3a403d", transition: "color .2s ease" }}
                                >
                                    {on && (
                                        <motion.span
                                            layoutId="m-pricing-pill"
                                            aria-hidden="true"
                                            transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 }}
                                            style={{ position: "absolute", inset: 0, borderRadius: 999, background: "#111827", boxShadow: "0 6px 14px rgba(17,24,39,0.2)" }}
                                        />
                                    )}
                                    <span style={{ position: "relative" }}>{p.short}</span>
                                    <span style={{ position: "relative", fontSize: 11, fontWeight: 500, color: on ? "rgba(255,255,255,0.7)" : "#6b736f", transition: "color .2s ease" }}>{euro(p.base + builder.extra)}</span>
                                </button>
                            );
                        })}
                    </div>
                </Reveal>

                <div className="cl-plans" id="m-pricing-panel" role="tabpanel" aria-labelledby={`m-pricing-tab-${sel}`} style={{ perspective: 1200 }}>
                    <AnimatePresence mode="wait" initial={false} custom={dir}>
                        <motion.div
                            key={plan.name}
                            initial={reduce ? false : { opacity: 0, rotateY: dir * 28, x: dir * 24 }}
                            animate={{ opacity: 1, rotateY: 0, x: 0 }}
                            exit={reduce ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, rotateY: dir * -22, x: dir * -18, transition: { duration: 0.2 } }}
                            transition={{ duration: 0.4, ease: EASE }}
                        >
                            <PlanCard plan={plan} extra={builder.extra} extraUsers={builder.extraUsers} counts={builder.counts} />
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* bottom: unlimited + help */}
                <Stagger className="cl-bottom" stagger={0.1}>
                    <motion.div variants={itemVariants} style={{ display: "flex", flexDirection: "column", gap: 14, alignItems: "flex-start", padding: 22, borderRadius: 22, background: "#ffffff", border: "1px solid #e6e9e8", boxSizing: "border-box" }}>
                        <span style={{ flex: "none", width: 44, height: 44, borderRadius: 14, background: "#111827", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M6 9a3 3 0 1 0 0 6c3 0 9-6 12-6a3 3 0 1 1 0 6c-3 0-9-6-12-6z" />
                            </svg>
                        </span>
                        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                            <h3 style={{ margin: 0, fontSize: 20, lineHeight: 1.25, fontWeight: 600, letterSpacing: "-0.02em", color: "#0c0c10" }}>{t("unlimited.title")}</h3>
                            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "#5f6663" }}>{t("unlimited.text")}</p>
                        </div>
                    </motion.div>
                    <motion.div variants={itemVariants} style={{ display: "flex", flexDirection: "column", gap: 18, justifyContent: "space-between", padding: "24px 22px", borderRadius: 22, background: "#111827", color: "#ffffff", boxSizing: "border-box" }}>
                        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                            <h3 style={{ margin: 0, fontSize: 20, lineHeight: 1.25, fontWeight: 600, letterSpacing: "-0.02em", color: "#ffffff" }}>{t("help.title")}</h3>
                            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "rgba(255,255,255,0.78)" }}>
                                {t("help.text")}
                            </p>
                        </div>
                    </motion.div>
                </Stagger>
            </div>
        </section>
    );
}
