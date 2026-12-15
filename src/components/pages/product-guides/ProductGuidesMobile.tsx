"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { EASE } from "@/components/landing/motion";
import { useTranslations } from "next-intl";
import { AccentLast } from "@/components/landing/hero-fx";
import { PlatformPill } from "@/components/landing/Platform";
import { useGuides } from "./guides";
import { GuideCard, ProductChips } from "./GuideParts";
import { Link } from "@/i18n/navigation";
import "./product-guides-mobile.css";

function Arrow({ stroke }: { stroke: string }) {
    return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14" />
            <path d="m13 6 6 6-6 6" />
        </svg>
    );
}

export function ProductGuidesMobile() {
    const reduce = useReducedMotion();
    const t = useTranslations("productGuides");
    const tc = useTranslations("common.cta");
    const tn = useTranslations("common.nav");
    const GUIDES = useGuides();
    const [product, setProduct] = useState("");
    const products = [...new Set(GUIDES.map((g) => g.d))];
    const counts: Record<string, number> = Object.fromEntries([["", GUIDES.length], ...products.map((p) => [p, GUIDES.filter((g) => g.d === p).length])]);
    const shown = product ? GUIDES.filter((g) => g.d === product) : GUIDES;

    return (
        <div className="pg-guides-m" style={{ position: "relative", overflowX: "clip", boxSizing: "border-box", color: "#111114", background: "#ffffff" }}>
            {/* page header */}
            <section style={{ position: "relative", padding: "44px 20px 0", textAlign: "center" }}>
                <span aria-hidden="true" className="gdm-glow" />
                <motion.div initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }} style={{ position: "relative" }}>
                    <PlatformPill>{tn("resources")}</PlatformPill>
                </motion.div>
                <motion.h1
                    initial={reduce ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: EASE }}
                    style={{ position: "relative", margin: "16px 0 0", fontSize: 42, lineHeight: 1.06, fontWeight: 600, letterSpacing: "-0.04em", color: "#0c0c10" }}
                >
                    <AccentLast text={t("title")} />
                </motion.h1>
                <p style={{ position: "relative", margin: "14px 0 0", fontSize: 16, lineHeight: 1.6, color: "#5f6663" }}>{t("meta.description")}</p>
                {/* products: one row that scrolls sideways */}
                <div className="gdm-chips" data-lenis-prevent="">
                    <ProductChips products={products} value={product} onChange={setProduct} counts={counts} idPrefix="gdm" />
                </div>
                <div style={{ height: 110 }} />
            </section>

            {/* action bar: sits over the bottom of the hero on first load, then stays pinned to the bottom of the screen while scrolling */}
            <motion.div
                initial={reduce ? false : { y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: EASE, delay: 0.35 }}
                style={{ position: "sticky", top: "calc(100vh - 86px)", margin: "-86px 12px 18px", zIndex: 10, padding: 8, borderRadius: 999, background: "rgba(255,255,255,0.9)", backdropFilter: "blur(18px)", WebkitBackdropFilter: "blur(18px)", border: "1px solid #e3e6e5", boxShadow: "0 18px 40px rgba(16,24,20,0.16), 0 2px 6px rgba(16,24,20,0.06)", display: "flex", gap: 8, boxSizing: "border-box" }}
            >
                <Link href="/contact-us" className="cl-btn" style={{ flex: 1, minHeight: 52, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, padding: "5px 5px 5px 18px", borderRadius: 999, background: "#1e4d33", color: "#ffffff", fontSize: 15, fontWeight: 600, boxShadow: "inset 0 1px 0 rgba(255,255,255,0.14), 0 8px 18px rgba(30,77,51,0.22)" }}>
                    <span style={{ color: "#ffffff", whiteSpace: "nowrap" }}>{tc("getStarted")}</span>
                    <span style={{ flex: "none", width: 40, height: 40, borderRadius: 999, background: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Arrow stroke="#1e4d33" />
                    </span>
                </Link>
                <Link href="/contact-us?tab=demo" className="cl-btn" style={{ flex: 1, minHeight: 52, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, padding: "5px 5px 5px 18px", borderRadius: 999, background: "linear-gradient(90deg, #245c3e 0%, #317a51 55%, #3f9463 100%)", color: "#ffffff", fontSize: 15, fontWeight: 600, boxShadow: "inset 0 1px 0 rgba(255,255,255,0.18), 0 8px 18px rgba(44,111,75,0.3)" }}>
                    <span style={{ color: "#ffffff", whiteSpace: "nowrap" }}>{tc("bookDemo")}</span>
                    <span style={{ flex: "none", width: 40, height: 40, borderRadius: 999, background: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Arrow stroke="#245c3e" />
                    </span>
                </Link>
            </motion.div>

            {/* posts */}
            <section style={{ padding: "8px 16px 64px", display: "flex", flexDirection: "column", gap: 36 }}>
                <AnimatePresence mode="popLayout">
                    {shown.map((g) => (
                        <GuideCard key={g.t} g={g} compact />
                    ))}
                </AnimatePresence>
            </section>
        </div>
    );
}
