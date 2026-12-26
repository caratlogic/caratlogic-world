"use client";

import type { CSSProperties } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Reveal, Stagger, StaggerItem } from "@/components/landing/motion";
import { INTEGRATION_LINKS, INVENTORY_FEATURE_LINKS, KYC_FEATURE_LINKS, ROUTES, useLinkText, type LinkItem } from "@/components/site/Header";
import { FOOTER_COLUMNS } from "@/components/site/footerLinks";
import type { Messages } from "@/i18n/messages-en";
import "./sitemap.css";

/*
 * Sitemap page (SitemapPage.dc.html / SitemapPageMobile.dc.html): every page grouped in six cards. The cards are
 * built from the same link lists as the header and footer, so a new page shows up here automatically.
 */

type GroupKey = keyof Messages["sitemap"]["groups"];

const footerLinks = (title: (typeof FOOTER_COLUMNS)[number]["title"]) => FOOTER_COLUMNS.find((c) => c.title === title)?.links ?? [];

const GROUPS: { key: GroupKey; icon: string; links: LinkItem[] }[] = [
    {
        key: "main",
        icon: "M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z",
        links: [
            { k: "home", href: "/" },
            { k: "inventory", href: ROUTES.inventory },
            { k: "kyc", href: ROUTES.kyc },
            { k: "pricing", href: ROUTES.pricing },
        ],
    },
    { key: "inventoryFeatures", icon: "M6 3h12l4 6-10 12L2 9z", links: INVENTORY_FEATURE_LINKS },
    { key: "kycFeatures", icon: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z", links: KYC_FEATURE_LINKS },
    { key: "integrations", icon: "M9 7H6a3 3 0 0 0 0 6h3M15 7h3a3 3 0 0 1 0 6h-3M8 10h8", links: INTEGRATION_LINKS },
    { key: "resources", icon: "M4 4h11l5 5v11H4z M15 4v5h5", links: footerLinks("resources") },
    { key: "company", icon: "M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16 M15 10h4a1 1 0 0 1 1 1v10 M8 8h3M8 12h3M8 16h3M3 21h18", links: footerLinks("company") },
];

function Arrow({ size }: { size: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#245c3e" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none" }}>
            <path d="M5 12h14" />
            <path d="m13 6 6 6-6 6" />
        </svg>
    );
}

/** `compact` = the mobile artboard's sizes. */
export function SitemapView({ compact = false }: { compact?: boolean }) {
    const t = useTranslations("sitemap");
    const lt = useLinkText();
    const s = compact
        ? { head: { padding: "48px 20px 28px" }, kicker: { padding: "5px 12px", fontSize: 12 }, h1: 34, lead: 16, gap: 16, card: { gap: 14, padding: 20, borderRadius: 18 }, icon: 36, iconR: 11, svg: 18, h2: 18, pill: { padding: "3px 9px", fontSize: 11 }, row: 46, rowFont: 15, arrow: 15 }
        : { head: { padding: "96px 24px 64px" }, kicker: { padding: "6px 14px", fontSize: 13 }, h1: 56, lead: 19, gap: 20, card: { gap: 18, padding: 28, borderRadius: 22 }, icon: 40, iconR: 12, svg: 20, h2: 21, pill: { padding: "4px 10px", fontSize: 12 }, row: 48, rowFont: 16, arrow: 16 };
    const kicker: CSSProperties = { display: "inline-block", ...s.kicker, borderRadius: 999, border: "1px solid rgba(49,122,81,0.35)", background: "#eef6f0", fontWeight: 600, color: "#245c3e" };

    return (
        <div style={{ color: "#111114", background: "#ffffff" }}>
            <section style={s.head}>
                <Reveal first style={{ maxWidth: 820, margin: "0 auto", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: s.gap }}>
                    <span style={kicker}>{t("kicker")}</span>
                    <h1 style={{ margin: 0, fontSize: s.h1, lineHeight: compact ? 1.1 : 1.06, fontWeight: 600, letterSpacing: "-0.04em", color: "#0c0c10" }}>{t("title")}</h1>
                    <p style={{ margin: 0, fontSize: s.lead, lineHeight: 1.6, color: "#5f6663" }}>{t("intro")}</p>
                </Reveal>
            </section>

            <section aria-label={t("kicker")} style={{ padding: compact ? "0 20px 64px" : "0 24px 112px" }}>
                <Stagger first stagger={0.06} className={compact ? "cl-smap-m" : "cl-smap"} style={{ maxWidth: 1200, margin: "0 auto" }}>
                    {GROUPS.map((g) => (
                        <StaggerItem key={g.key} style={{ display: "flex", flexDirection: "column", ...s.card, background: "#ffffff", border: "1px solid #e6e9e8" }}>
                            <nav aria-label={t(`groups.${g.key}`)} style={{ display: "flex", flexDirection: "column", gap: s.card.gap }}>
                                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                                    <span style={{ display: "flex", alignItems: "center", gap: compact ? 10 : 12 }}>
                                        <span style={{ flex: "none", width: s.icon, height: s.icon, borderRadius: s.iconR, background: "#e3f1e7", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                            <svg width={s.svg} height={s.svg} viewBox="0 0 24 24" fill="none" stroke="#2c6f4b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                                <path d={g.icon} />
                                            </svg>
                                        </span>
                                        <h2 style={{ margin: 0, fontSize: s.h2, fontWeight: 600, letterSpacing: "-0.01em", color: "#0c0c10" }}>{t(`groups.${g.key}`)}</h2>
                                    </span>
                                    <span style={{ flex: "none", ...s.pill, borderRadius: 999, background: "#f1f3f2", fontWeight: 600, color: "#3a403d" }}>{t("pages", { count: g.links.length })}</span>
                                </div>
                                <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", borderTop: "1px solid #eceeed" }}>
                                    {g.links.map((l) => (
                                        <li key={l.href} style={{ borderBottom: "1px solid #eceeed" }}>
                                            <Link href={l.href} className="cl-sl2" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, minHeight: s.row, padding: "0 10px", margin: "0 -10px", borderRadius: 10, fontSize: s.rowFont, fontWeight: 500, color: "#1d2320" }}>
                                                <span>{lt.label(l)}</span>
                                                <Arrow size={s.arrow} />
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </nav>
                        </StaggerItem>
                    ))}
                </Stagger>
            </section>
        </div>
    );
}
