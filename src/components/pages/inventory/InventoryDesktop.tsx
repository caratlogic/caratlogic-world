"use client";

import { useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { EASE, Reveal, Stagger, StaggerItem, itemVariants } from "@/components/landing/motion";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { MotionLink } from "@/i18n/MotionLink";
import { VideoSlot } from "@/components/site/VideoSlot";
import { BLOCKS, DIAMOND_SHOT, GEM_SHOT, INVOICING_HREF, MEMO_ICONS, TALLY, TALLY_ROWS, type Block, type BlockCopy, type BlockKey, type MemoCardCopy, type TallyRowCopy, type TextCard } from "./data";
import "./inventory.css";

/* ---------- shared bits ---------- */

function Arrow({ size, stroke, width }: { size: number; stroke: string; width: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14" />
            <path d="m13 6 6 6-6 6" />
        </svg>
    );
}

function Icon({ size, stroke, width, children }: { size: number; stroke: string; width: number; children: ReactNode }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {children}
        </svg>
    );
}

const callout: CSSProperties = { position: "absolute", zIndex: 3, display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", borderRadius: 14, background: "#ffffff", border: "1px solid #e3e9e5", boxShadow: "0 16px 36px rgba(16,40,28,0.18)" };
const visPanel: CSSProperties = { position: "relative", padding: 28, borderRadius: 28, background: "#f4f5f5", border: "1px solid #e7e9e8", boxSizing: "border-box" };
const visCard: CSSProperties = { borderRadius: 18, background: "#ffffff", border: "1px solid #e3e6e5", boxShadow: "0 24px 50px rgba(16,24,20,0.12)", display: "flex", flexDirection: "column" };

function Callout({ pos, bg, label, value, children }: { pos: CSSProperties; bg: string; label: string; value: string; children: ReactNode }) {
    return (
        <div className="cl-call cl-bob" aria-hidden="true" style={{ ...callout, ...pos }}>
            <span style={{ width: 32, height: 32, borderRadius: 9, background: bg, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon size={16} stroke="#ffffff" width={2.2}>
                    {children}
                </Icon>
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: 1 }}>
                <span style={{ fontSize: 11, color: "#5b6360" }}>{label}</span>
                <span style={{ fontSize: 14, fontWeight: 700, color: "#0c0c10" }}>{value}</span>
            </span>
        </div>
    );
}

/** Progress bar that fills once its track scrolls into view (observe the track, not the zero-width fill). */
function GrowBar({ pct, track, fill }: { pct: number; track: CSSProperties; fill: CSSProperties }) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, amount: 0.8 });
    const reduce = useReducedMotion();
    return (
        <span ref={ref} style={track}>
            <motion.span
                style={fill}
                initial={reduce ? false : { width: "0%" }}
                animate={reduce || inView ? { width: `${pct}%` } : { width: "0%" }}
                transition={{ duration: 1.2, ease: EASE, delay: 0.2 }}
            />
        </span>
    );
}

/* ---------- hero ---------- */

function Hero() {
    const reduce = useReducedMotion();
    const t = useTranslations("inventory.hero");
    const tc = useTranslations("common.cta");
    const rise = (i: number) => (reduce ? {} : { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, ease: EASE, delay: 0.05 + i * 0.1 } });
    const pill: CSSProperties = { display: "flex", alignItems: "center", gap: 16, padding: "10px 10px 10px 30px", borderRadius: 999, color: "#ffffff", fontSize: 19, fontWeight: 600 };
    const knob: CSSProperties = { width: 44, height: 44, borderRadius: 999, background: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center" };

    return (
        <section style={{ position: "relative", padding: "104px 24px 96px", overflowX: "clip" }}>
            <div style={{ position: "relative", maxWidth: 1200, margin: "0 auto", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 24 }}>
                <motion.h1 {...rise(0)} style={{ margin: 0, fontSize: "clamp(48px, 5.6vw, 80px)", lineHeight: 1.04, fontWeight: 600, letterSpacing: "-0.045em", color: "#0c0c10" }}>
                    <span style={{ whiteSpace: "nowrap" }}>{t("title")}</span>
                    <br />
                    <span style={{ color: "#6b6b75" }}>{t("titleMuted")}</span>
                </motion.h1>
                <motion.p {...rise(1)} style={{ margin: 0, maxWidth: 720, fontSize: 24, lineHeight: 1.45, letterSpacing: "-0.01em", color: "#6b6b75" }}>
                    {t.rich("lead", { dark: (c) => <span style={{ color: "#111114" }}>{c}</span> })}
                </motion.p>
                <motion.div {...rise(2)} style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 20, marginTop: 12 }}>
                    <Link href="/contact-us?tab=demo" className="cl-btn" style={{ ...pill, background: "linear-gradient(90deg, #245c3e 0%, #317a51 55%, #3f9463 100%)", boxShadow: "0 0 0 5px #ffffff, 0 0 0 6px #cfe8d0, 0 12px 28px rgba(44,111,75,0.3)" }}>
                        <span style={{ color: "#ffffff" }}>{tc("bookDemoTitle")}</span>
                        <span style={knob}>
                            <Arrow size={18} stroke="#245c3e" width={2.2} />
                        </span>
                    </Link>
                    <a href="#features" className="cl-btn" style={{ ...pill, background: "#111827", boxShadow: "0 0 0 5px #ffffff, 0 0 0 6px #e0e0e8, 0 12px 28px rgba(0,0,0,0.2)" }}>
                        <span style={{ color: "#ffffff" }}>{tc("exploreFeatures")}</span>
                        <span style={knob}>
                            <Arrow size={18} stroke="#111827" width={2.2} />
                        </span>
                    </a>
                </motion.div>
                <motion.ul {...rise(3)} aria-label={t("audienceLabel")} style={{ listStyle: "none", margin: "14px 0 0", padding: 0, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "10px 28px" }}>
                    {(t.raw("audience") as string[]).map((a) => (
                        <li key={a} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 15, fontWeight: 500, color: "#3a403d" }}>
                            <span style={{ width: 20, height: 20, borderRadius: 999, background: "#e3f1e7", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                <Icon size={11} stroke="#245c3e" width={3}>
                                    <path d="m5 12 5 5L20 7" />
                                </Icon>
                            </span>
                            {a}
                        </li>
                    ))}
                </motion.ul>
            </div>

            {/* product video (full width) */}
            <motion.div
                style={{ margin: "72px -24px 0" }}
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.45 }}
            >
                <VideoSlot video="inventory" ambient />
            </motion.div>
        </section>
    );
}

/* ---------- one inventory: feature cards ---------- */

/** Card layout and icons; title / desc are `inventory.overview.cards` (same order). */
const CARDS: { span: "cl-top" | "cl-wide"; icon: ReactNode }[] = [
    { span: "cl-top", icon: (<><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /><path d="M8.5 9.5h5l1 1.5-3.5 3.5L7.5 11z" /></>) },
    { span: "cl-top", icon: (<><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5" /><path d="M9 13h6" /><path d="M9 17h4" /></>) },
    { span: "cl-top", icon: (<><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7" /><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7" /></>) },
    { span: "cl-wide", icon: (<><path d="M3 3v18h18" /><path d="M7 15l4-4 3 3 5-6" /></>) },
    { span: "cl-wide", icon: (<><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><rect x="9" y="10" width="6" height="5" rx="1" /><path d="M10.5 10V8.5a1.5 1.5 0 0 1 3 0V10" /></>) },
];

const dotSm: CSSProperties = { width: 4, height: 4, borderRadius: 999, background: "#d3d8d6" };

function OneInventory() {
    const t = useTranslations("inventory.overview");
    const copy = t.raw("cards") as TextCard[];
    return (
        <section id="features" style={{ padding: "112px 24px 120px", background: "#ffffff" }}>
            <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", flexDirection: "column", gap: 48 }}>
                <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
                    <Reveal as="span" style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "6px 14px", borderRadius: 999, fontSize: 13, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#111114", border: "2px solid transparent", background: "linear-gradient(#ffffff, #ffffff) padding-box, linear-gradient(90deg, #2c6f4b, #7fc88f, #36823a, #317a51) border-box" }}>
                        {t("kicker")}
                    </Reveal>
                    <Reveal delay={0.05}>
                        <h2 style={{ margin: 0, fontSize: "clamp(40px, 4.2vw, 60px)", lineHeight: 1.05, fontWeight: 600, letterSpacing: "-0.045em", color: "#0c0c10" }}>{t("title")}</h2>
                    </Reveal>
                    <Reveal delay={0.1} style={{ maxWidth: 760 }}>
                        <p style={{ margin: 0, fontSize: 19, lineHeight: 1.55, color: "#5f6663" }}>
                            {t("lead")}
                        </p>
                    </Reveal>
                </div>
                <Stagger className="cl-feat" stagger={0.08}>
                    {CARDS.map((c, i) => (
                        <StaggerItem key={i} className={c.span} style={{ display: "flex" }}>
                            <article className="cl-card" style={{ flex: 1, position: "relative", overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 40, minHeight: 240, padding: 28, borderRadius: 22, background: "#ffffff", border: "1px solid #e6e9e8", boxShadow: "0 1px 2px rgba(16,24,20,0.04), 0 14px 32px rgba(16,24,20,0.06)", boxSizing: "border-box" }}>
                                <span style={{ width: 54, height: 54, borderRadius: 14, background: "#f5f6f6", border: "1px solid #e6e9e8", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                    <Icon size={24} stroke="#317a51" width={2}>
                                        {c.icon}
                                    </Icon>
                                </span>
                                <div style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: 520 }}>
                                    <h3 style={{ margin: 0, fontSize: 22, lineHeight: 1.25, fontWeight: 600, letterSpacing: "-0.02em", color: "#0c0c10" }}>{copy[i].title}</h3>
                                    <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "#5f6663" }}>{copy[i].desc}</p>
                                </div>
                                <span aria-hidden="true" style={{ position: "absolute", right: 22, bottom: 22, display: "flex", gap: 6 }}>
                                    <span style={dotSm} />
                                    <span style={dotSm} />
                                    <span style={{ ...dotSm, background: "#317a51" }} />
                                </span>
                            </article>
                        </StaggerItem>
                    ))}
                </Stagger>
            </div>
        </section>
    );
}

/* ---------- feature rows ---------- */

function TextColumn({ block }: { block: Block }) {
    const t = useTranslations("inventory");
    const tc = useTranslations("common.cta");
    const k = block.key;
    const copy: BlockCopy = { tag: t(`blocks.${k}.tag`), title: t(`blocks.${k}.title`), intro: t(`blocks.${k}.intro`), bullets: t.raw(`blocks.${k}.bullets`) as TextCard[] };
    const n = copy.bullets.length;
    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <Reveal as="span" style={{ alignSelf: "flex-start", padding: "6px 14px", borderRadius: 999, border: "1px solid rgba(49,122,81,0.35)", background: "#eef6f0", fontSize: 13, fontWeight: 600, color: "#245c3e" }}>
                {copy.tag}
            </Reveal>
            <Reveal delay={0.05}>
                <h2 style={{ margin: 0, fontSize: "clamp(34px, 3.4vw, 48px)", lineHeight: 1.08, fontWeight: 600, letterSpacing: "-0.035em", color: "#0c0c10" }}>{copy.title}</h2>
            </Reveal>
            <Reveal delay={0.1}>
                <p style={{ margin: 0, fontSize: 17, lineHeight: 1.6, color: "#5f6663" }}>{copy.intro}</p>
            </Reveal>
            <Stagger style={{ display: "flex", flexDirection: "column", marginTop: 12 }} stagger={0.12}>
                {copy.bullets.map((b, i) => (
                    <StaggerItem key={i} style={{ display: "flex", gap: 18, padding: i === n - 1 ? "4px 0 6px 22px" : "4px 0 26px 22px", borderLeft: `2px solid ${i === 0 ? "#317a51" : "#dfe7e2"}` }}>
                        <span style={{ flex: "none", width: 44, height: 44, borderRadius: 12, background: i === 0 ? "#e3f1e7" : "#f1f5f2", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <Icon size={22} stroke="#2c6f4b" width={2}>
                                {block.icons[i]}
                            </Icon>
                        </span>
                        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                            <h3 style={{ margin: 0, fontSize: 21, fontWeight: 600, color: "#0c0c10" }}>{b.title}</h3>
                            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "#5f6663" }}>{b.desc}</p>
                        </div>
                    </StaggerItem>
                ))}
            </Stagger>
            {block.href.startsWith("/") ? (
                <Link href={block.href} className="cl-tl" style={{ alignSelf: "flex-start", marginTop: 8 }}>
                    {tc("viewDetails")} <span aria-hidden="true">→</span>
                </Link>
            ) : (
                <a href={block.href} className="cl-tl" style={{ alignSelf: "flex-start", marginTop: 8 }}>
                    {tc("viewDetails")} <span aria-hidden="true">→</span>
                </a>
            )}
        </div>
    );
}

function ScreenFrame({ src, alt }: { src: string; alt: string }) {
    return (
        <div style={{ borderRadius: 18, padding: 8, background: "#ffffff", border: "1px solid #e3e6e5", boxShadow: "0 24px 50px rgba(16,24,20,0.14)" }}>
            <div style={{ height: 440, borderRadius: 12, overflow: "hidden" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={alt} style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "left top" }} />
            </div>
        </div>
    );
}

function TallyCard() {
    const t = useTranslations("inventory.tally");
    const stats = t.raw("stats") as string[];
    const rows = t.raw("rows") as TallyRowCopy[];
    return (
        <div style={{ ...visCard, padding: 22, gap: 18 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    <span style={{ fontSize: 17, fontWeight: 600, color: "#0c0c10" }}>{t("title")}</span>
                    <span style={{ fontSize: 13, color: "#6b736f" }}>{t("subtitle")}</span>
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 12px", borderRadius: 999, background: "#eef6f0", color: "#245c3e", fontSize: 12, fontWeight: 600 }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#245c3e" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                        <path d="M4 7V5a1 1 0 0 1 1-1h2" />
                        <path d="M17 4h2a1 1 0 0 1 1 1v2" />
                        <path d="M20 17v2a1 1 0 0 1-1 1h-2" />
                        <path d="M7 20H5a1 1 0 0 1-1-1v-2" />
                        <path d="M8 8v8M11 8v8M14 8v8M17 8v8" />
                    </svg>
                    {t("scanner")}
                </span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0,1fr))", gap: 10 }}>
                {TALLY.map((s, i) => (
                    <div key={i} style={{ padding: 14, borderRadius: 14, background: "#f6f7f7", display: "flex", flexDirection: "column", gap: 4 }}>
                        <span style={{ fontSize: 12, color: "#5f6663" }}>{stats[i]}</span>
                        <span style={s.numStyle}>{s.value}</span>
                    </div>
                ))}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <span style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#5f6663" }}>
                    <span>{t("progress")}</span>
                    <span style={{ fontWeight: 600, color: "#0c0c10" }}>94%</span>
                </span>
                <GrowBar pct={94} track={{ height: 8, borderRadius: 999, background: "#e7ece9", overflow: "hidden", display: "flex" }} fill={{ background: "#317a51", borderRadius: 999 }} />
            </div>
            <div style={{ border: "1px solid #eceeed", borderRadius: 12, overflow: "hidden", fontSize: 13 }}>
                {TALLY_ROWS.map((r, i) => (
                    <div key={r.id + i} style={{ display: "grid", gridTemplateColumns: "1fr 1fr auto", gap: 10, alignItems: "center", padding: "11px 14px", borderTop: "1px solid #f0f2f1" }}>
                        <span style={{ fontWeight: 600, color: "#1d2320" }}>{r.id}</span>
                        <span style={{ color: "#5f6663" }}>{rows[i].loc}</span>
                        <span style={r.style}>{rows[i].status}</span>
                    </div>
                ))}
            </div>
            <div style={{ display: "flex", gap: 8 }}>
                {(t.raw("actions") as string[]).map((l) => (
                    <span key={l} style={{ padding: "7px 12px", borderRadius: 10, border: "1px solid #e3e6e5", fontSize: 12, fontWeight: 600, color: "#3a403d" }}>
                        {l}
                    </span>
                ))}
            </div>
        </div>
    );
}

function Visual({ k }: { k: BlockKey }) {
    const t = useTranslations("inventory.visuals");
    switch (k) {
        case "diamond":
            return (
                <>
                    <ScreenFrame src={DIAMOND_SHOT} alt={t("diamondAlt")} />
                    <Callout pos={{ left: -28, bottom: 56 }} bg="#317a51" label={t("certificate")} value={t("certificateValue")}>
                        <circle cx="12" cy="9" r="5" />
                        <path d="m9 13-2 8 5-3 5 3-2-8" />
                    </Callout>
                    <Callout pos={{ right: -24, top: 64 }} bg="#111827" label={t("csvImport")} value={t("csvImportValue")}>
                        <path d="M12 15V3" />
                        <path d="m7 8 5-5 5 5" />
                        <path d="M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4" />
                    </Callout>
                </>
            );
        case "gem":
            return (
                <>
                    <ScreenFrame src={GEM_SHOT} alt={t("gemAlt")} />
                    <Callout pos={{ right: -24, bottom: 60 }} bg="#317a51" label={t("matchedLayout")} value={t("matchedLayoutValue")}>
                        <path d="M12 2 2 7l10 5 10-5z" />
                        <path d="m2 12 10 5 10-5" />
                        <path d="m2 17 10 5 10-5" />
                    </Callout>
                    <Callout pos={{ left: -28, top: 70 }} bg="#111827" label={t("reportMedia")} value={t("reportMediaValue")}>
                        <rect x="3" y="5" width="18" height="14" rx="2" />
                        <circle cx="9" cy="10" r="2" />
                        <path d="m21 16-5-5-8 8" />
                    </Callout>
                </>
            );
        case "control":
            return (
                <>
                    <TallyCard />
                    <Callout pos={{ left: -28, bottom: -18 }} bg="#317a51" label={t("production")} value={t("productionValue")}>
                        <path d="M3 21V10l6 4V10l6 4V6l6 4v11z" />
                        <path d="M3 21h18" />
                    </Callout>
                </>
            );
    }
}

/* ---------- memo management: memo video + four cards (design block 4) ---------- */

function MemoBlock() {
    const t = useTranslations("inventory.memo");
    const cards = t.raw("cards") as MemoCardCopy[];
    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 48 }}>
            <div style={{ maxWidth: 860, margin: "0 auto", display: "flex", flexDirection: "column", alignItems: "center", gap: 20, textAlign: "center" }}>
                <Reveal as="span" style={{ padding: "6px 14px", borderRadius: 999, border: "1px solid rgba(49,122,81,0.35)", background: "#eef6f0", fontSize: 13, fontWeight: 600, color: "#245c3e" }}>
                    {t("tag")}
                </Reveal>
                <Reveal delay={0.05}>
                    <h2 style={{ margin: 0, fontSize: "clamp(34px, 3.4vw, 48px)", lineHeight: 1.08, fontWeight: 600, letterSpacing: "-0.035em", color: "#0c0c10" }}>{t("title")}</h2>
                </Reveal>
                <Reveal delay={0.1}>
                    <p style={{ margin: 0, fontSize: 17, lineHeight: 1.6, color: "#5f6663" }}>{t("intro")}</p>
                </Reveal>
            </div>
            <Reveal delay={0.1} style={{ width: "100vw", marginLeft: "calc(50% - 50vw)" }}>
                <VideoSlot video="memo" ambient />
            </Reveal>
            <Stagger stagger={0.08} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
                {cards.map((c, i) => (
                    <StaggerItem key={i} className="cl-card" style={{ display: "flex", flexDirection: "column", gap: 12, padding: 24, borderRadius: 20, background: "#ffffff", border: "1px solid #e6e9e8" }}>
                        <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <span style={{ flex: "none", width: 40, height: 40, borderRadius: 12, background: "#e3f1e7", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                <Icon size={20} stroke="#2c6f4b" width={2}>
                                    {MEMO_ICONS[i]}
                                </Icon>
                            </span>
                            <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#245c3e" }}>{c.tag}</span>
                        </span>
                        <h3 style={{ margin: 0, fontSize: 20, lineHeight: 1.25, fontWeight: 600, color: "#0c0c10" }}>{c.title}</h3>
                        <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "#5f6663" }}>{c.desc}</p>
                    </StaggerItem>
                ))}
            </Stagger>
        </div>
    );
}

/* ---------- invoicing & transactions: links to its own page (design block 5) ---------- */

function InvoicingBlock() {
    const reduce = useReducedMotion();
    const t = useTranslations("inventory.invoicing");
    return (
        <Reveal className="cl-invblock" style={{ display: "grid", gridTemplateColumns: "minmax(0,1.1fr) minmax(0,0.9fr)", gap: 48, alignItems: "center", padding: 48, borderRadius: 28, background: "#111827", color: "#ffffff" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                <span style={{ alignSelf: "flex-start", padding: "6px 14px", borderRadius: 999, background: "rgba(143,224,165,0.16)", color: "#8fe0a5", fontSize: 13, fontWeight: 600 }}>{t("tag")}</span>
                <h2 style={{ margin: 0, fontSize: 40, lineHeight: 1.1, fontWeight: 600, letterSpacing: "-0.035em", color: "#ffffff" }}>{t("title")}</h2>
                <p style={{ margin: 0, fontSize: 17, lineHeight: 1.6, color: "rgba(255,255,255,0.78)" }}>
                    {t("text")} {t("textMore")}
                </p>
                <MotionLink
                    href={INVOICING_HREF}
                    className="cl-btn"
                    whileHover={reduce ? undefined : "hover"}
                    whileTap={reduce ? undefined : { scale: 0.97 }}
                    style={{ alignSelf: "flex-start", marginTop: 6, display: "flex", alignItems: "center", gap: 14, padding: "8px 8px 8px 24px", borderRadius: 999, background: "#ffffff", color: "#111827", fontSize: 16, fontWeight: 600 }}
                >
                    <span style={{ color: "#111827" }}>{t("cta")}</span>
                    <motion.span variants={{ hover: { x: 3 } }} style={{ width: 36, height: 36, borderRadius: 999, background: "#317a51", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Arrow size={16} stroke="#ffffff" width={2.2} />
                    </motion.span>
                </MotionLink>
            </div>
            <Stagger stagger={0.05} style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0,1fr))", gap: 10 }}>
                {(t.raw("docs") as string[]).map((d) => (
                    <StaggerItem key={d} style={{ display: "flex", alignItems: "center", gap: 10, padding: 14, borderRadius: 14, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", fontSize: 14, fontWeight: 600, color: "#ffffff" }}>
                        <span style={{ flex: "none", width: 28, height: 28, borderRadius: 8, background: "rgba(143,224,165,0.16)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <Icon size={14} stroke="#8fe0a5" width={2.2}>
                                <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
                                <path d="M14 3v5h5" />
                            </Icon>
                        </span>
                        {d}
                    </StaggerItem>
                ))}
            </Stagger>
        </Reveal>
    );
}

function FeatureRows() {
    return (
        <section style={{ padding: "120px 24px", background: "#ffffff", overflowX: "clip" }}>
            <div style={{ maxWidth: 1240, margin: "0 auto", display: "flex", flexDirection: "column", gap: 140 }}>
                {BLOCKS.map((b, i) => (
                    <div key={b.key} className={i % 2 === 1 ? "cl-prod rev" : "cl-prod"}>
                        <TextColumn block={b} />
                        <Reveal className="cl-vis" style={visPanel} y={40} delay={0.1}>
                            <Visual k={b.key} />
                        </Reveal>
                    </div>
                ))}
                <MemoBlock />
                <InvoicingBlock />
            </div>
        </section>
    );
}

/* ---------- FAQ ---------- */

function FaqItem({ q, a, open, onToggle, id }: { q: string; a: string; open: boolean; onToggle: () => void; id: string }) {
    const reduce = useReducedMotion();
    const t = reduce ? { duration: 0 } : { duration: 0.35, ease: EASE };
    return (
        <motion.div variants={itemVariants} style={{ borderRadius: 18, background: "#ffffff", border: `1px solid ${open ? "#d5dcd8" : "#e6e9e8"}`, boxShadow: open ? "0 14px 30px rgba(16,24,20,0.07)" : undefined }}>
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
                    <motion.svg width="14" height="14" viewBox="0 0 24 24" fill="none" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true" initial={false} animate={{ rotate: open ? 180 : 0, stroke: open ? "#ffffff" : "#111827" }} transition={t}>
                        <path d="M5 12h14" />
                        <motion.path d="M12 5v14" initial={false} animate={{ rotate: open ? 90 : 0, opacity: open ? 0 : 1 }} transition={t} style={{ transformOrigin: "center", transformBox: "fill-box" }} />
                    </motion.svg>
                </motion.span>
            </button>
            <AnimatePresence initial={false}>
                {open && (
                    <motion.div key="panel" id={`${id}-panel`} role="region" aria-labelledby={`${id}-btn`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={t} style={{ overflow: "hidden" }}>
                        <p style={{ margin: 0, padding: "0 20px 20px", maxWidth: 620, fontSize: 15, lineHeight: 1.65, color: "#5f6663" }}>{a}</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

function Faq() {
    const [open, setOpen] = useState(0);
    const baseId = useId();
    const t = useTranslations("inventory.faq");
    const tc = useTranslations("common.cta");
    return (
        <div style={{ padding: "80px 12px 56px" }}>
            <section style={{ maxWidth: 1180, margin: "0 auto", borderRadius: 32, background: "#f6f7f7", border: "1px solid #eceeed", padding: "88px 40px", boxSizing: "border-box" }}>
                <div className="cl-faq">
                    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                        <Reveal as="span" style={{ fontSize: 13, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: "#2c6f4b" }}>
                            {t("kicker")}
                        </Reveal>
                        <Reveal delay={0.05}>
                            <h2 style={{ margin: 0, fontSize: 48, lineHeight: 1.05, fontWeight: 600, letterSpacing: "-0.04em", color: "#0c0c10" }}>{t("title")}</h2>
                        </Reveal>
                        <Reveal delay={0.1}>
                            <p style={{ margin: 0, maxWidth: 400, fontSize: 17, lineHeight: 1.6, color: "#5f6663" }}>{t("lead")}</p>
                        </Reveal>
                        <Reveal delay={0.15} style={{ alignSelf: "flex-start", marginTop: 8 }}>
                            <Link href="/contact-us?tab=demo" style={{ display: "flex", alignItems: "center", gap: 12, padding: "6px 6px 6px 20px", borderRadius: 999, background: "#111827", color: "#ffffff", fontSize: 15, fontWeight: 600 }}>
                                <span style={{ color: "#ffffff" }}>{tc("bookDemoTitle")}</span>
                                <span style={{ width: 34, height: 34, borderRadius: 999, background: "#317a51", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                    <Arrow size={14} stroke="#ffffff" width={2.4} />
                                </span>
                            </Link>
                        </Reveal>
                    </div>
                    <Stagger style={{ display: "flex", flexDirection: "column", gap: 12 }} stagger={0.06}>
                        {(t.raw("items") as [string, string][]).map(([q, a], i) => (
                            <FaqItem key={q} q={q} a={a} id={`${baseId}-inv-faq-${i}`} open={i === open} onToggle={() => setOpen(i === open ? -1 : i)} />
                        ))}
                    </Stagger>
                </div>
            </section>
        </div>
    );
}

export function InventoryDesktop() {
    return (
        <div className="pg-inv">
            <Hero />
            <OneInventory />
            <FeatureRows />
            <Faq />
        </div>
    );
}
