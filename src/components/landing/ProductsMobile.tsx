"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { EASE, Reveal, Stagger, StaggerItem } from "./motion";
import "./products-mobile.css";

/* ---------- shared styles ---------- */

const badge: CSSProperties = { alignSelf: "flex-start", padding: "6px 14px", borderRadius: 999, border: "1px solid rgba(49,122,81,0.35)", background: "#eef6f0", fontSize: 13, fontWeight: 600, color: "#245c3e" };
const h2: CSSProperties = { margin: 0, fontSize: 30, lineHeight: 1.12, fontWeight: 600, letterSpacing: "-0.03em", color: "#0c0c10" };
const lead: CSSProperties = { margin: 0, fontSize: 17, lineHeight: 1.6, color: "#5f6663" };
const detailsLink: CSSProperties = { alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: 8, marginTop: 8, fontSize: 16, fontWeight: 600, color: "#245c3e", borderBottom: "1px solid rgba(36,92,62,0.4)", paddingBottom: 3 };
const panel: CSSProperties = { position: "relative", borderRadius: 22, padding: 14, background: "#f4f5f5", border: "1px solid #e7e9e8", boxSizing: "border-box" };
const frame: CSSProperties = { borderRadius: 18, padding: 8, background: "#ffffff", border: "1px solid #e3e6e5", boxShadow: "0 24px 50px rgba(16,24,20,0.14)" };
// No inline `display`: `.cl-call` visibility is controlled by the CSS media query.
const callout: CSSProperties = { position: "absolute", alignItems: "center", gap: 10, padding: "10px 14px", borderRadius: 14, background: "#ffffff", color: "#0c0c10", boxShadow: "0 16px 36px rgba(16,40,28,0.18)", border: "1px solid #e3e9e5" };
const calloutIcon = (bg: string): CSSProperties => ({ width: 32, height: 32, borderRadius: 9, background: bg, display: "flex", alignItems: "center", justifyContent: "center" });

const STATUS: Record<string, [string, string]> = {
    inStock: ["#e3f1e7", "#245c3e"],
    available: ["#e3f1e7", "#245c3e"],
    onMemo: ["#fdf0d8", "#8a5300"],
    sold: ["#fde7e7", "#a12c2c"],
    approved: ["#e3f1e7", "#245c3e"],
    inReview: ["#e6eefc", "#1f4fa8"],
    docsPending: ["#fdf0d8", "#8a5300"],
    renewalDue: ["#fde7e7", "#a12c2c"],
    invited: ["#f0f2f1", "#3a403d"],
};
function chip(s: string): CSSProperties {
    const [bg, fg] = STATUS[s] ?? STATUS.invited;
    return { display: "inline-block", padding: "2px 8px", borderRadius: 6, fontSize: 11, fontWeight: 600, background: bg, color: fg };
}

function Icon({ size, stroke, width, children }: { size: number; stroke: string; width: number; children: ReactNode }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {children}
        </svg>
    );
}

/* ---------- feature list ---------- */

type Feature = { icon: ReactNode; title: string; desc: string };

/** Feature copy from home.products.<product>.features, zipped with its icons. */
function useFeatures(product: "inventory" | "kyc", icons: ReactNode[]): Feature[] {
    const t = useTranslations("home.products");
    return (t.raw(`${product}.features`) as { title: string; desc: string }[]).map((f, i) => ({ ...f, icon: icons[i] }));
}

function FeatureList({ items }: { items: Feature[] }) {
    return (
        <Stagger style={{ display: "flex", flexDirection: "column", marginTop: 12 }} stagger={0.12}>
            {items.map((f, i) => {
                const first = i === 0;
                const last = i === items.length - 1;
                return (
                    <StaggerItem key={f.title} style={{ display: "flex", gap: 18, padding: last ? "4px 0 6px 22px" : "4px 0 26px 22px", borderLeft: `2px solid ${first ? "#317a51" : "#dfe7e2"}` }}>
                        <span style={{ flex: "none", width: 44, height: 44, borderRadius: 12, background: first ? "#e3f1e7" : "#f1f5f2", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <Icon size={22} stroke="#2c6f4b" width={2}>
                                {f.icon}
                            </Icon>
                        </span>
                        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                            <h3 style={{ margin: 0, fontSize: 18, fontWeight: 600, color: "#0c0c10" }}>{f.title}</h3>
                            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "#5f6663" }}>{f.desc}</p>
                        </div>
                    </StaggerItem>
                );
            })}
        </Stagger>
    );
}

function TextColumn({ tag, title, intro, features, href }: { tag: string; title: string; intro: string; features: Feature[]; href: string }) {
    const tc = useTranslations("common.cta");
    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <Reveal as="span" style={badge}>
                {tag}
            </Reveal>
            <Reveal delay={0.05}>
                <h2 style={h2}>{title}</h2>
            </Reveal>
            <Reveal delay={0.1}>
                <p style={lead}>{intro}</p>
            </Reveal>
            <FeatureList items={features} />
            <Link href={href} style={detailsLink}>
                {tc("viewDetails")} <span aria-hidden="true">→</span>
            </Link>
        </div>
    );
}

/** Feature icons; titles and descriptions are home.products.inventory.features (same order). */
const INVENTORY_ICONS: ReactNode[] = [
    (
        <>
            <path d="M6 3h12l4 6-10 12L2 9z" />
            <path d="M2 9h20" />
        </>
    ),
    (
        <>
            <path d="m22 2-7 20-4-9-9-4z" />
            <path d="M22 2 11 13" />
        </>
    ),
    (
        <>
            <path d="M3 3v18h18" />
            <path d="m7 15 4-4 3 3 6-6" />
        </>
    ),
];

/** Feature icons; titles and descriptions are home.products.kyc.features (same order). */
const KYC_ICONS: ReactNode[] = [
    (
        <>
            <rect x="4" y="3" width="16" height="18" rx="2" />
            <path d="M8 8h8" />
            <path d="M8 12h8" />
            <path d="M8 16h5" />
        </>
    ),
    (
        <>
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
        </>
    ),
    (
        <>
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <path d="m9 12 2 2 4-4" />
        </>
    ),
];

/* ---------- inventory slider ---------- */

/** Inventory screenshots; tab labels and alt text are home.products.slides.<id>. */
const SLIDES = [
    { id: "overview", src: "/design/c6a0c46d2279b4f4a50c7f3c24e7654e.png" },
    { id: "gem", src: "/design/e5a1514f91ab1fcbfab688c2326f4ede.png" },
    { id: "diamond", src: "/design/4ab4f19bef96cbb04e1be7acf468e253.png" },
] as const;

const OVERVIEW_CALLOUTS = [
    { pos: { left: -26, top: 150 }, bg: "#e3f1e7", stroke: "#245c3e", icon: (<><path d="M6 3h12l4 6-10 12L2 9z" /><path d="M2 9h20" /></>), id: "stockValue", value: "$2.1M" },
    { pos: { right: -24, top: 230 }, bg: "#e6eefc", stroke: "#1f4fa8", icon: (<><path d="m22 2-7 20-4-9-9-4z" /><path d="M22 2 11 13" /></>), id: "stockOnMemo", value: "$1.2M" },
    { pos: { left: 60, bottom: -22 }, bg: "#fdf0d8", stroke: "#8a5300", icon: (<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 10h18" /></>), id: "outstanding", value: "$2.8M" },
] as const;

function InventorySlider({ autoplay = true }: { autoplay?: boolean }) {
    const reduce = useReducedMotion();
    const t = useTranslations("home.products");
    const [slide, setSlide] = useState(0);
    const [paused, setPaused] = useState(false);

    useEffect(() => {
        if (!autoplay || paused) return;
        const timer = setInterval(() => setSlide((s) => (s + 1) % SLIDES.length), 5000);
        return () => clearInterval(timer);
    }, [autoplay, paused]);

    const fast = reduce ? { duration: 0 } : { duration: 0.45, ease: EASE };

    return (
        <Reveal delay={0.1} style={{ ...panel, display: "flex", flexDirection: "column", gap: 18 }}>
            <div role="tablist" aria-label={t("screensLabel")} style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 4, padding: 4, borderRadius: 999, background: "#ffffff", border: "1px solid #e3e6e5" }}>
                {SLIDES.map((s, i) => {
                    const on = i === slide;
                    return (
                        <button
                            key={s.id}
                            type="button"
                            role="tab"
                            aria-selected={on}
                            onClick={() => {
                                setSlide(i);
                                setPaused(true);
                            }}
                            style={{ position: "relative", minHeight: 36, padding: "6px 8px", borderRadius: 999, border: "none", cursor: "pointer", fontFamily: "inherit", fontSize: 13, fontWeight: 600, whiteSpace: "nowrap", background: "transparent", color: on ? "#ffffff" : "#3a403d", transition: reduce ? undefined : "color .3s ease" }}
                        >
                            {on && <motion.span layoutId="m-lp-products-tab" aria-hidden="true" transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 }} style={{ position: "absolute", inset: 0, borderRadius: 999, background: "#111827" }} />}
                            <span style={{ position: "relative" }}>{t(`slides.${s.id}Short`)}</span>
                        </button>
                    );
                })}
            </div>

            <div style={{ position: "relative", ...frame }}>
                <div style={{ height: 300, borderRadius: 12, overflow: "hidden", background: "#ffffff", position: "relative" }}>
                    <AnimatePresence initial={false}>
                        {/* Absolute so outgoing/incoming slides overlap during the crossfade; same 175% / -24% crop as the design. */}
                        <motion.img
                            key={slide}
                            src={SLIDES[slide].src}
                            alt={t(`slides.${SLIDES[slide].id}Alt`)}
                            initial={{ opacity: 0, scale: 1.02 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={fast}
                            style={{ position: "absolute", top: 0, left: 0, display: "block", width: "175%", maxWidth: "none", height: "auto", marginLeft: "-24%", transformOrigin: "left top" }}
                        />
                    </AnimatePresence>
                </div>
            </div>

            {/* callouts (overview slide) — hidden by the .cl-call media query below 1040px, kept for parity with the design */}
            <AnimatePresence>
                {slide === 0 &&
                    OVERVIEW_CALLOUTS.map((c, i) => (
                        <motion.div
                            key={c.id}
                            className="cl-call"
                            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.96 }}
                            transition={reduce ? { duration: 0 } : { duration: 0.4, ease: EASE, delay: 0.08 * i }}
                            style={{ ...callout, ...c.pos }}
                        >
                            <span style={calloutIcon(c.bg)}>
                                <Icon size={16} stroke={c.stroke} width={2.2}>
                                    {c.icon}
                                </Icon>
                            </span>
                            <span style={{ display: "flex", flexDirection: "column" }}>
                                <span style={{ fontSize: 12, color: "#5f6663" }}>{t(`callouts.${c.id}`)}</span>
                                <span style={{ fontSize: 17, fontWeight: 700 }}>{c.value}</span>
                            </span>
                        </motion.div>
                    ))}
            </AnimatePresence>

            <div style={{ display: "flex", justifyContent: "center", gap: 8 }} aria-hidden="true">
                {SLIDES.map((s, i) => {
                    const on = i === slide;
                    return <motion.span key={s.id} initial={false} animate={{ width: on ? 24 : 8, backgroundColor: on ? "#111827" : "#c9cfcc" }} transition={fast} style={{ height: 8, borderRadius: 999 }} />;
                })}
            </div>
        </Reveal>
    );
}

/* ---------- KYC visual ---------- */

/** Demo KYC rows: [business contact, type id, form version, status id]. */
const KYC: [string, "customer" | "supplier", string, KycStatus][] = [
    ["Shah Diamonds", "customer", "v3", "approved"],
    ["Gemline LLP", "supplier", "v3", "inReview"],
    ["Aurum Jewels", "customer", "v2", "docsPending"],
    ["Navkar Gems", "supplier", "v3", "renewalDue"],
    ["Orion Jewellers", "customer", "v3", "invited"],
    ["Meridian Stones", "supplier", "v3", "approved"],
];

const filterPill: CSSProperties = { flex: "none", padding: "4px 10px", borderRadius: 999, border: "1px solid #dfe3e1", color: "#3a403d" };

type KycStatus = "approved" | "inReview" | "docsPending" | "renewalDue" | "invited";

function KycVisual() {
    const t = useTranslations("home.products.kycScreen");
    const tm = useTranslations("common.menu.kycScreen");
    const tk = useTranslations("common.kycStatus");
    const statusLabel = (s: KycStatus) => (s === "invited" ? t("invited") : tk(s));
    return (
        <Reveal delay={0.1} style={panel}>
            <div style={frame}>
                <div style={{ borderRadius: 12, overflow: "hidden", background: "#ffffff", fontSize: 12, color: "#1d2320", display: "flex", flexDirection: "column" }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "14px 14px 12px", borderBottom: "1px solid #eef1ef" }}>
                        <span style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                            <span style={{ fontSize: 15, fontWeight: 600, color: "#0c0c10" }}>{tm("title")}</span>
                            <span style={{ fontSize: 11, color: "#7a827e" }}>{t("contactsCount", { count: "6" })}</span>
                        </span>
                        <span style={{ flex: "none", padding: "7px 12px", borderRadius: 999, background: "#2f7a50", color: "#ffffff", fontSize: 12, fontWeight: 600 }}>{t("newShort")}</span>
                    </div>
                    <div style={{ display: "flex", gap: 6, padding: "12px 14px", overflow: "hidden", fontSize: 11 }}>
                        <span style={{ flex: "none", padding: "4px 10px", borderRadius: 999, background: "#2f7a50", color: "#ffffff", fontWeight: 600 }}>{tm("all")}</span>
                        <span style={filterPill}>{tk("inReview")}</span>
                        <span style={filterPill}>{tk("approved")}</span>
                        <span style={filterPill}>{t("renewals")}</span>
                    </div>
                    <Stagger stagger={0.07} style={{ margin: "0 14px 14px", border: "1px solid #e6e9e8", borderRadius: 10, overflow: "hidden" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", gap: 8, padding: "9px 12px", background: "#f4f6f5", fontSize: 11, fontWeight: 600, color: "#4a514e" }}>
                            <span>{t("colContact")}</span>
                            <span>{t("colStatus")}</span>
                        </div>
                        {KYC.map(([name, type, v, status]) => (
                            <StaggerItem key={name} style={{ display: "flex", justifyContent: "space-between", gap: 10, padding: "10px 12px", borderTop: "1px solid #eef1ef", alignItems: "center" }}>
                                <span style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
                                    <span style={{ flex: "none", width: 28, height: 28, borderRadius: 999, background: "#e3f1e7", color: "#245c3e", fontWeight: 700, fontSize: 11, display: "flex", alignItems: "center", justifyContent: "center" }}>{name.charAt(0)}</span>
                                    <span style={{ display: "flex", flexDirection: "column", gap: 2, minWidth: 0 }}>
                                        <span style={{ color: "#1d2320", fontWeight: 600, whiteSpace: "nowrap" }}>{name}</span>
                                        <span style={{ fontSize: 11, color: "#7a827e" }}>
                                            {t(type)} · <span style={{ color: "#1f4fa8" }}>KYC {v}</span>
                                        </span>
                                    </span>
                                </span>
                                <span style={{ flex: "none", whiteSpace: "nowrap" }}>
                                    <span style={chip(status)}>{statusLabel(status)}</span>
                                </span>
                            </StaggerItem>
                        ))}
                    </Stagger>
                </div>
            </div>

            {/* callouts — hidden by the .cl-call media query below 1040px, kept for parity with the design */}
            <div className="cl-call" style={{ ...callout, right: -26, top: 70 }}>
                <span style={calloutIcon("#e3f1e7")}>
                    <Icon size={16} stroke="#245c3e" width={2.2}>
                        <rect x="3" y="5" width="18" height="14" rx="2" />
                        <path d="m3 7 9 6 9-6" />
                    </Icon>
                </span>
                <span style={{ display: "flex", flexDirection: "column" }}>
                    <span style={{ fontSize: 12, color: "#5f6663" }}>{t("reminderSent")}</span>
                    <span style={{ fontSize: 14, fontWeight: 700 }}>Aurum Jewels</span>
                </span>
            </div>
            <div className="cl-call" style={{ position: "absolute", left: -30, bottom: -34, width: 250, flexDirection: "column", gap: 10, padding: "14px 16px", borderRadius: 16, background: "#ffffff", color: "#0c0c10", boxShadow: "0 16px 36px rgba(16,40,28,0.18)", border: "1px solid #e3e9e5", fontSize: 12 }}>
                <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontWeight: 700, fontSize: 13 }}>{t("uploadDocs")}</span>
                    <span style={{ color: "#5f6663" }}>{t("pageOf", { page: "2", total: "4" })}</span>
                </span>
                <span style={{ display: "flex", height: 5, borderRadius: 999, background: "#e7efe9" }}>
                    <span style={{ width: "50%", borderRadius: 999, background: "#317a51" }} />
                </span>
                <span style={{ display: "flex", justifyContent: "space-between" }}>
                    <span>{t("businessRegistration")}</span>
                    <span style={{ color: "#245c3e", fontWeight: 700 }}>✓</span>
                </span>
                <span style={{ display: "flex", justifyContent: "space-between" }}>
                    <span>{t("ownerId")}</span>
                    <span style={{ color: "#245c3e", fontWeight: 700 }}>✓</span>
                </span>
                <span style={{ display: "flex", justifyContent: "space-between" }}>
                    <span>{t("bankLetter")}</span>
                    <span style={{ color: "#8a5300", fontWeight: 600 }}>{t("pending")}</span>
                </span>
            </div>
            <div className="cl-call" style={{ ...callout, right: 36, bottom: -22 }}>
                <span style={calloutIcon("#fdf0d8")}>
                    <Icon size={16} stroke="#8a5300" width={2.2}>
                        <path d="M21 12a9 9 0 1 1-3-6.7" />
                        <path d="M21 3v6h-6" />
                    </Icon>
                </span>
                <span style={{ display: "flex", flexDirection: "column" }}>
                    <span style={{ fontSize: 12, color: "#5f6663" }}>{tk("renewalDue")}</span>
                    <span style={{ fontSize: 14, fontWeight: 700 }}>Navkar Gems</span>
                </span>
            </div>
        </Reveal>
    );
}

/* ---------- section ---------- */

export function ProductsMobile({ autoplay = true }: { autoplay?: boolean }) {
    const t = useTranslations("home.products");
    const tl = useTranslations("common.links");
    const inventoryFeatures = useFeatures("inventory", INVENTORY_ICONS);
    const kycFeatures = useFeatures("kyc", KYC_ICONS);
    return (
        <section className="lp-products-m" style={{ padding: "64px 20px 72px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 88 }}>
                {/* ================= INVENTORY ================= */}
                <div className="cl-prod">
                    <TextColumn
                        tag={tl("inventory")}
                        title={t("inventory.title")}
                        intro={t("inventory.intro")}
                        features={inventoryFeatures}
                        href="/inventory"
                    />
                    <InventorySlider autoplay={autoplay} />
                </div>

                {/* ================= KYC ================= */}
                <div className="cl-prod cl-prod-rev">
                    <KycVisual />
                    <TextColumn
                        tag={tl("kyc")}
                        title={t("kyc.title")}
                        intro={t("kyc.intro")}
                        features={kycFeatures}
                        href="/kyc"
                    />
                </div>
            </div>
        </section>
    );
}
