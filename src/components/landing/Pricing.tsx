"use client";

import { motion, useInView, useReducedMotion, type Variants } from "motion/react";
import { useRef, type CSSProperties } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { EASE, Reveal } from "./motion";
import { ScrubHeading, TiltCard, spotlightMove } from "./section2-fx";
import { PlatformPill } from "./Platform";
import { PaintMark } from "./PaintMark";
import { UsersBadge } from "./UsersBadge";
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
const riseIn: Variants = {
    hidden: { opacity: 0, y: 36, filter: "blur(6px)" },
    show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: EASE } },
};

type PlanInput = {
    name: string;
    base: number;
    users: number;
    short: string;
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
        gap: 18,
        padding: "28px 28px 26px",
        borderRadius: 26,
        // the featured card's background is in pricing.css, where it carries the cursor light
        ...(featured ? {} : { background: "#ffffff" }),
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
            : { background: "#ffffff", border: "1px solid #cfe2d6", boxShadow: "0 8px 20px -14px rgba(16,24,20,0.35)" }),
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
            {/* the featured plan's border lights up nearest the cursor */}
            {featured ? <span className="pc-edge" aria-hidden="true" /> : null}
            {/* a coloured band across the top: who the package suits (Enterprise: "Most users and media") */}
            <span className={`pc-band pc-band-${index}`}>{(t.raw("bands") as string[])[index]}</span>

            {/* name, and the users as a metal badge, bronze, silver or gold by plan (it follows Build your plan's extra users) */}
            <div className="pc-head">
                <h3>{plan.short}</h3>
                <UsersBadge tier={index} label={usersLabel} live={extraUsers > 0} title={extraUsers > 0 ? t("config.upFrom", { count: plan.users }) : undefined} />
            </div>
            <p className="pc-desc">{plan.desc}</p>

            {/* the monthly price, paid for the year */}
            <div className="pc-price">
                <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
                    <span style={{ fontSize: 48, fontWeight: 600, letterSpacing: "-0.04em", color: "#0c0c10", lineHeight: 1.05, fontVariantNumeric: "tabular-nums" }}>
                        <Euro value={plan.base + extra} run={!!reduce || seen} />
                    </span>
                    <span style={{ fontSize: 17, fontWeight: 450, color: "#4b524e" }}>{t("perMonth")}</span>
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
                    <ArrowRight stroke={featured ? "#245c3e" : "#ffffff"} />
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
                                <span>{fi === 0 ? <PaintMark delay={index * 0.12 + 0.3}>{f}</PaintMark> : f}</span>
                            </li>
                        ),
                    )}
                </ul>
            </div>

            {/* what Build your plan has added to this package */}
            <AddedList counts={counts} />
        </article>
        </TiltCard>
        </motion.div>
    );
}

/**
 * "Build your plan" and the three packages that follow it live: used by the home page's pricing section and the
 * pricing page. Two children (the builder, then the cards), for a parent that spaces them.
 */
export function PricingPlans() {
    const PLANS = usePlans();
    const builder = usePlanBuilder();
    const reduce = useReducedMotion();
    const plansRef = useRef<HTMLDivElement>(null);
    const plansSeen = useInView(plansRef, { once: true, amount: 0.25 });
    return (
        <>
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
        </>
    );
}

export function Pricing() {
    const t = useTranslations("home.pricing");
    const tn = useTranslations("common.nav");
    const tc = useTranslations("common.cta");
    const reduce = useReducedMotion();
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

                <PricingPlans />

                {/* need help choosing: one slim, light bar */}
                <motion.div className="pc-helpbar" variants={riseIn} initial={reduce ? false : "hidden"} whileInView="show" viewport={{ once: true, amount: 0.5 }}>
                    <div className="pc-helpbar-text">
                        <h3>{t("help.title")}</h3>
                        <p>{t("help.text")}</p>
                    </div>
                    <Link className="cl-btn" href="/contact-us?tab=demo" style={{ flex: "none", display: "flex", alignItems: "center", gap: 14, padding: "6px 6px 6px 22px", borderRadius: 999, background: "#245c3e", color: "#ffffff", fontSize: 16, fontWeight: 600 }}>
                        <span style={{ color: "#ffffff" }}>{tc("bookDemoTitle")}</span>
                        <span style={{ width: 38, height: 38, borderRadius: 999, background: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <ArrowRight stroke="#245c3e" />
                        </span>
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
