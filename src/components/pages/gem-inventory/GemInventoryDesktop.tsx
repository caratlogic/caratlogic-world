"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { EASE, Reveal, Stagger, itemVariants, REVEAL_VIEWPORT } from "@/components/landing/motion";
import "./gem-inventory.css";

/* Design source: GemInventoryPage.dc.html (1440 artboard). NAV + FOOTER are rendered by the root layout. */

type Sec = { id: string; title: string; body: string[]; note?: string };

/** Section anchors for the table of contents; labels are `gemInventory.toc.items` (same order). */
const TOC_HREFS: string[] = ["#records", "#personalise", "#types", "#certificates", "#pricing", "#locations", "#types", "#layouts", "#rough", "#purchasing", "#faqs"];

/** Section order; copy is the same-index entry of `gemInventory.sections`. */
const SECTION_IDS = ["records", "personalise", "types", "certificates", "pricing", "locations", "layouts", "rough", "purchasing"] as const;

const ID_PREFIX = "pggem";
/** Distance from the viewport top at which a section counts as "current" for the table of contents. */
const SPY_OFFSET = 160;

/** Index of the first TOC link pointing at the section currently being read. */
function useActiveToc(hrefs: string[]) {
    const [active, setActive] = useState(0);
    useEffect(() => {
        const ids = Array.from(new Set(hrefs.map((h) => h.slice(1))));
        let raf = 0;
        const update = () => {
            raf = 0;
            let current = ids[0];
            for (const id of ids) {
                const el = document.getElementById(id);
                if (el && el.getBoundingClientRect().top <= SPY_OFFSET) current = id;
            }
            const idx = hrefs.indexOf(`#${current}`);
            setActive(idx < 0 ? 0 : idx);
        };
        const onScroll = () => {
            if (!raf) raf = requestAnimationFrame(update);
        };
        update();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
            if (raf) cancelAnimationFrame(raf);
        };
    }, [hrefs]);
    return active;
}

function SectionReveal({ id, style, children }: { id?: string; style: CSSProperties; children: ReactNode }) {
    const reduce = useReducedMotion();
    return (
        <motion.section
            id={id}
            className="cl-sec"
            style={style}
            initial={reduce ? false : { opacity: 0, y: 0 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.7, ease: EASE }}
        >
            {children}
        </motion.section>
    );
}

function Note({ text }: { text: string }) {
    return (
        <div style={{ display: "flex", gap: 14, padding: "18px 20px", borderRadius: 16, background: "#f6f7f7", border: "1px solid #eceeed" }}>
            <span style={{ flex: "none", width: 4, borderRadius: 999, background: "#317a51" }} />
            <p style={{ fontSize: 16, color: "#2b302e" }}>{text}</p>
        </div>
    );
}

function FaqItem({ q, a, open, onToggle, id }: { q: string; a: string; open: boolean; onToggle: () => void; id: string }) {
    const reduce = useReducedMotion();
    const t = reduce ? { duration: 0 } : { duration: 0.35, ease: EASE };
    return (
        <motion.div
            variants={itemVariants}
            style={{
                borderRadius: 18,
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
                style={{ width: "100%", minHeight: 64, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 18, padding: "16px 20px", border: "none", background: "transparent", cursor: "pointer", fontFamily: "inherit", textAlign: "left" }}
            >
                <span style={{ fontSize: 17, fontWeight: 500, lineHeight: 1.4, color: "#0c0c10" }}>{q}</span>
                <motion.span
                    initial={false}
                    animate={{ backgroundColor: open ? "#111827" : "#f1f3f2" }}
                    transition={reduce ? { duration: 0 } : { duration: 0.2 }}
                    style={{ flex: "none", width: 30, height: 30, borderRadius: 999, display: "flex", alignItems: "center", justifyContent: "center" }}
                >
                    <motion.svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                        aria-hidden="true"
                        initial={false}
                        animate={{ rotate: open ? 180 : 0, stroke: open ? "#ffffff" : "#111827" }}
                        transition={t}
                    >
                        <path d="M5 12h14" />
                        <motion.path
                            d="M12 5v14"
                            initial={false}
                            animate={{ rotate: open ? 90 : 0, opacity: open ? 0 : 1 }}
                            transition={t}
                            style={{ transformOrigin: "center", transformBox: "fill-box" }}
                        />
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
                        <p style={{ margin: 0, padding: "0 20px 20px", fontSize: 16, lineHeight: 1.7, color: "#5f6663" }}>{a}</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

export function GemInventoryDesktop() {
    const t = useTranslations("gemInventory");
    const tc = useTranslations("common.cta");
    const sections = t.raw("sections") as Omit<Sec, "id">[];
    const SECTIONS: Sec[] = SECTION_IDS.map((id, i) => ({ id, ...sections[i] }));
    const EXAMPLE = { title: t("example.title"), body: t.raw("example.body") as string[] };
    const QA = t.raw("faq.items") as [string, string][];
    const tocItems = t.raw("toc.items") as string[];
    const [open, setOpen] = useState(0);
    const active = useActiveToc(TOC_HREFS);
    const reduce = useReducedMotion();

    return (
        <div className="pg-gem" style={{ color: "#111114", background: "#ffffff" }}>
            {/* ============ PAGE HEADER ============ */}
            <section style={{ padding: "96px 24px 96px" }}>
                <div style={{ maxWidth: 920, margin: "0 auto", textAlign: "center" }}>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
                        <Reveal>
                            <h1 style={{ margin: 0, fontSize: 56, lineHeight: 1.06, fontWeight: 600, letterSpacing: "-0.04em", color: "#0c0c10" }}>{t("hero.title")}</h1>
                        </Reveal>
                        <Reveal delay={0.08}>
                            <p style={{ margin: 0, fontSize: 19, lineHeight: 1.6, color: "#5f6663" }}>
                                {t("hero.lead")}
                            </p>
                        </Reveal>
                        <Reveal delay={0.16} style={{ alignSelf: "center", marginTop: 8 }}>
                            <Link
                                href="/contact-us?tab=demo"
                                className="cl-btn"
                                style={{ display: "flex", alignItems: "center", gap: 14, padding: "8px 8px 8px 26px", borderRadius: 999, background: "linear-gradient(90deg, #245c3e 0%, #317a51 55%, #3f9463 100%)", color: "#ffffff", fontSize: 17, fontWeight: 600, boxShadow: "0 0 0 5px #ffffff, 0 0 0 6px #cfe8d0, 0 12px 28px rgba(44,111,75,0.3)" }}
                            >
                                <span style={{ color: "#ffffff" }}>{tc("bookDemo")}</span>
                                <span style={{ width: 40, height: 40, borderRadius: 999, background: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#245c3e" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M5 12h14" />
                                        <path d="m13 6 6 6-6 6" />
                                    </svg>
                                </span>
                            </Link>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* ============ MAIN CONTENT ============ */}
            <div style={{ padding: "0 24px 104px" }}>
                <div className="cl-dbody" style={{ maxWidth: 1200, margin: "0 auto" }}>
                    {/* sticky offset clears the fixed site header (design: 24px under a non-fixed header) */}
                    <aside className="cl-tocwrap" style={{ position: "sticky", top: 112 }}>
                        <Reveal y={16}>
                            <span style={{ display: "block", padding: "0 16px 12px", fontSize: 13, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#6b736f" }}>{t("toc.label")}</span>
                            <nav className="cl-toc" aria-label={t("toc.label")} style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                                {TOC_HREFS.map((href, i) => (
                                    <a key={`${href}-${i}`} href={href} className={i === active ? "on" : undefined} aria-current={i === active ? "location" : undefined}>
                                        {i === active && (
                                            <motion.span
                                                layoutId={`${ID_PREFIX}-toc-pill`}
                                                className="cl-toc-pill"
                                                transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 }}
                                            />
                                        )}
                                        <span className="cl-toc-lbl">{tocItems[i]}</span>
                                    </a>
                                ))}
                            </nav>
                        </Reveal>
                    </aside>

                    <div style={{ display: "flex", flexDirection: "column", maxWidth: 820 }}>
                        {SECTIONS.map((s, i) => (
                            <SectionReveal
                                key={s.id}
                                id={s.id}
                                style={
                                    i === 0
                                        ? { display: "flex", flexDirection: "column", gap: 18, paddingTop: 0 }
                                        : { display: "flex", flexDirection: "column", gap: 18, paddingTop: 56, borderTop: "1px solid #eceeed", marginTop: 56 }
                                }
                            >
                                <h2>{s.title}</h2>
                                {s.body.map((p) => (
                                    <p key={p.slice(0, 32)}>{p}</p>
                                ))}
                                {s.note && <Note text={s.note} />}
                            </SectionReveal>
                        ))}

                        <SectionReveal style={{ marginTop: 56, display: "flex", flexDirection: "column", gap: 16, padding: 32, borderRadius: 22, background: "#111827", color: "#ffffff" }}>
                            <span style={{ alignSelf: "flex-start", padding: "5px 12px", borderRadius: 999, background: "rgba(143,224,165,0.16)", color: "#8fe0a5", fontSize: 12, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" }}>{t("example.badge")}</span>
                            <h2 style={{ color: "#ffffff", fontSize: 28 }}>{EXAMPLE.title}</h2>
                            {EXAMPLE.body.map((p) => (
                                <p key={p.slice(0, 32)} style={{ color: "rgba(255,255,255,0.8)" }}>
                                    {p}
                                </p>
                            ))}
                        </SectionReveal>

                        <SectionReveal id="faqs" style={{ marginTop: 56, paddingTop: 56, borderTop: "1px solid #eceeed", display: "flex", flexDirection: "column", gap: 22 }}>
                            <h2>{t("faq.title")}</h2>
                            <Stagger style={{ display: "flex", flexDirection: "column", gap: 12 }} stagger={0.06}>
                                {QA.map(([q, a], i) => (
                                    <FaqItem key={q} q={q} a={a} id={`${ID_PREFIX}-faq-${i}`} open={i === open} onToggle={() => setOpen(i === open ? -1 : i)} />
                                ))}
                            </Stagger>
                        </SectionReveal>
                    </div>
                </div>
            </div>
        </div>
    );
}
