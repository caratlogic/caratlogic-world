"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState, type CSSProperties } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { EASE, Reveal } from "./motion";
import { ScrubHeading } from "./section2-fx";
import { PlatformPill } from "./Platform";
import { PaintMark } from "./PaintMark";
import { UsersBadge } from "./UsersBadge";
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
        gap: 16,
        padding: "24px 20px 20px",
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
            : { background: "#ffffff", border: "1px solid #cfe2d6", boxShadow: "0 8px 20px -14px rgba(16,24,20,0.35)" }),
    };
}

function PlanCard({ plan, index, extra, extraUsers, counts }: { plan: PlanInput; index: number; extra: number; extraUsers: number; counts: AddonCounts }) {
    const featured = !!plan.featured;
    const t = useTranslations("home.pricing");
    const tc = useTranslations("common.cta");
    const usersLabel = t("users", { count: plan.users + extraUsers });

    return (
        <article className={featured ? "pc-card pc-featured" : "pc-card"} style={cardStyle(featured)}>
            {/* a coloured band across the top: who the package suits (Enterprise: "Most users and media") */}
            <span className={`pc-band pc-band-${index}`}>{(t.raw("bands") as string[])[index]}</span>
            {/* name, and the users as a metal badge, bronze, silver or gold by plan (it follows Build your plan's extra users) */}
            <div className="pc-head">
                <h3>{plan.short}</h3>
                <UsersBadge tier={index} label={usersLabel} live={extraUsers > 0} />
            </div>
            <p className="pc-desc" style={{ minHeight: 0 }}>
                {plan.desc}
            </p>
            {/* the monthly price, paid for the year */}
            <div className="pc-price">
                <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
                    <span style={{ fontSize: 42, fontWeight: 600, letterSpacing: "-0.04em", color: "#0c0c10", lineHeight: 1.05, fontVariantNumeric: "tabular-nums" }}>
                        <Euro value={plan.base + extra} run intro={false} />
                    </span>
                    <span style={{ fontSize: 16, fontWeight: 450, color: "#4b524e" }}>{t("perMonth")}</span>
                </div>
                <span className="pc-billed">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
                        <path d="M3.5 10h17M8 3v4M16 3v4" />
                    </svg>
                    {t("billedAnnually")}
                </span>
                <PriceBreakdown base={plan.base} extra={extra} />
            </div>
            <Link className="cl-btn" href="/contact-us?tab=demo" style={btnStyle(featured)}>
                <span style={{ color: featured ? "#ffffff" : "#245c3e" }}>{tc("bookDemoTitle")}</span>
                <span style={{ width: 42, height: 42, borderRadius: 999, background: featured ? "#ffffff" : "#245c3e", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={featured ? "#245c3e" : "#ffffff"} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12h14" />
                        <path d="m13 6 6 6-6 6" />
                    </svg>
                </span>
            </Link>
            {/* everything this package includes (its users are the badge above); its inventory module line is painted over
                with a highlighter stroke */}
            <div className="pc-list">
                <span className="pc-list-k">{t("includes")}</span>
                <ul>
                    {plan.features.map((f, fi) =>
                        fi === 1 ? null : (
                            <li key={f} className={fi === 0 ? "pc-li-key" : undefined}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#317a51" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="m5 12 5 5L20 7" />
                                </svg>
                                <span>{fi === 0 ? <PaintMark delay={0.2}>{f}</PaintMark> : f}</span>
                            </li>
                        ),
                    )}
                </ul>
            </div>

            {/* what Build your plan has added to this package */}
            <AddedList counts={counts} compact />
        </article>
    );
}

/**
 * Phones: "Build your plan", the package switcher and the chosen package following it live; used by the home page's
 * pricing section and the pricing page. Three children, for a parent that spaces them.
 */
export function PricingPlansMobile() {
    const t = useTranslations("home.pricing");
    const PLANS = usePlans();
    const builder = usePlanBuilder();
    const [sel, setSel] = useState(2);
    // Which way the plan card turns when switching (towards the newly picked tab).
    const [dir, setDir] = useState(1);
    const reduce = useReducedMotion();
    const plan = PLANS[sel];
    return (
        <>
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
                                    style={{ position: "absolute", inset: 0, borderRadius: 999, background: "#245c3e", boxShadow: "0 6px 14px rgba(36,92,62,0.25)" }}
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
                    <PlanCard plan={plan} index={sel} extra={builder.extra} extraUsers={builder.extraUsers} counts={builder.counts} />
                </motion.div>
            </AnimatePresence>
        </div>
        </>
    );
}

export function PricingMobile() {
    const t = useTranslations("home.pricing");
    const tn = useTranslations("common.nav");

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

                <PricingPlansMobile />

                {/* need help choosing: one slim, light bar */}
                <Reveal className="pc-helpbar">
                    <div className="pc-helpbar-text">
                        <h3>{t("help.title")}</h3>
                        <p>{t("help.text")}</p>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
