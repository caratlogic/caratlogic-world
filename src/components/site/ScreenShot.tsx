"use client";

import { useTranslations } from "next-intl";
import type { CSSProperties } from "react";

/**
 * Real product screenshots from the design (copied from its /_blob assets into public/design).
 * Alt text lives in messages/<locale>/common.json → screens.<key>.
 */
export const SCREENS = {
    diamondInventory: { src: "/design/4a2c20ea435fac9fccea05c52ec15e1e.webp", w: 1311, h: 916 },
    gemInventory: { src: "/design/53464c62fee255616ceb69ae6f876e16.webp", w: 1307, h: 915 },
    layoutDetails: { src: "/design/03dc911a55a0c9b8553aed50a5086edb.webp", w: 1307, h: 920 },
    inventoryTally: { src: "/design/425ef567e9a26565c6849ca38cf48c2d.webp", w: 1306, h: 910 },
    kycDashboard: { src: "/design/760db38331262dcfe97c85a7a421720c.webp", w: 1810, h: 869 },
    kycForms: { src: "/design/6f01e7b3f9bd3b67d3d2329f9f1e65b4.webp", w: 1305, h: 913 },
    kycActivityLog: { src: "/design/85e399bf8f74355ec121e67fe98f18d5.webp", w: 1310, h: 916 },
    kycReview: { src: "/design/260a6220e9f0f4224579a7a82e987fd3.webp", w: 1296, h: 908 },
} as const;

export type ScreenKey = keyof typeof SCREENS;

/** Just the image, at its natural aspect ratio (width/height set so the page doesn't shift while it loads). */
export function ScreenImage({ k, style }: { k: ScreenKey; style?: CSSProperties }) {
    const t = useTranslations("common.screens");
    const s = SCREENS[k];
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={s.src} alt={t(k)} width={s.w} height={s.h} loading="lazy" decoding="async" style={{ display: "block", width: "100%", height: "auto", ...style }} />;
}

/** Screenshot in the design's white device frame (desktop: 8px padding / 18px radius; compact: the mobile artboards' 6px / 16px). */
export function ScreenShot({ k, compact = false }: { k: ScreenKey; compact?: boolean }) {
    return (
        <div
            style={
                compact
                    ? { borderRadius: 16, padding: 6, background: "#ffffff", border: "1px solid #e3e6e5", boxShadow: "0 18px 40px rgba(16,24,20,0.12)" }
                    : { borderRadius: 18, padding: 8, background: "#ffffff", border: "1px solid #e3e6e5", boxShadow: "0 24px 50px rgba(16,24,20,0.14)" }
            }
        >
            <div style={{ borderRadius: compact ? 11 : 12, overflow: "hidden", background: "#ffffff" }}>
                <ScreenImage k={k} />
            </div>
        </div>
    );
}
