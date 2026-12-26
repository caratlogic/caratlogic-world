"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useId, useState, type CSSProperties, type ReactNode } from "react";
import { EASE, Reveal, Stagger, itemVariants } from "@/components/landing/motion";
import { AccentLast } from "@/components/landing/hero-fx";
import { PlatformPill } from "@/components/landing/Platform";
import { PricingPlans } from "@/components/landing/Pricing";
import { ADDON_UNIT, PLAN_BASE, euro } from "@/components/landing/PricingBuilder";
import { GREEN_CARD } from "@/components/pages/feature-doc/DocParts";
import { CLIENTS } from "@/components/site/clients";
import { ClientChip } from "@/components/site/ClientChip";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { HL_INDEX, usePricing } from "./pricing-data";
import { ADDON_ICONS, INCLUDED_ICONS, Ico } from "./pricing-icons";
import "./pricing-page.css";

/*
 * Pricing page, desktop:
 * 1. header: the "Pricing" pill, the title with its last word in the serif, the lead and four "in every package" ticks;
 * 2. Build your plan (the home page's calculator) and the three packages, which follow it live;
 * 3. what every package includes (six tiles); 4. how each price is built (package fee + module = price);
 * 5. the add-ons; 6. client logos; 7. the comparison table; 8. FAQs; 9. a green closing card.
 */

/**
 * One set of the 9 client chips (~2,900px) can be narrower than very wide screens; each marquee half
 * repeats the set so it never shows a gap, and the duration scales with the repeats (~44s per set).
 */
const SET_REPEATS = 3;
const ROWS = [{ hidden: false }, { hidden: true }];
const stripMask = "linear-gradient(90deg, rgba(0,0,0,0) 0%, #000000 12%, #000000 88%, rgba(0,0,0,0) 100%)";

/** The inventory module every package price includes (the "Extra inventory module" add-on price). */
const MODULE = ADDON_UNIT[0];

/* ---------- small pieces ---------- */

function Check({ style }: { style?: CSSProperties }) {
    return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#317a51" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={style}>
            <path d="m5 12 5 5 9-10" />
        </svg>
    );
}

function Arrow({ stroke }: { stroke: string }) {
    return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14" />
            <path d="m13 6 6 6-6 6" />
        </svg>
    );
}

/** A section heading: the title with one serif word, and an optional lead under it. */
function Head({ title, lead, center = false }: { title: string; lead?: string; center?: boolean }) {
    return (
        <Reveal className={center ? "pp-head pp-head-c" : "pp-head"}>
            <h2>
                <AccentLast text={title} />
            </h2>
            {lead && <p>{lead}</p>}
        </Reveal>
    );
}

/* ---------- FAQ item ---------- */

function FaqItem({ q, a, open, onToggle, id }: { q: string; a: string; open: boolean; onToggle: () => void; id: string }) {
    const reduce = useReducedMotion();
    const t = reduce ? { duration: 0 } : { duration: 0.35, ease: EASE };
    return (
        <motion.div
            variants={itemVariants}
            style={{
                borderRadius: 18,
                background: "#ffffff",
                border: `1px solid ${open ? "#cfe2d6" : "#e6e9e8"}`,
                boxShadow: open ? "0 14px 30px rgba(16,24,20,0.07)" : "0 14px 30px rgba(16,24,20,0)",
                transition: "border-color .2s ease, box-shadow .25s ease",
            }}
        >
            <button
                type="button"
                className="cl-q"
                onClick={onToggle}
                aria-expanded={open}
                aria-controls={`${id}-panel`}
                id={`${id}-btn`}
                style={{ width: "100%", minHeight: 64, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 18, padding: "16px 20px", border: "none", background: "transparent", cursor: "pointer", fontFamily: "inherit", textAlign: "left" }}
            >
                <span style={{ fontSize: 17, fontWeight: 500, lineHeight: 1.4, color: "#0c0c10" }}>{q}</span>
                <motion.span
                    initial={false}
                    animate={{ backgroundColor: open ? "#245c3e" : "#f1f3f2" }}
                    transition={reduce ? { duration: 0 } : { duration: 0.2 }}
                    style={{ flex: "none", width: 30, height: 30, borderRadius: 999, display: "flex", alignItems: "center", justifyContent: "center" }}
                >
                    <motion.svg width="14" height="14" viewBox="0 0 24 24" fill="none" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true" initial={false} animate={{ stroke: open ? "#ffffff" : "#111827" }} transition={t}>
                        <path d="M5 12h14" />
                        <motion.path d="M12 5v14" initial={false} animate={{ rotate: open ? 90 : 0, opacity: open ? 0 : 1 }} transition={t} style={{ transformOrigin: "center", transformBox: "fill-box" }} />
                    </motion.svg>
                </motion.span>
            </button>
            <AnimatePresence initial={false}>
                {open && (
                    <motion.div key="panel" id={`${id}-panel`} role="region" aria-labelledby={`${id}-btn`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={t} style={{ overflow: "hidden" }}>
                        <p style={{ margin: 0, padding: "0 20px 20px", fontSize: 16, lineHeight: 1.7, color: "#5f6663" }}>{a}</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

/* ---------- page ---------- */

export function PricingPageDesktop() {
    const [open, setOpen] = useState(0);
    const baseId = useId();
    const { t, addons: ADDONS, cmpHead: CMP_HEAD, cmpRows, qa: QA } = usePricing();
    const tn = useTranslations("common.nav");
    const included = (
        <span style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "#245c3e", fontWeight: 600 }}>
            <Check />
            {t("compare.included")}
        </span>
    );
    const CMP_ROWS: { label: string; cells: ReactNode[] }[] = cmpRows.map((row) => ({ label: row.label, cells: row.included ? [included, included, included] : row.cells }));
    const incl = t.raw("included.items") as { title: string; text: string }[];
    const modules = t.raw("addons.modules") as string[];

    return (
        <div className="pg-pricing" style={{ color: "#111114", background: "#ffffff" }}>
            {/* ============ HEADER ============ */}
            <section className="pp-hero">
                <span aria-hidden="true" className="pp-glow" />
                <span aria-hidden="true" className="pp-dots" />
                <div className="pp-hero-in">
                    <Reveal first>
                        <PlatformPill>{tn("pricing")}</PlatformPill>
                    </Reveal>
                    <Reveal first as="div" delay={0.04}>
                        <h1>
                            <AccentLast text={t("title")} />
                        </h1>
                    </Reveal>
                    <Reveal first delay={0.1}>
                        <p className="pp-lead">{t("lead")}</p>
                    </Reveal>
                    <Stagger first as="ul" className="pp-ticks" stagger={0.06}>
                        {(t.raw("highlights") as string[]).map((h) => (
                            <motion.li key={h} variants={itemVariants}>
                                <span className="pp-tick">
                                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="m5 12 5 5L20 7" />
                                    </svg>
                                </span>
                                {h}
                            </motion.li>
                        ))}
                    </Stagger>
                </div>
            </section>

            {/* ============ BUILD YOUR PLAN + PACKAGES ============ */}
            <section id="plans" className="pp-sec pp-plans-sec">
                <div className="pp-wrap">
                    <Head title={t("choose")} lead={t("chooseLead")} center />
                    {/* the home page's calculator and package cards (styled by its .lp-pricing scope) */}
                    <div className="lp-pricing pp-plans">
                        <PricingPlans />
                    </div>
                    <p className="pp-note">{t("priceNote")}</p>
                </div>
            </section>

            {/* ============ INCLUDED IN EVERY PACKAGE ============ */}
            <section className="pp-sec">
                <div className="pp-wrap">
                    <Head title={t("included.title")} lead={t("included.lead")} />
                    <Stagger className="pp-incl" stagger={0.06}>
                        {incl.map((it, i) => (
                            <motion.article key={it.title} variants={itemVariants} className="pp-card">
                                <span className="pp-ic">
                                    <Ico>{INCLUDED_ICONS[i]}</Ico>
                                </span>
                                <h3>{it.title}</h3>
                                <p>{it.text}</p>
                                {i === 2 && (
                                    <ul className="pp-chips" aria-label={t("addons.modulesLabel")}>
                                        {modules.map((m) => (
                                            <li key={m}>{m}</li>
                                        ))}
                                    </ul>
                                )}
                            </motion.article>
                        ))}
                    </Stagger>
                </div>
            </section>

            {/* ============ HOW EACH PRICE IS BUILT ============ */}
            <section className="pp-sec">
                <div className="pp-wrap">
                    <Head title={t("anatomy.title")} lead={t("anatomy.lead")} />
                    <Stagger className="pp-anat" stagger={0.08}>
                        {CMP_HEAD.map((h, i) => (
                            <motion.div key={h.name} variants={itemVariants} className={i === HL_INDEX ? "pp-rcpt hl" : "pp-rcpt"}>
                                <span className="pp-rcpt-name">{h.name}</span>
                                <span className="pp-rcpt-row">
                                    <span>{t("anatomy.fee")}</span>
                                    <i aria-hidden="true" />
                                    <strong>{euro(PLAN_BASE[i] - MODULE)}</strong>
                                </span>
                                <span className="pp-rcpt-row">
                                    <span>+ {t("anatomy.module")}</span>
                                    <i aria-hidden="true" />
                                    <strong>{euro(MODULE)}</strong>
                                </span>
                                <span className="pp-rcpt-total">
                                    <span>{t("anatomy.total")}</span>
                                    <strong>
                                        {euro(PLAN_BASE[i])}
                                        <small> {t("perMonth")}</small>
                                    </strong>
                                </span>
                            </motion.div>
                        ))}
                    </Stagger>
                </div>
            </section>

            {/* ============ ADD-ONS ============ */}
            <section className="pp-sec">
                <div className="pp-wrap">
                    <Head title={t("addons.title")} />
                    <Stagger className="pp-addons" stagger={0.07}>
                        {ADDONS.map((a, i) => (
                            <motion.article key={a.name} variants={itemVariants} className="pp-card pp-addon">
                                <div className="pp-addon-top">
                                    <span className="pp-ic">
                                        <Ico>{ADDON_ICONS[i]}</Ico>
                                    </span>
                                    <span className="pp-price">
                                        {a.price}
                                        <small> {t("perMonth")}</small>
                                    </span>
                                </div>
                                <h3>{a.name}</h3>
                                <p>{a.desc}</p>
                                {a.tags.length > 0 && (
                                    <ul className="pp-chips" aria-label={t("addons.modulesLabel")}>
                                        {a.tags.map((tag) => (
                                            <li key={tag}>{tag}</li>
                                        ))}
                                    </ul>
                                )}
                            </motion.article>
                        ))}
                    </Stagger>
                </div>
            </section>

            {/* ============ CLIENT LOGOS ============ */}
            <section style={{ padding: "56px 0 24px" }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 36 }}>
                    <Reveal>
                        <p style={{ margin: 0, padding: "0 24px", textAlign: "center", fontSize: 17, fontWeight: 500, color: "#111114" }}>{t("trusted")}</p>
                    </Reveal>
                    <Reveal className="cl-strip" delay={0.1} style={{ position: "relative", width: "100%", overflow: "hidden", WebkitMaskImage: stripMask, maskImage: stripMask }}>
                        <div className="cl-track" style={{ display: "flex", width: "max-content", animationDuration: `${44 * SET_REPEATS}s` }}>
                            {ROWS.map((row, r) => (
                                <div key={r} aria-hidden={row.hidden || undefined} style={{ display: "flex", alignItems: "center", gap: 72, paddingRight: 72 }}>
                                    {Array.from({ length: SET_REPEATS }, (_, k) => CLIENTS.map((c) => <ClientChip key={`${k}-${c.name}`} client={c} size="lg" hidden={row.hidden || k > 0} />))}
                                </div>
                            ))}
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* ============ COMPARE ============ */}
            <section className="pp-sec">
                <div className="pp-wrap">
                    <Head title={t("compare.title")} />
                    <Reveal className="cl-cmp" delay={0.08}>
                        <table className="cl-tbl">
                            <caption style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>{t("compare.caption")}</caption>
                            <colgroup>
                                <col style={{ width: "31%" }} />
                                <col />
                                <col />
                                <col />
                            </colgroup>
                            <thead>
                                <tr>
                                    <th scope="col" style={{ verticalAlign: "bottom" }}>
                                        <span style={{ fontSize: 15, fontWeight: 600, color: "#6b736f" }}>{t("compare.feature")}</span>
                                    </th>
                                    {CMP_HEAD.map((h) => (
                                        <th key={h.name} scope="col" className={h.hl ? "hl" : undefined}>
                                            <span style={{ display: "block", fontSize: 18, fontWeight: 600, color: "#0c0c10" }}>{h.name}</span>
                                            <span style={{ display: "block", marginTop: 8, fontSize: 32, fontWeight: 600, letterSpacing: "-0.03em", color: "#0c0c10" }}>
                                                {h.price}
                                                <span style={{ fontSize: 14, fontWeight: 400, letterSpacing: 0, color: "#5f6663" }}> {t("perMonth")}</span>
                                            </span>
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {CMP_ROWS.map((row) => (
                                    <tr key={row.label}>
                                        <th scope="row">{row.label}</th>
                                        {row.cells.map((c, i) => (
                                            <td key={i} className={i === HL_INDEX ? "hl" : undefined}>
                                                {c}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </Reveal>
                </div>
            </section>

            {/* ============ FAQ ============ */}
            <section style={{ padding: "112px 24px 40px" }}>
                <div className="cl-faq" style={{ maxWidth: 1200, margin: "0 auto" }}>
                    <Reveal style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                        <h2 style={{ margin: 0, fontSize: 44, lineHeight: 1.1, fontWeight: 600, letterSpacing: "-0.035em", color: "#0c0c10" }}>
                            <AccentLast text={t("faq.title")} />
                        </h2>
                        <p style={{ margin: 0, fontSize: 17, lineHeight: 1.65, color: "#5f6663" }}>{t("faq.lead")}</p>
                    </Reveal>
                    <Stagger style={{ display: "flex", flexDirection: "column", gap: 12 }} stagger={0.06}>
                        {QA.map(([q, a], i) => (
                            <FaqItem key={q} q={q} a={a} id={`${baseId}-pgfaq-${i}`} open={i === open} onToggle={() => setOpen(i === open ? -1 : i)} />
                        ))}
                    </Stagger>
                </div>
            </section>

            {/* ============ CLOSING CTA ============ */}
            <section style={{ padding: "72px 24px 112px" }}>
                <Reveal className="pp-closing" style={{ background: GREEN_CARD }}>
                    <span aria-hidden="true" className="pp-closing-dots" />
                    <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: 12, maxWidth: 640 }}>
                        <h2 style={{ margin: 0, fontSize: 38, lineHeight: 1.12, fontWeight: 600, letterSpacing: "-0.03em", color: "#ffffff" }}>{t("closing.title")}</h2>
                        <p style={{ margin: 0, fontSize: 17, lineHeight: 1.6, color: "rgba(255,255,255,0.8)" }}>{t("closing.lead")}</p>
                    </div>
                    <Link href="/contact-us?tab=demo" className="cl-btn" data-magnetic="0.6" style={{ position: "relative", flex: "none", display: "flex", alignItems: "center", gap: 14, padding: "7px 7px 7px 24px", borderRadius: 999, background: "#ffffff", color: "#0c0c10", fontSize: 16, fontWeight: 600 }}>
                        <span style={{ color: "#0c0c10" }}>{t("closing.button")}</span>
                        <span style={{ width: 40, height: 40, borderRadius: 999, background: "#245c3e", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <Arrow stroke="#ffffff" />
                        </span>
                    </Link>
                </Reveal>
            </section>

        </div>
    );
}
