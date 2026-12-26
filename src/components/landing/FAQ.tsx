"use client";

import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform, type Variants } from "motion/react";
import { useId, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { EASE, Reveal } from "./motion";
import { ScrubHeading, spotlightMove } from "./section2-fx";
import "./faq.css";

/* Questions slide in from the right one after another; an opened answer un-blurs line by line. */
const listVariants: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
const qVariants: Variants = {
    hidden: { opacity: 0, x: 40, filter: "blur(4px)" },
    show: { opacity: 1, x: 0, filter: "blur(0px)", transition: { duration: 0.6, ease: EASE } },
};

function FaqItem({ q, a, open, onToggle, id, n }: { q: string; a: string; open: boolean; onToggle: () => void; id: string; n: number }) {
    const reduce = useReducedMotion();
    const t = reduce ? { duration: 0 } : { duration: 0.35, ease: EASE };

    return (
        <motion.div
            className={open ? "cl-q cl-q-open" : "cl-q"}
            variants={qVariants}
            style={{
                position: "relative",
                overflow: "hidden",
                borderRadius: 18,
                background: "#ffffff",
                border: `1px solid ${open ? "#d5dcd8" : "#e6e9e8"}`,
                boxShadow: open ? "0 14px 30px rgba(16,24,20,0.07)" : undefined,
                transition: "border-color .2s ease",
            }}
        >
            <button
                type="button"
                onClick={onToggle}
                aria-expanded={open}
                aria-controls={`${id}-panel`}
                id={`${id}-btn`}
                style={{ width: "100%", minHeight: 68, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 18, padding: "18px 22px", border: "none", background: "transparent", cursor: "pointer", fontFamily: "inherit", textAlign: "left" }}
            >
                <span className="faq-q" style={{ display: "flex", alignItems: "baseline", gap: 14, fontSize: 17, fontWeight: 500, lineHeight: 1.4, color: "#0c0c10" }}>
                    <span aria-hidden="true" style={{ flex: "none", fontSize: 12, fontWeight: 600, color: open ? "#317a51" : "#a3aba7", fontVariantNumeric: "tabular-nums", transition: "color .25s ease" }}>
                        {String(n).padStart(2, "0")}
                    </span>
                    {q}
                </span>
                <motion.span
                    initial={false}
                    animate={{ backgroundColor: open ? "#245c3e" : "#eef6f0" }}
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
                        animate={{ rotate: open ? 180 : 0, stroke: open ? "#ffffff" : "#245c3e" }}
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
            {/* green accent that grows down the left edge of the open question */}
            <motion.span
                aria-hidden="true"
                initial={false}
                animate={{ scaleY: open ? 1 : 0 }}
                transition={t}
                style={{ position: "absolute", left: 0, top: 14, bottom: 14, width: 3, borderRadius: 3, background: "linear-gradient(180deg, #7fc88f, #317a51)", transformOrigin: "50% 0%" }}
            />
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
                        <motion.p
                            initial={reduce ? false : { opacity: 0, y: 8, filter: "blur(6px)" }}
                            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            transition={{ duration: 0.45, ease: EASE, delay: 0.08 }}
                            style={{ margin: 0, padding: "0 22px 22px 52px", maxWidth: 600, fontSize: 15, lineHeight: 1.65, color: "#5f6663" }}
                        >
                            {a}
                        </motion.p>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

export function FAQ() {
    const t = useTranslations("home.faq");
    const th = useTranslations("home.hero");
    const tc = useTranslations("common.cta");
    const QA = t.raw("items") as [string, string][];
    const [open, setOpen] = useState(0);
    const baseId = useId();
    const reduce = useReducedMotion();

    // The phone rises out of the bottom of the card as it scrolls up, and its screen scrolls slowly.
    const panelRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({ target: panelRef, offset: ["start end", "end end"] });
    const p = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });
    const phoneY = useTransform(p, [0, 1], [140, 0]);
    const phoneRotate = useTransform(p, [0, 1], [-6, 0]);
    const screenY = useTransform(p, [0.35, 1], [0, -190]);

    return (
        <div className="lp-faq" style={{ color: "#111114", background: "#ffffff", padding: "24px 12px 40px", boxSizing: "border-box" }}>
            <section ref={panelRef} className="faq-panel" onPointerMove={spotlightMove} style={{ position: "relative", maxWidth: 1180, margin: "0 auto", borderRadius: 32, background: "#f6f7f7", border: "1px solid #eceeed", overflow: "hidden", boxSizing: "border-box" }}>
                <div className="cl-faq" style={{ position: "relative", padding: "72px 40px 0" }}>
                    {/* left */}
                    <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                        <ScrubHeading text={t("title")} accent={t("titleAccent")} style={{ margin: 0, fontSize: "clamp(34px, 4vw, 54px)", lineHeight: 1.05, fontWeight: 600, letterSpacing: "-0.04em", color: "#0c0c10" }} />
                        <Reveal delay={0.08}>
                            <p style={{ margin: 0, maxWidth: 440, fontSize: 18, lineHeight: 1.6, color: "#5f6663" }}>
                                {t("lead")}
                            </p>
                        </Reveal>

                        <Reveal delay={0.16} style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: 440, padding: "20px 22px", borderRadius: 18, background: "#ffffff", border: "1px solid #e6e9e8" }}>
                            <span style={{ fontSize: 16, fontWeight: 600, color: "#0c0c10" }}>{t("helpTitle")}</span>
                            <span style={{ fontSize: 14, lineHeight: 1.55, color: "#5f6663" }}>{t("helpText")}</span>
                            <Link href="/contact-us?tab=demo" style={{ alignSelf: "flex-start", marginTop: 4, display: "flex", alignItems: "center", gap: 12, padding: "5px 5px 5px 18px", borderRadius: 999, background: "linear-gradient(90deg, #245c3e 0%, #317a51 55%, #3f9463 100%)", color: "#ffffff", fontSize: 15, fontWeight: 600, boxShadow: "0 8px 18px rgba(44,111,75,0.25)" }}>
                                <span style={{ color: "#ffffff" }}>{tc("bookDemoTitle")}</span>
                                <span style={{ width: 32, height: 32, borderRadius: 999, background: "rgba(255,255,255,0.18)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M5 12h14" />
                                        <path d="m13 6 6 6-6 6" />
                                    </svg>
                                </span>
                            </Link>
                        </Reveal>

                        {/* phone */}
                        <motion.div className="cl-phonewrap" style={{ display: "flex", justifyContent: "center", marginTop: 18, y: reduce ? 0 : phoneY, rotate: reduce ? 0 : phoneRotate, transformOrigin: "50% 100%" }}>
                            <div style={{ width: 312, height: 470, padding: "12px 12px 0", borderRadius: "52px 52px 0 0", background: "linear-gradient(160deg, #2a2e2c 0%, #0c0f0e 100%)", boxShadow: "inset 0 0 0 2px #3a3f3c, 0 30px 60px rgba(16,24,20,0.25)", boxSizing: "border-box", position: "relative" }}>
                                <span aria-hidden="true" style={{ position: "absolute", left: -3, top: 120, width: 3, height: 54, borderRadius: "2px 0 0 2px", background: "#2a2e2c" }} />
                                <span aria-hidden="true" style={{ position: "absolute", right: -3, top: 150, width: 3, height: 80, borderRadius: "0 2px 2px 0", background: "#2a2e2c" }} />
                                <div style={{ position: "relative", height: "100%", borderRadius: "40px 40px 0 0", overflow: "hidden", background: "#ffffff" }}>
                                    <div style={{ position: "relative", height: 44, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 26px", fontSize: 13, fontWeight: 600, color: "#0c0c10", background: "#ffffff" }}>
                                        <span>9:41</span>
                                        <span aria-hidden="true" style={{ position: "absolute", left: "50%", top: 10, transform: "translateX(-50%)", width: 96, height: 26, borderRadius: 999, background: "#0c0f0e" }} />
                                        <span aria-hidden="true" style={{ display: "flex", alignItems: "center", gap: 5 }}>
                                            <svg width="16" height="11" viewBox="0 0 16 11" fill="#0c0c10">
                                                <rect x="0" y="7" width="3" height="4" rx="1" />
                                                <rect x="4.3" y="5" width="3" height="6" rx="1" />
                                                <rect x="8.6" y="2.5" width="3" height="8.5" rx="1" />
                                                <rect x="12.9" y="0" width="3" height="11" rx="1" />
                                            </svg>
                                            <svg width="22" height="11" viewBox="0 0 22 11" fill="none">
                                                <rect x="0.5" y="0.5" width="18" height="10" rx="3" stroke="#0c0c10" />
                                                <rect x="2" y="2" width="13" height="7" rx="1.6" fill="#0c0c10" />
                                                <rect x="19.5" y="3.5" width="1.8" height="4" rx="0.9" fill="#0c0c10" />
                                            </svg>
                                        </span>
                                    </div>
                                    { }
                                    <motion.img
                                        src="/design/dd0c33c162c5ffcd836fd0c11b18e95c.webp" width={280} height={602} loading="lazy"
                                        alt={th("phoneAlt")}
                                        style={{ display: "block", width: "calc(100% + 4px)", marginLeft: -2, height: "auto", y: reduce ? 0 : screenY }}
                                    />
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* right: accordion */}
                    <motion.div style={{ display: "flex", flexDirection: "column", gap: 14, paddingBottom: 72 }} variants={listVariants} initial={reduce ? false : "hidden"} whileInView="show" viewport={{ once: true, amount: 0.15 }}>
                        {QA.map(([q, a], i) => (
                            <FaqItem key={q} q={q} a={a} n={i + 1} id={`${baseId}-${i}`} open={i === open} onToggle={() => setOpen(i === open ? -1 : i)} />
                        ))}
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
