"use client";

import type { CSSProperties } from "react";
import { useTranslations } from "next-intl";
import { motion, useReducedMotion } from "motion/react";
import { Reveal, Stagger, itemVariants } from "@/components/landing/motion";
import { INTEGRATIONS, REQUEST_INTEGRATION_HREF, useIntegrationText, type Integration } from "@/components/site/integrations";
import { Link } from "@/i18n/navigation";
import { MotionLink } from "@/i18n/MotionLink";
import { AccentLast } from "@/components/landing/hero-fx";
import { PlatformPill } from "@/components/landing/Platform";
import "./integrations-index.css";

/*
 * /integrations — index of every integration page, composed from the site's existing pieces: the home page's pill and
 * serif-accented headings, the integration hub's node tiles, category chips and two-way icon (the link between the
 * tiles flows on hover), and the brand-green demo card.
 */

/** Integration groups, in page order; copy in integrations.index.groups.<id>. */
const GROUPS: Integration["group"][] = ["marketplace", "e-invoicing"];

function Arrow({ stroke = "#111827", size = 14, width = 2.4 }: { stroke?: string; size?: number; width?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14" />
            <path d="m13 6 6 6-6 6" />
        </svg>
    );
}

function SyncIcon() {
    return (
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 7h12l-3-3" />
            <path d="M17 17H5l3 3" />
        </svg>
    );
}

/** Card for one integration: monogram tile ⇄ CaratLogic tile (as in the hub's hover card), name, summary, link. */
function IntegrationCard({ item }: { item: Integration }) {
    const it = useIntegrationText();
    const t = useTranslations("integrations.index");
    return (
        <motion.div variants={itemVariants} style={{ display: "flex" }}>
            <Link href={item.href} className="cl-card" aria-label={t("cardLabel", { name: item.name })}>
                <span className="cl-card-art">
                    <span className="cl-chip">{it.category(item.slug)}</span>
                    <span className="cl-tile cl-mono">{item.mono}</span>
                    <span aria-hidden="true" className="cl-dash" />
                    <span aria-hidden="true" className="cl-sync">
                        <SyncIcon />
                    </span>
                    <span aria-hidden="true" className="cl-dash" />
                    <span className="cl-tile" style={{ padding: 7 }}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/design/a0624d387c799bef34880b03ced88e69.webp" alt="" style={{ width: "100%", height: "auto", display: "block" }} />
                    </span>
                </span>
                <span className="cl-card-body">
                    <span className="cl-card-title">{item.name}</span>
                    <span className="cl-card-desc">{it.desc(item.slug)}</span>
                </span>
                <span className="cl-card-foot">
                    <span>{t("viewIntegration")}</span>
                    <span className="cl-go">
                        <Arrow />
                    </span>
                </span>
            </Link>
        </motion.div>
    );
}

export function IntegrationsIndex() {
    const reduce = useReducedMotion();
    const t = useTranslations("integrations.index");
    const tc = useTranslations("common.cta");
    return (
        <div className="pg-intidx" style={{ color: "#111114", background: "#ffffff" }}>
            {/* ============ PAGE HEADER (feature-page style) ============ */}
            <section className="cl-head">
                <span aria-hidden="true" className="cl-glow" />
                <div style={{ position: "relative", maxWidth: 920, margin: "0 auto", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
                    <Reveal first>
                        <PlatformPill>{t("kicker")}</PlatformPill>
                    </Reveal>
                    <Reveal first as="div" delay={0.04}>
                        <h1 className="cl-h1">
                            <AccentLast text={t("title")} />
                        </h1>
                    </Reveal>
                    <Reveal first delay={0.08}>
                        <p className="cl-lead">{t("lead")}</p>
                    </Reveal>
                    <Reveal first delay={0.16} style={{ marginTop: 8 }}>
                        <MotionLink href="/contact-us?tab=demo" className="cl-btn cl-btn-green" whileHover={reduce ? undefined : "hover"}>
                            <span style={{ color: "#ffffff" }}>{tc("bookDemo")}</span>
                            <motion.span variants={{ hover: { x: 3 } }} className="cl-btn-knob">
                                <Arrow stroke="#245c3e" size={17} width={2.2} />
                            </motion.span>
                        </MotionLink>
                    </Reveal>
                </div>
            </section>

            {/* ============ INTEGRATION GROUPS ============ */}
            <div className="cl-wrap">
                {GROUPS.map((g) => (
                    <section key={g} className="cl-group" aria-labelledby={`intidx-${g}`}>
                        <Reveal className="cl-group-head">
                            <span className="cl-kicker">{t(`groups.${g}.kicker`)}</span>
                            <h2 id={`intidx-${g}`} className="cl-h2">
                                <AccentLast text={t(`groups.${g}.title`)} />
                            </h2>
                            <p className="cl-group-intro">{t(`groups.${g}.intro`)}</p>
                        </Reveal>
                        {/* one row per group on desktop: the grid gets as many columns as the group has cards */}
                        <Stagger className="cl-grid" stagger={0.06} style={{ "--cols": INTEGRATIONS.filter((i) => i.group === g).length } as CSSProperties}>
                            {INTEGRATIONS.filter((i) => i.group === g).map((item) => (
                                <IntegrationCard key={item.slug} item={item} />
                            ))}
                        </Stagger>
                    </section>
                ))}

                {/* request a connection */}
                <Reveal as="section" className="cl-request">
                    <span className="cl-tile cl-mono cl-plus" aria-hidden="true">
                        +
                    </span>
                    <span style={{ display: "flex", flexDirection: "column", gap: 6, flex: 1, minWidth: 220 }}>
                        <span className="cl-card-title">{t("request.title")}</span>
                        <span className="cl-card-desc">{t("request.desc")}</span>
                    </span>
                    <Link href={REQUEST_INTEGRATION_HREF} className="cl-btn cl-btn-outline">
                        {t("request.button")}
                        <Arrow stroke="#245c3e" />
                    </Link>
                </Reveal>

                {/* ============ DEMO CARD (feature-page style) ============ */}
                <Reveal as="section" className="cl-cta">
                    <h2 className="cl-cta-title">{t("ctaTitle")}</h2>
                    <MotionLink href="/contact-us?tab=demo" className="cl-btn cl-btn-white" whileHover={reduce ? undefined : "hover"}>
                        <span style={{ color: "#0c0c10" }}>{tc("bookDemo")}</span>
                        <motion.span variants={{ hover: { x: 3 } }} className="cl-btn-knob cl-btn-knob-green">
                            <Arrow stroke="#ffffff" size={16} />
                        </motion.span>
                    </MotionLink>
                </Reveal>
            </div>
        </div>
    );
}
