"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { EASE } from "@/components/landing/motion";
import { AccentLast } from "@/components/landing/hero-fx";
import { PlatformPill } from "@/components/landing/Platform";
import { useGuides } from "./guides";
import { GuideCard, ProductChips } from "./GuideParts";
import "./product-guides.css";

/*
 * Product Guides, desktop (in the blog listing's style): the "Resources" pill, the title with its last word in the
 * serif and the lead, a filter by product, then the guides as cards with their product on the screenshot.
 */
export function ProductGuidesDesktop() {
    const reduce = useReducedMotion();
    const t = useTranslations("productGuides");
    const tn = useTranslations("common.nav");
    const GUIDES = useGuides();
    const [product, setProduct] = useState("");
    const products = [...new Set(GUIDES.map((g) => g.d))];
    const counts: Record<string, number> = Object.fromEntries([["", GUIDES.length], ...products.map((p) => [p, GUIDES.filter((g) => g.d === p).length])]);
    const shown = product ? GUIDES.filter((g) => g.d === product) : GUIDES;
    const rise = (i: number) => (reduce ? {} : { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, ease: EASE, delay: i * 0.07 } });

    return (
        <div className="pg-guides" style={{ color: "#111114", background: "#ffffff" }}>
            {/* ============ TITLE ============ */}
            <section className="gd-hero">
                <span aria-hidden="true" className="gd-glow" />
                <div className="gd-hero-in">
                    <motion.div {...rise(0)}>
                        <PlatformPill>{tn("resources")}</PlatformPill>
                    </motion.div>
                    <motion.h1 {...rise(1)}>
                        <AccentLast text={t("title")} />
                    </motion.h1>
                    <motion.p className="gd-lead" {...rise(2)}>
                        {t("meta.description")}
                    </motion.p>
                    <motion.div {...rise(3)}>
                        <ProductChips products={products} value={product} onChange={setProduct} counts={counts} idPrefix="gd" />
                    </motion.div>
                </div>
            </section>

            {/* ============ GUIDES ============ */}
            <section style={{ padding: "0 24px 120px" }}>
                <motion.div className="cl-blog" style={{ position: "relative", maxWidth: 1200, margin: "0 auto" }}>
                    <AnimatePresence mode="popLayout">
                        {shown.map((g) => (
                            <GuideCard key={g.t} g={g} />
                        ))}
                    </AnimatePresence>
                </motion.div>
            </section>
        </div>
    );
}
