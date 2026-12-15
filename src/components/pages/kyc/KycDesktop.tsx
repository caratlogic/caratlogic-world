"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useId, useState, type CSSProperties, type ReactNode } from "react";
import { EASE, Reveal, Stagger, StaggerItem, itemVariants, REVEAL_VIEWPORT } from "@/components/landing/motion";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { VideoSlot } from "@/components/site/VideoSlot";
import { AccentLast } from "@/components/landing/hero-fx";
import { PlatformPill } from "@/components/landing/Platform";
import { ScreenShot, type ScreenKey } from "@/components/site/ScreenShot";
import "./kyc.css";

/* ---------- shared bits ---------- */

function Svg({ size, stroke, width, children, hidden = true }: { size: number; stroke: string; width: number; children: ReactNode; hidden?: boolean }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" aria-hidden={hidden ? true : undefined}>
            {children}
        </svg>
    );
}

function Arrow({ size, stroke, width }: { size: number; stroke: string; width: number }) {
    return (
        <Svg size={size} stroke={stroke} width={width}>
            <path d="M5 12h14" />
            <path d="m13 6 6 6-6 6" />
        </Svg>
    );
}

const P = {
    form: (
        <>
            <rect x="4" y="3" width="16" height="18" rx="2" />
            <path d="M8 8h8" />
            <path d="M8 12h8" />
            <path d="M8 16h5" />
        </>
    ),
    send: (
        <>
            <path d="m22 2-7 20-4-9-9-4z" />
            <path d="M22 2 11 13" />
        </>
    ),
    docClock: (
        <>
            <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
            <path d="M14 3v5h5" />
            <circle cx="12" cy="15" r="3" />
            <path d="M12 13.5V15l1 1" />
        </>
    ),
    check: (
        <>
            <path d="M9 11l3 3L22 4" />
            <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
        </>
    ),
    refresh: (
        <>
            <path d="M21 12a9 9 0 1 1-3-6.7L21 8" />
            <path d="M21 3v5h-5" />
        </>
    ),
    save: (
        <>
            <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
            <path d="M17 21v-8H7v8" />
            <path d="M7 3v5h8" />
        </>
    ),
    stages: (
        <>
            <circle cx="5" cy="12" r="2" />
            <circle cx="12" cy="12" r="2" />
            <circle cx="19" cy="12" r="2" />
            <path d="M7 12h3M14 12h3" />
        </>
    ),
    eye: (
        <>
            <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
            <circle cx="12" cy="12" r="3" />
        </>
    ),
    chatAlert: (
        <>
            <path d="M21 12a8.5 8.5 0 0 1-12.4 7.5L3 21l1.5-5.4A8.5 8.5 0 1 1 21 12z" />
            <path d="M12 8v4" />
            <path d="M12 16h.01" />
        </>
    ),
    doc: (
        <>
            <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
            <path d="M14 3v5h5" />
        </>
    ),
    clock: (
        <>
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
        </>
    ),
    users: (
        <>
            <circle cx="9" cy="8" r="3.5" />
            <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
            <path d="M16 4.5a3.5 3.5 0 0 1 0 7" />
            <path d="M21.5 20a6.5 6.5 0 0 0-4-6" />
        </>
    ),
    shield: (
        <>
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <path d="m9 12 2 2 4-4" />
        </>
    ),
};

/* ---------- hero ---------- */

const ctaBtn: CSSProperties = { display: "flex", alignItems: "center", gap: 16, padding: "10px 10px 10px 30px", borderRadius: 999, color: "#ffffff", fontSize: 19, fontWeight: 600 };
const ctaKnob: CSSProperties = { width: 44, height: 44, borderRadius: 999, background: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center" };

function Hero() {
    const reduce = useReducedMotion();
    const t = useTranslations("kyc.hero");
    const tc = useTranslations("common.cta");
    const tn = useTranslations("common.nav");
    const rise = (i: number) => (reduce ? {} : { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, ease: EASE, delay: 0.05 + i * 0.1 } });

    return (
        <section style={{ position: "relative", padding: "104px 24px 96px", overflowX: "clip" }}>
            <span aria-hidden="true" className="pg-glow" />
            <div style={{ position: "relative", maxWidth: 1200, margin: "0 auto", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 24 }}>
                <motion.div {...rise(0)}>
                    <PlatformPill>{tn("products")}</PlatformPill>
                </motion.div>
                <motion.h1 {...rise(0)} style={{ margin: 0, fontSize: 80, lineHeight: 1.04, fontWeight: 600, letterSpacing: "-0.045em", color: "#0c0c10" }}>
                    {t("title")}{" "}
                    <span style={{ color: "#6b6b75" }}>
                        <AccentLast text={t("titleMuted")} />
                    </span>
                </motion.h1>
                <motion.p {...rise(1)} style={{ margin: 0, maxWidth: 820, fontSize: 22, lineHeight: 1.5, letterSpacing: "-0.01em", color: "#6b6b75" }}>
                    {t.rich("lead", { dark: (c) => <span style={{ color: "#111114" }}>{c}</span> })}
                </motion.p>
                <motion.div {...rise(2)} style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 20, marginTop: 12 }}>
                    <Link href="/contact-us?tab=demo" className="cl-btn" style={{ ...ctaBtn, background: "linear-gradient(90deg, #245c3e 0%, #317a51 55%, #3f9463 100%)", boxShadow: "0 0 0 5px #ffffff, 0 0 0 6px #cfe8d0, 0 12px 28px rgba(44,111,75,0.3)" }}>
                        <span style={{ color: "#ffffff" }}>{tc("bookDemoTitle")}</span>
                        <span style={ctaKnob}>
                            <Arrow size={18} stroke="#245c3e" width={2.2} />
                        </span>
                    </Link>
                    <a href="#features" className="cl-btn" style={{ ...ctaBtn, background: "#ffffff", boxShadow: "0 0 0 1px #dfe5e1, 0 12px 28px rgba(16,24,20,0.08)" }}>
                        <span style={{ color: "#0c0c10" }}>{tc("exploreFeatures")}</span>
                        <span style={{ ...ctaKnob, background: "#eef6f0" }}>
                            <Arrow size={18} stroke="#245c3e" width={2.2} />
                        </span>
                    </a>
                </motion.div>
                <motion.ul {...rise(3)} aria-label={t("audienceLabel")} style={{ listStyle: "none", margin: "14px 0 0", padding: 0, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "10px 28px" }}>
                    {(t.raw("audience") as string[]).map((a) => (
                        <li key={a} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 15, fontWeight: 500, color: "#3a403d" }}>
                            <span style={{ width: 20, height: 20, borderRadius: 999, background: "#e3f1e7", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                <Svg size={11} stroke="#245c3e" width={3}>
                                    <path d="m5 12 5 5L20 7" />
                                </Svg>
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
                <VideoSlot video="kyc" />
            </motion.div>
        </section>
    );
}

/* ---------- overview cards ---------- */

/** Card layout and icons; title / desc are `kyc.overview.cards` (same order). */
const CARDS: { cls: string; icon: ReactNode }[] = [
    { cls: "cl-top", icon: P.form },
    { cls: "cl-top", icon: P.send },
    { cls: "cl-top", icon: P.docClock },
    { cls: "cl-wide", icon: P.check },
    { cls: "cl-wide", icon: P.refresh },
];

const dot = (bg: string): CSSProperties => ({ width: 4, height: 4, borderRadius: 999, background: bg });

function Overview() {
    const t = useTranslations("kyc.overview");
    const copy = t.raw("cards") as TextCard[];
    return (
        <section id="features" style={{ padding: "112px 24px 120px", background: "#ffffff" }}>
            <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", flexDirection: "column", gap: 48 }}>
                <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
                    <Reveal as="span" style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "6px 14px", borderRadius: 999, fontSize: 13, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#111114", border: "2px solid transparent", background: "linear-gradient(#ffffff, #ffffff) padding-box, linear-gradient(90deg, #2c6f4b, #7fc88f, #36823a, #317a51) border-box" }}>
                        {t("kicker")}
                    </Reveal>
                    <Reveal delay={0.05}>
                        <h2 style={{ margin: 0, fontSize: 60, lineHeight: 1.05, fontWeight: 600, letterSpacing: "-0.045em", color: "#0c0c10" }}><AccentLast text={t("title")} /></h2>
                    </Reveal>
                    <Reveal delay={0.1} style={{ maxWidth: 760 }}>
                        <p style={{ margin: 0, fontSize: 19, lineHeight: 1.55, color: "#5f6663" }}>{t("lead")}</p>
                    </Reveal>
                </div>
                <Stagger className="cl-feat">
                    {CARDS.map((c, i) => (
                        <StaggerItem key={i} className={c.cls} style={{ display: "flex" }}>
                            <article className="cl-card" style={{ flex: 1, position: "relative", overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 40, minHeight: 240, padding: 28, borderRadius: 22, background: "#ffffff", border: "1px solid #e6e9e8", boxShadow: "0 1px 2px rgba(16,24,20,0.04), 0 14px 32px rgba(16,24,20,0.06)", boxSizing: "border-box" }}>
                                <span style={{ width: 54, height: 54, borderRadius: 14, background: "#f5f6f6", border: "1px solid #e6e9e8", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                    <Svg size={24} stroke="#317a51" width={2}>
                                        {c.icon}
                                    </Svg>
                                </span>
                                <div style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: 520 }}>
                                    <h3 style={{ margin: 0, fontSize: 22, lineHeight: 1.25, fontWeight: 600, letterSpacing: "-0.02em", color: "#0c0c10" }}>{copy[i].title}</h3>
                                    <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "#5f6663" }}>{copy[i].desc}</p>
                                </div>
                                <span aria-hidden="true" style={{ position: "absolute", right: 22, bottom: 22, display: "flex", gap: 6 }}>
                                    <span style={dot("#d3d8d6")} />
                                    <span style={dot("#d3d8d6")} />
                                    <span style={dot("#317a51")} />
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

type TextCard = { title: string; desc: string };
type Feature = { icon: ReactNode; title: string; desc: string };
type BlockKey = "forms" | "review" | "records";

function FeatureList({ items }: { items: Feature[] }) {
    return (
        <Stagger style={{ display: "flex", flexDirection: "column", marginTop: 12 }} stagger={0.12}>
            {items.map((f, i) => {
                const first = i === 0;
                const last = i === items.length - 1;
                return (
                    <StaggerItem key={i} style={{ display: "flex", gap: 18, padding: last ? "4px 0 6px 22px" : "4px 0 26px 22px", borderLeft: `2px solid ${first ? "#317a51" : "#dfe7e2"}` }}>
                        <span style={{ flex: "none", width: 44, height: 44, borderRadius: 12, background: first ? "#e3f1e7" : "#f1f5f2", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <Svg size={22} stroke="#2c6f4b" width={2}>
                                {f.icon}
                            </Svg>
                        </span>
                        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                            <h3 style={{ margin: 0, fontSize: 21, fontWeight: 600, color: "#0c0c10" }}>{f.title}</h3>
                            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "#5f6663" }}>{f.desc}</p>
                        </div>
                    </StaggerItem>
                );
            })}
        </Stagger>
    );
}

function TextColumn({ k, icons, href }: { k: BlockKey; icons: ReactNode[]; href: string }) {
    const t = useTranslations("kyc.blocks");
    const tc = useTranslations("common.cta");
    const features: Feature[] = (t.raw(`${k}.features`) as TextCard[]).map((f, i) => ({ ...f, icon: icons[i] }));
    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <Reveal as="span" style={{ alignSelf: "flex-start", padding: "6px 14px", borderRadius: 999, border: "1px solid rgba(49,122,81,0.35)", background: "#eef6f0", fontSize: 13, fontWeight: 600, color: "#245c3e" }}>
                {t(`${k}.tag`)}
            </Reveal>
            <Reveal delay={0.05}>
                <h2 style={{ margin: 0, fontSize: 48, lineHeight: 1.08, fontWeight: 600, letterSpacing: "-0.035em", color: "#0c0c10" }}><AccentLast text={t(`${k}.title`)} /></h2>
            </Reveal>
            <Reveal delay={0.1}>
                <p style={{ margin: 0, fontSize: 17, lineHeight: 1.6, color: "#5f6663" }}>{t(`${k}.intro`)}</p>
            </Reveal>
            <FeatureList items={features} />
            <Link href={href} className="cl-tl" style={{ alignSelf: "flex-start", marginTop: 8 }}>
                {tc("viewDetails")} <span aria-hidden="true">→</span>
            </Link>
        </div>
    );
}

const vPanel: CSSProperties = { position: "relative", boxSizing: "border-box" };
const callout: CSSProperties = { position: "absolute", zIndex: 3, display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", borderRadius: 14, background: "#ffffff", border: "1px solid #e3e9e5", boxShadow: "0 16px 36px rgba(16,40,28,0.18)" };

function Callout({ pos, bg, icon, label, value }: { pos: CSSProperties; bg: string; icon: ReactNode; label: string; value: string }) {
    return (
        <div className="cl-call cl-bob" aria-hidden="true" style={{ ...callout, ...pos }}>
            <span style={{ width: 32, height: 32, borderRadius: 9, background: bg, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Svg size={16} stroke="#ffffff" width={2.2} hidden={false}>
                    {icon}
                </Svg>
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: 1 }}>
                <span style={{ fontSize: 11, color: "#5b6360" }}>{label}</span>
                <span style={{ fontSize: 14, fontWeight: 700, color: "#0c0c10" }}>{value}</span>
            </span>
        </div>
    );
}

/** The visual panel: reveals as a unit; callouts pop in after it. */
function Visual({ shot, callouts }: { shot: ScreenKey; callouts: ReactNode }) {
    const reduce = useReducedMotion();
    return (
        <motion.div
            className="cl-vis"
            style={vPanel}
            initial={reduce ? false : { opacity: 0, y: 0 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
        >
            <ScreenShot k={shot} />
            {/* positioned overlay with the panel's box, so the callouts keep their design offsets while the wrapper animates */}
            <motion.div style={{ position: "absolute", inset: 0, pointerEvents: "none" }} initial={reduce ? false : { opacity: 0, scale: 0.94 }} whileInView={{ opacity: 1, scale: 1 }} viewport={REVEAL_VIEWPORT} transition={{ duration: 0.5, ease: EASE, delay: 0.55 }}>
                {callouts}
            </motion.div>
        </motion.div>
    );
}

/* block 1 */
const FORMS_ICONS: ReactNode[] = [P.form, P.send, P.save];
function FormsVisual() {
    const t = useTranslations("kyc.formsMock");
    return (
        <Visual
            shot="kycForms"
            callouts={
                <>
                    <Callout pos={{ right: -24, top: 70 }} bg="#245c3e" icon={P.send} label={t("invitationSent")} value="Orion Jewellers" />
                    <Callout pos={{ left: -28, bottom: 40 }} bg="#317a51" icon={P.save} label={t("progressSaved")} value={t("progressValue")} />
                </>
            }
        />
    );
}

/* block 2 */
const REVIEW_ICONS: ReactNode[] = [P.stages, P.eye, P.chatAlert];
function ReviewVisual() {
    const t = useTranslations("kyc.reviewMock");
    return <Visual shot="kycActivityLog" callouts={<Callout pos={{ left: -28, top: 90 }} bg="#245c3e" icon={P.chatAlert} label={t("requestSent")} value={t("requestValue")} />} />;
}

/* block 3 */
const RECORD_ICONS: ReactNode[] = [P.doc, P.clock, P.users];
function RecordsVisual() {
    const t = useTranslations("kyc.recordsMock");
    return <Visual shot="kycReview" callouts={<Callout pos={{ right: -24, bottom: 40 }} bg="#317a51" icon={P.clock} label={t("reminderSent")} value={t("reminderValue")} />} />;
}

function FeatureRows() {
    return (
        <section style={{ padding: "40px 24px 120px", background: "#ffffff" }}>
            <div style={{ maxWidth: 1240, margin: "0 auto", display: "flex", flexDirection: "column", gap: 140 }}>
                <div className="cl-prod">
                    <TextColumn k="forms" icons={FORMS_ICONS} href="/features/kyc-forms" />
                    <FormsVisual />
                </div>
                <div className="cl-prod rev">
                    <TextColumn k="review" icons={REVIEW_ICONS} href="/features/kyc-review" />
                    <ReviewVisual />
                </div>
                <div className="cl-prod">
                    <TextColumn k="records" icons={RECORD_ICONS} href="/features/kyc-documents" />
                    <RecordsVisual />
                </div>
            </div>
        </section>
    );
}

/* ---------- FAQ ---------- */

function FaqItem({ q, a, open, onToggle, id }: { q: string; a: string; open: boolean; onToggle: () => void; id: string }) {
    const reduce = useReducedMotion();
    const t = reduce ? { duration: 0 } : { duration: 0.35, ease: EASE };
    return (
        <motion.div variants={itemVariants} style={{ borderRadius: 18, background: "#ffffff", border: `1px solid ${open ? "#d5dcd8" : "#e6e9e8"}`, boxShadow: open ? "0 14px 30px rgba(16,24,20,0.07)" : "none", transition: "border-color .2s ease, box-shadow .2s ease" }}>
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
    const t = useTranslations("kyc.faq");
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
                            <h2 style={{ margin: 0, fontSize: 48, lineHeight: 1.05, fontWeight: 600, letterSpacing: "-0.04em", color: "#0c0c10" }}><AccentLast text={t("title")} /></h2>
                        </Reveal>
                        <Reveal delay={0.1} style={{ alignSelf: "flex-start", marginTop: 8 }}>
                            <Link href="/contact-us?tab=demo" className="cl-btn" style={{ display: "flex", alignItems: "center", gap: 12, padding: "6px 6px 6px 20px", borderRadius: 999, background: "#245c3e", color: "#ffffff", fontSize: 15, fontWeight: 600 }}>
                                <span style={{ color: "#ffffff" }}>{tc("bookDemoTitle")}</span>
                                <span style={{ width: 34, height: 34, borderRadius: 999, background: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                    <Arrow size={14} stroke="#245c3e" width={2.4} />
                                </span>
                            </Link>
                        </Reveal>
                    </div>
                    <Stagger style={{ display: "flex", flexDirection: "column", gap: 12 }} stagger={0.06}>
                        {(t.raw("items") as [string, string][]).map(([q, a], i) => (
                            <FaqItem key={q} q={q} a={a} id={`${baseId}-kyc-faq-${i}`} open={i === open} onToggle={() => setOpen(i === open ? -1 : i)} />
                        ))}
                    </Stagger>
                </div>
            </section>
        </div>
    );
}

/* ---------- page ---------- */

export function KycDesktop() {
    return (
        <div className="pg-kyc">
            <Hero />
            <Overview />
            <FeatureRows />
            <Faq />
        </div>
    );
}
