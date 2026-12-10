"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useId, useState, type ReactNode } from "react";
import { EASE, Reveal, Stagger, itemVariants } from "@/components/landing/motion";
import { CLIENTS } from "@/components/site/clients";
import { ClientChip } from "@/components/site/ClientChip";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { HL_INDEX, usePricing } from "./pricing-data";
import "./pricing-page-mobile.css";

const ROWS = [{ hidden: false }, { hidden: true }];
const stripMask = "linear-gradient(90deg, rgba(0,0,0,0) 0%, #000000 14%, #000000 86%, rgba(0,0,0,0) 100%)";

/**
 * The artboard pins the comparison header under its own 73px nav; the site header (rendered by the
 * layout) is 67px tall on mobile once scrolled (66px bar + 1px border; its announcement bar hides on scroll down).
 */
const STICKY_TOP = 67;

/* ---------- small pieces ---------- */

function Check() {
    return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#317a51" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: 2 }}>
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

/* ---------- FAQ item ---------- */

function FaqItem({ q, a, open, onToggle, id }: { q: string; a: string; open: boolean; onToggle: () => void; id: string }) {
    const reduce = useReducedMotion();
    const t = reduce ? { duration: 0 } : { duration: 0.35, ease: EASE };
    return (
        <motion.div
            variants={itemVariants}
            style={{
                borderRadius: 16,
                background: "#ffffff",
                border: `1px solid ${open ? "#d5dcd8" : "#e6e9e8"}`,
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
                style={{ width: "100%", minHeight: 60, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14, padding: "15px 16px 15px 18px", border: "none", background: "transparent", cursor: "pointer", fontFamily: "inherit", textAlign: "left" }}
            >
                <span style={{ fontSize: 15, fontWeight: 500, lineHeight: 1.4, color: "#0c0c10" }}>{q}</span>
                <motion.span
                    initial={false}
                    animate={{ backgroundColor: open ? "#111827" : "#f1f3f2" }}
                    transition={reduce ? { duration: 0 } : { duration: 0.2 }}
                    style={{ flex: "none", width: 30, height: 30, borderRadius: 999, display: "flex", alignItems: "center", justifyContent: "center" }}
                >
                    <motion.svg width="13" height="13" viewBox="0 0 24 24" fill="none" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true" initial={false} animate={{ stroke: open ? "#ffffff" : "#111827" }} transition={t}>
                        <path d="M5 12h14" />
                        <motion.path d="M12 5v14" initial={false} animate={{ rotate: open ? 90 : 0, opacity: open ? 0 : 1 }} transition={t} style={{ transformOrigin: "center", transformBox: "fill-box" }} />
                    </motion.svg>
                </motion.span>
            </button>
            <AnimatePresence initial={false}>
                {open && (
                    <motion.div
                        key="panel"
                        id={`${id}-panel`}
                        role="region"
                        aria-labelledby={`${id}-btn`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={t}
                        style={{ overflow: "hidden" }}
                    >
                        <p style={{ padding: "0 18px 18px", fontSize: 14, lineHeight: 1.65, color: "#5f6663" }}>{a}</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

/* ---------- page ---------- */

export function PricingPageMobile() {
    const [open, setOpen] = useState(0);
    const baseId = `m-${useId()}`;
    const reduce = useReducedMotion();
    const { t, plans: PLANS, addons: ADDONS, cmpHead: CMP_HEAD, cmpRows, qa: QA } = usePricing();
    const tc = useTranslations("common.cta");
    const included = (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#317a51" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-label={t("compare.included")} role="img" style={{ verticalAlign: "middle" }}>
            <path d="m5 12 5 5 9-10" />
        </svg>
    );
    const CMP_ROWS: { label: string; cells: ReactNode[] }[] = cmpRows.map((row) => ({ label: row.label, cells: row.included ? [included, included, included] : (row.short ?? row.cells) }));

    return (
        <div className="pg-pricing-m" style={{ position: "relative", overflowX: "clip", boxSizing: "border-box", color: "#111114", background: "#ffffff" }}>
            {/* page header */}
            <section style={{ padding: "48px 20px 32px", textAlign: "center" }}>
                <motion.h1
                    initial={reduce ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: EASE }}
                    style={{ margin: 0, fontSize: 36, lineHeight: 1.1, fontWeight: 600, letterSpacing: "-0.04em", color: "#0c0c10" }}
                >
                    {t("title")}
                </motion.h1>
            </section>

            {/* packages */}
            <section style={{ padding: "56px 16px 0" }}>
                <Reveal y={16}>
                    <h2 style={{ margin: "0 0 20px", padding: "0 4px", fontSize: 30, lineHeight: 1.15, fontWeight: 600, letterSpacing: "-0.03em", color: "#0c0c10" }}>{t("choose")}</h2>
                </Reveal>
                <Stagger style={{ display: "flex", flexDirection: "column", gap: 14 }} stagger={0.1}>
                    {PLANS.map((p, pi) => (
                        <motion.article
                            key={pi}
                            variants={itemVariants}
                            style={{ padding: "24px 20px", borderRadius: 22, background: "#ffffff", border: `1px solid ${p.hl ? "#d5dcd8" : "#e6e9e8"}`, boxShadow: p.hl ? "0 18px 40px rgba(16,24,20,0.08)" : undefined }}
                        >
                            <h3 style={{ margin: 0, fontSize: 22, fontWeight: 600, letterSpacing: "-0.02em", color: "#0c0c10" }}>{p.name}</h3>
                            <p style={{ margin: "8px 0 0", fontSize: 14, lineHeight: 1.55, color: "#5f6663" }}>{p.desc}</p>
                            <div style={{ marginTop: 20, display: "flex", alignItems: "baseline", gap: 6 }}>
                                <span style={{ fontSize: 44, lineHeight: 1, fontWeight: 600, letterSpacing: "-0.04em", color: "#0c0c10" }}>{p.price}</span>
                                <span style={{ fontSize: 15, color: "#5f6663" }}>{t("perMonth")}</span>
                            </div>
                            <ul style={{ listStyle: "none", margin: "22px 0 0", padding: "20px 0 0", borderTop: "1px solid #eceeed", display: "flex", flexDirection: "column", gap: 12 }}>
                                {p.features.map((f) => (
                                    <li key={f} style={{ display: "flex", gap: 10, fontSize: 15, lineHeight: 1.5, color: "#1d2320" }}>
                                        <Check />
                                        <span>{f}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.article>
                    ))}
                </Stagger>
                <Reveal y={14} style={{ marginTop: 32 }}>
                    <h3 style={{ margin: "0 0 14px", padding: "0 4px", fontSize: 22, lineHeight: 1.2, fontWeight: 600, letterSpacing: "-0.02em", color: "#0c0c10" }}>{t("addons.title")}</h3>
                    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                        {ADDONS.map((a) => (
                            <div key={a.name} style={{ padding: "20px 20px", borderRadius: 20, background: "#f6f7f7", display: "flex", flexDirection: "column", gap: 8 }}>
                                <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 12 }}>
                                    <h4 style={{ margin: 0, fontSize: 17, fontWeight: 600, letterSpacing: "-0.02em", color: "#0c0c10" }}>{a.name}</h4>
                                    <span style={{ flex: "none", fontSize: 22, fontWeight: 600, letterSpacing: "-0.03em", color: "#0c0c10" }}>
                                        {a.price}
                                        <span style={{ fontSize: 13, fontWeight: 400, letterSpacing: 0, color: "#5f6663" }}> {t("perMonth")}</span>
                                    </span>
                                </div>
                                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: "#3f4643" }}>{a.desc}</p>
                                {a.tags.length > 0 && (
                                    <ul aria-label={t("addons.modulesLabel")} style={{ listStyle: "none", margin: "4px 0 0", padding: 0, display: "flex", flexWrap: "wrap", gap: 6 }}>
                                        {a.tags.map((tag) => (
                                            <li key={tag} style={{ padding: "5px 10px", borderRadius: 999, background: "#ffffff", border: "1px solid #e6e9e8", fontSize: 13, fontWeight: 500, color: "#245c3e" }}>
                                                {tag}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        ))}
                    </div>
                </Reveal>
                <Reveal y={14} style={{ marginTop: 24, display: "flex", justifyContent: "center" }}>
                    <Link href="/contact-us?tab=demo" className="cl-btn" style={{ minHeight: 54, display: "flex", alignItems: "center", gap: 14, padding: "6px 6px 6px 24px", borderRadius: 999, background: "#111827", color: "#ffffff", fontSize: 16, fontWeight: 600, boxShadow: "0 0 0 4px #ffffff, 0 0 0 5px #dfe3e1, 0 12px 24px rgba(17,24,39,0.2)" }}>
                        <span style={{ color: "#ffffff" }}>{tc("bookDemo")}</span>
                        <span style={{ flex: "none", width: 40, height: 40, borderRadius: 999, background: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <Arrow stroke="#111827" />
                        </span>
                    </Link>
                </Reveal>
                <p style={{ margin: "16px 4px 0", textAlign: "center", fontSize: 13, color: "#6b736f", fontStyle: "italic" }}>{t("priceNote")}</p>
            </section>

            {/* client logos */}
            <section style={{ padding: "56px 0 8px" }}>
                <Reveal y={14}>
                    <p style={{ margin: "0 0 22px", padding: "0 20px", textAlign: "center", fontSize: 15, fontWeight: 500, color: "#111114" }}>{t("trusted")}</p>
                </Reveal>
                <div style={{ overflow: "hidden", WebkitMaskImage: stripMask, maskImage: stripMask }}>
                    <div className="cl-track" style={{ display: "flex", width: "max-content" }}>
                        {ROWS.map((row, r) => (
                            <div key={r} aria-hidden={row.hidden || undefined} style={{ display: "flex", alignItems: "center", gap: 44, paddingRight: 44 }}>
                                {CLIENTS.map((c) => (
                                    <ClientChip key={c.name} client={c} size="sm" hidden={row.hidden} />
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* compare — no Reveal wrapper here: a transformed ancestor would break the sticky header row */}
            <section style={{ padding: "56px 16px 0" }}>
                <Reveal y={16}>
                    <h2 style={{ margin: "0 0 18px", padding: "0 4px", fontSize: 30, lineHeight: 1.15, fontWeight: 600, letterSpacing: "-0.03em", color: "#0c0c10" }}>{t("compare.title")}</h2>
                </Reveal>
                <div role="table" aria-label={t("compare.caption")} style={{ border: "1px solid #eceeed", borderRadius: 20, overflow: "clip", padding: "0 0 4px" }}>
                    <div role="row" className="cl-cg" style={{ position: "sticky", top: STICKY_TOP, zIndex: 2, background: "#ffffff", borderBottom: "1px solid #dfe5e1" }}>
                        {CMP_HEAD.map((h) => (
                            <div key={h.name} role="columnheader" className={h.hl ? "hl" : undefined} style={{ textAlign: "left", padding: "14px 10px" }}>
                                <span style={{ display: "block", fontSize: 14, fontWeight: 600, color: "#0c0c10" }}>{h.name}</span>
                                <span style={{ display: "block", marginTop: 4, fontSize: 22, fontWeight: 600, letterSpacing: "-0.03em", color: "#0c0c10" }}>{h.price}</span>
                                <span style={{ display: "block", fontSize: 11, color: "#5f6663" }}>{t("perMonth")}</span>
                            </div>
                        ))}
                    </div>
                    <div style={{ padding: "0 8px" }}>
                        {CMP_ROWS.map((row) => (
                            <div key={row.label} role="rowgroup">
                                <div role="row">
                                    <div role="rowheader" style={{ padding: "14px 4px 2px", fontSize: 14, fontWeight: 600, color: "#0c0c10" }}>
                                        {row.label}
                                    </div>
                                </div>
                                <div role="row" className="cl-cg" style={{ borderBottom: "1px solid #eceeed" }}>
                                    {row.cells.map((c, i) => (
                                        <span key={i} role="cell" className={i === HL_INDEX ? "hl" : undefined}>
                                            {c}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* faq */}
            <section className="cl-m" style={{ padding: "56px 16px 0", display: "flex", flexDirection: "column", gap: 18 }}>
                <Reveal y={16}>
                    <h2 style={{ padding: "0 4px" }}>{t("faq.title")}</h2>
                </Reveal>
                <Stagger style={{ display: "flex", flexDirection: "column", gap: 10 }} stagger={0.06}>
                    {QA.map(([q, a], i) => (
                        <FaqItem key={q} q={q} a={a} id={`${baseId}-pgfaq-${i}`} open={i === open} onToggle={() => setOpen(i === open ? -1 : i)} />
                    ))}
                </Stagger>
            </section>

            {/* closing cta */}
            <section style={{ padding: "40px 16px 56px" }}>
                <Reveal y={18} style={{ padding: "28px 22px", borderRadius: 22, background: "#111827", display: "flex", flexDirection: "column", gap: 12 }}>
                    <h2 style={{ margin: 0, fontSize: 26, lineHeight: 1.18, fontWeight: 600, letterSpacing: "-0.03em", color: "#ffffff" }}>{t("closing.title")}</h2>
                    <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "rgba(255,255,255,0.75)" }}>{t("closing.lead")}</p>
                    <Link href="/contact-us?tab=demo" className="cl-btn" style={{ marginTop: 8, minHeight: 54, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "6px 6px 6px 22px", borderRadius: 999, background: "#ffffff", color: "#111827", fontSize: 16, fontWeight: 600 }}>
                        <span style={{ color: "#111827" }}>{t("closing.button")}</span>
                        <span style={{ flex: "none", width: 40, height: 40, borderRadius: 999, background: "#317a51", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <Arrow stroke="#ffffff" />
                        </span>
                    </Link>
                </Reveal>
            </section>
        </div>
    );
}
