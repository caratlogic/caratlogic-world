"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { EASE, Reveal, Stagger, StaggerItem } from "./motion";
import { SCREENS, ScreenImage, ScreenShot, type ScreenKey } from "@/components/site/ScreenShot";
import "./products-mobile.css";

/* ---------- shared styles ---------- */

const badge: CSSProperties = { alignSelf: "flex-start", padding: "6px 14px", borderRadius: 999, border: "1px solid rgba(49,122,81,0.35)", background: "#eef6f0", fontSize: 13, fontWeight: 600, color: "#245c3e" };
const h2: CSSProperties = { margin: 0, fontSize: 30, lineHeight: 1.12, fontWeight: 600, letterSpacing: "-0.03em", color: "#0c0c10" };
const lead: CSSProperties = { margin: 0, fontSize: 17, lineHeight: 1.6, color: "#5f6663" };
const detailsLink: CSSProperties = { alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: 8, marginTop: 8, fontSize: 16, fontWeight: 600, color: "#245c3e", borderBottom: "1px solid rgba(36,92,62,0.4)", paddingBottom: 3 };
const frame: CSSProperties = { borderRadius: 18, padding: 8, background: "#ffffff", border: "1px solid #e3e6e5", boxShadow: "0 24px 50px rgba(16,24,20,0.14)" };
// No inline `display`: `.cl-call` visibility is controlled by the CSS media query.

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

/* ---------- inventory slider (gem + diamond inventory screenshots) ---------- */

const SLIDES: { id: "gem" | "diamond"; shot: ScreenKey }[] = [
    { id: "gem", shot: "gemInventory" },
    { id: "diamond", shot: "diamondInventory" },
];

function InventorySlider({ autoplay = true }: { autoplay?: boolean }) {
    const reduce = useReducedMotion();
    const t = useTranslations("home.products.slides");
    const [slide, setSlide] = useState(0);
    const [paused, setPaused] = useState(false);

    useEffect(() => {
        if (!autoplay || paused) return;
        const timer = setInterval(() => setSlide((s) => (s + 1) % SLIDES.length), 5000);
        return () => clearInterval(timer);
    }, [autoplay, paused]);

    const fast = reduce ? { duration: 0 } : { duration: 0.45, ease: EASE };
    const first = SCREENS[SLIDES[0].shot];

    return (
        <Reveal delay={0.1} style={{ position: "relative", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ position: "relative", ...frame }}>
                {/* the first screenshot's aspect ratio sizes the frame; slides crossfade on top of each other */}
                <div style={{ position: "relative", borderRadius: 12, overflow: "hidden", background: "#ffffff", aspectRatio: `${first.w} / ${first.h}` }}>
                    <AnimatePresence initial={false}>
                        <motion.div
                            key={slide}
                            initial={{ opacity: 0, scale: 1.02 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={fast}
                            style={{ position: "absolute", inset: 0, transformOrigin: "left top" }}
                        >
                            <ScreenImage k={SLIDES[slide].shot} style={{ height: "100%", objectFit: "cover", objectPosition: "left top" }} />
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>

            <div style={{ display: "flex", justifyContent: "center", gap: 2 }}>
                {SLIDES.map((s, i) => {
                    const on = i === slide;
                    return (
                        <button
                            key={s.id}
                            type="button"
                            aria-label={t(s.id)}
                            aria-pressed={on}
                            onClick={() => {
                                setSlide(i);
                                setPaused(true);
                            }}
                            style={{ display: "flex", alignItems: "center", justifyContent: "center", minWidth: 44, height: 32, padding: "0 4px", border: "none", background: "transparent", cursor: "pointer" }}
                        >
                            <motion.span initial={false} animate={{ width: on ? 24 : 8, backgroundColor: on ? "#111827" : "#c9cfcc" }} transition={fast} style={{ display: "block", height: 8, borderRadius: 999 }} />
                        </button>
                    );
                })}
            </div>
        </Reveal>
    );
}

/* ---------- KYC visual (dashboard screenshot) ---------- */

function KycVisual() {
    return (
        <Reveal delay={0.1} style={{ position: "relative", boxSizing: "border-box" }}>
            <ScreenShot k="kycDashboard" />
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
