"use client";

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import { useFormatter, useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { LOCALE_LABELS, routing } from "@/i18n/routing";
import type { Messages } from "@/i18n/messages-en";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { EASE } from "@/components/landing/motion";
import { MobileCtas } from "@/components/landing/HeroMobile";
import { INTEGRATIONS } from "./integrations";
import LATEST_POSTS from "@/content/blogs/latest.json";
import type { BlogCategory } from "@/content/blogs";
import type { Locale } from "@/i18n/routing";
import "./header.css";

const LOGO = "/design/a0624d387c799bef34880b03ced88e69.webp";

import { ROUTES } from "./routes";
import { useMagnetic } from "./useMagnetic";

export { ROUTES };

/** Translation key of a site link label (messages/<locale>/common.json → links). */
export type LinkKey = keyof Messages["common"]["links"];

/**
 * A menu / footer link. `k` names its translated label; `raw` overrides it with an untranslated
 * brand name (integration partners); `desc` shows the link's description from common.linkDesc.
 */
export type LinkItem = { k: LinkKey; href: string; desc?: boolean; head?: boolean; raw?: string };

/** Integration pages, in the order the design lists them (Features menu, mobile menu). */
export const INTEGRATION_LINKS: LinkItem[] = INTEGRATIONS.map((i) => ({ k: "integrations", raw: i.name, href: i.href }));

type MenuKey = "products" | "features" | "resources";

const L = (k: LinkKey, href: string, desc?: boolean): LinkItem => ({ k, href, desc });

/** Returns the visible label (and description) of a LinkItem in the current language. */
export function useLinkText() {
    const t = useTranslations("common");
    return {
        label: (l: LinkItem) => l.raw ?? t(`links.${l.k}`),
        desc: (l: LinkItem) => (l.desc ? t(`linkDesc.${l.k as keyof Messages["common"]["linkDesc"]}`) : undefined),
    };
}

const TABS: { key: keyof Messages["common"]["nav"]; href?: string; menu?: MenuKey }[] = [
    { key: "products", menu: "products" },
    { key: "features", menu: "features" },
    { key: "resources", menu: "resources" },
    { key: "pricing", href: ROUTES.pricing },
    { key: "contact", href: ROUTES.contact },
];

function Arrow({ size = 18, stroke = "#0c0c10", width = 2 }: { size?: number; stroke?: string; width?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14" />
            <path d="m13 6 6 6-6 6" />
        </svg>
    );
}

/* ---------------------------------------------------------------- Desktop menus
 * One compact card under the bar. Each menu shows a few icon-led items with a one-line description, so a
 * hover reads at a glance; the card resizes and slides between menus (see Header).
 */

type IconName = "diamond" | "gem" | "memo" | "layouts" | "finance" | "factory" | "contacts" | "sliders" | "form" | "onboard" | "docs" | "review" | "shield" | "play" | "help" | "plug" | "box";
const ICON_PATHS: Record<IconName, ReactNode> = {
    diamond: <path d="M6 3h12l4 6-10 12L2 9zM2 9h20M10 3 8 9l4 12 4-12-2-6" />,
    gem: <path d="M12 2 4 7v10l8 5 8-5V7zM4 7l8 5 8-5M12 12v10" />,
    memo: <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M8 13h8M8 17h5" />,
    layouts: <path d="M4 4h7v7H4zM13 4h7v4h-7zM13 10h7v10h-7zM4 13h7v7H4z" />,
    finance: <path d="M3 7h18v12H3zM3 11h18M7 15h3" />,
    factory: <path d="M3 21V10l6 4V10l6 4V6l6 3v12zM7 18h2M12 18h2M17 18h2" />,
    contacts: <path d="M16 20v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 20v-1a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />,
    sliders: <path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6" />,
    form: <path d="M9 3h6v4H9zM16 5h2a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2M8 12h8M8 16h5" />,
    onboard: <path d="M15 20v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1M8.5 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M19 8v6M16 11h6" />,
    docs: <path d="M8 3h8l4 4v11a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2M16 3v4h4M2 8v12a2 2 0 0 0 2 2h10" />,
    review: <path d="M9 11l3 3 8-8M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9" />,
    shield: <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5" />,
    play: <path d="M8 5.5v13l10.5-6.5z" />,
    help: <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.3M12 17h.01" />,
    plug: <path d="M9 7H6a4 4 0 0 0 0 8h3M15 7h3a4 4 0 0 1 0 8h-3M8 11h8" />,
    box: <path d="M21 8 12 3 3 8v8l9 5 9-5zM3 8l9 5 9-5M12 13v8" />,
};
function MenuIcon({ name, size = 18 }: { name: IconName; size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {ICON_PATHS[name]}
        </svg>
    );
}
const FEATURE_ICONS: Partial<Record<LinkKey, IconName>> = {
    diamond: "diamond",
    gem: "gem",
    memo: "memo",
    layouts: "layouts",
    finance: "finance",
    manufacturing: "factory",
    contacts: "contacts",
    customisations: "sliders",
    kycForms: "form",
    kycOnboarding: "onboard",
    kycDocuments: "docs",
    kycReview: "review",
};

/** Each menu icon has its own colour: a soft tint of it behind the icon, filling with it on hover. */
const ICON_HUES: Partial<Record<IconName, string>> = {
    diamond: "#0284c7",
    gem: "#7c3aed",
    memo: "#d97706",
    layouts: "#0d9488",
    finance: "#059669",
    factory: "#ea580c",
    contacts: "#e11d48",
    sliders: "#4f46e5",
    form: "#2563eb",
    onboard: "#16a34a",
    docs: "#ca8a04",
    review: "#9333ea",
    play: "#e11d48",
    help: "#2563eb",
    plug: "#0d9488",
    shield: "#16a34a",
};

/** Items rise in one after another each time a menu opens or changes. */
const itemVariants = {
    hidden: { opacity: 0, y: 6 },
    show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.24, ease: EASE, delay: 0.02 + i * 0.015 } }),
};
function Item({ i, children, style }: { i: number; children: ReactNode; style?: CSSProperties }) {
    return (
        <motion.div custom={i} variants={itemVariants} initial="hidden" animate="show" style={style}>
            {children}
        </motion.div>
    );
}

const kicker: CSSProperties = { display: "block", padding: "2px 10px 6px", fontSize: 11.5, fontWeight: 600, letterSpacing: "0.16em", textTransform: "uppercase", color: "#7a827e" };

/** A menu entry: icon tile, title, optional one-line description; an arrow slides in on hover. */
function MenuRow({ href, icon, title, desc, accent = false }: { href: string; icon: IconName; title: string; desc?: string; accent?: boolean }) {
    return (
        <Link className={desc ? "cl-row" : "cl-row cl-row-compact"} href={href}>
            <span
                className={accent ? "cl-row-icon cl-row-icon-accent" : ICON_HUES[icon] ? "cl-row-icon cl-row-icon-hue" : "cl-row-icon"}
                style={!accent && ICON_HUES[icon] ? ({ "--hue": ICON_HUES[icon] } as CSSProperties) : undefined}
            >
                <MenuIcon name={icon} size={desc ? 19 : 16} />
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: 2, minWidth: 0 }}>
                <span className="cl-row-title">{title}</span>
                {desc && <span className="cl-row-desc">{desc}</span>}
            </span>
            {desc && (
                <span className="cl-row-arrow" aria-hidden="true">
                    <Arrow size={15} stroke="#245c3e" />
                </span>
            )}
        </Link>
    );
}

/* Product screenshots shown in the menus (small copies of the design's screens, public/design/menu). */
const SHOTS = {
    diamond: "/design/menu/diamond-inventory.webp",
    gem: "/design/menu/gem-inventory.webp",
    overview: "/design/menu/business-overview.webp",
};
/** Warms the menu images once, the first time the pointer reaches the header. */
let shotsWarm = false;
function warmShots() {
    if (shotsWarm) return;
    shotsWarm = true;
    Object.values(SHOTS).forEach((src) => {
        const img = new Image();
        img.decoding = "async";
        img.src = src;
    });
}

/** A product window peeking into a card: rounded, shadowed, running off the card's right and bottom edges. */
function Shot({ src, pos = "left top" }: { src: string; pos?: string }) {
    return (
        <span className="cl-shot">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" decoding="async" style={{ objectPosition: pos }} />
        </span>
    );
}

const KYC_ROWS: [string, string, keyof Messages["common"]["kycStatus"], string][] = [
    ["S", "Shah Diamonds", "approved", "#e3f1e7|#245c3e"],
    ["G", "Gemline LLP", "inReview", "#e6eefc|#1f4fa8"],
    ["A", "Aurum Jewels", "docsPending", "#fdf0d8|#8a5300"],
    ["N", "Navkar Gems", "renewalDue", "#fde7e7|#a12c2c"],
    ["O", "Orion Jewellers", "formSent", "#f0f2f1|#3a403d"],
];

/** The KYC Submissions screen, drawn small, for the KYC product card. */
function KycScreen() {
    const t = useTranslations("common");
    return (
        <span className="cl-shot cl-kyc" role="img" aria-label={t("menu.kycScreen.label")}>
            <span className="cl-kyc-head">
                <span>{t("menu.kycScreen.title")}</span>
                <span className="cl-kyc-btn">{t("menu.kycScreen.assign")}</span>
            </span>
            {KYC_ROWS.map(([initial, name, status, colors]) => {
                const [bg, fg] = colors.split("|");
                return (
                    <span key={name} className="cl-kyc-row">
                        <span className="cl-kyc-av">{initial}</span>
                        <span className="cl-kyc-name">{name}</span>
                        <span className="cl-kyc-tag" style={{ background: bg, color: fg }}>
                            {t(`kycStatus.${status}`)}
                        </span>
                    </span>
                );
            })}
        </span>
    );
}

/** A product: a preview of its screen on top, then its icon, name and one line on what it does. */
function ProductCard({ href, icon, title, desc, children }: { href: string; icon: IconName; title: string; desc?: string; children: ReactNode }) {
    return (
        <Link href={href} className="cl-prod-card">
            <span className="cl-prod-frame">{children}</span>
            <span className="cl-prod-body">
                <span className="cl-row-icon cl-row-icon-accent">
                    <MenuIcon name={icon} size={18} />
                </span>
                <span style={{ display: "flex", flexDirection: "column", gap: 2, minWidth: 0 }}>
                    <span className="cl-row-title">{title}</span>
                    {desc && <span className="cl-row-desc">{desc}</span>}
                </span>
                <span className="cl-row-arrow" aria-hidden="true">
                    <Arrow size={15} stroke="#245c3e" />
                </span>
            </span>
        </Link>
    );
}

/** The menus' footer line: every package has every feature, with the ways to compare or see it. */
function PlanStrip({ i }: { i: number }) {
    const t = useTranslations("common");
    return (
        <Item i={i} style={{ gridColumn: "1 / -1" }}>
            <div className="cl-strip">
                <span className="cl-strip-text">{t("menu.features.banner")}</span>
                <span style={{ display: "flex", alignItems: "center", gap: 18, flex: "none" }}>
                    <Link href={ROUTES.pricing} className="cl-strip-link">
                        {t("menu.products.compare")} <Arrow size={14} stroke="#245c3e" />
                    </Link>
                    <Link href={ROUTES.demo} className="cl-strip-btn">
                        {t("links.demo")}
                    </Link>
                </span>
            </div>
        </Item>
    );
}

function ProductsPanel() {
    const t = useTranslations("common");
    const lt = useLinkText();
    const inv = L("inventory", ROUTES.inventory, true);
    const kyc = L("kyc", ROUTES.kyc, true);
    return (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 10, padding: 10 }}>
            <span style={{ ...kicker, gridColumn: "1 / -1", paddingTop: 12, paddingBottom: 0 }}>{t("menu.products.kicker")}</span>
            <Item i={0}>
                <ProductCard href={inv.href} icon="diamond" title={lt.label(inv)} desc={lt.desc(inv)}>
                    <Shot src={SHOTS.diamond} />
                </ProductCard>
            </Item>
            <Item i={1}>
                <ProductCard href={kyc.href} icon="shield" title={lt.label(kyc)} desc={lt.desc(kyc)}>
                    <KycScreen />
                </ProductCard>
            </Item>
            <PlanStrip i={2} />
        </div>
    );
}

function FeaturesPanel() {
    const t = useTranslations("common.menu.features");
    const lt = useLinkText();
    return (
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.3fr) minmax(0, 1fr)", gap: 6, padding: 10 }}>
            <div style={{ paddingTop: 10, display: "flex", flexDirection: "column" }}>
                <span style={kicker}>{t("inventoryKicker")}</span>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}>
                    {INVENTORY_FEATURE_LINKS.map((l, i) => (
                        <Item key={l.href} i={i}>
                            <MenuRow href={l.href} icon={FEATURE_ICONS[l.k] ?? "box"} title={lt.label(l)} />
                        </Item>
                    ))}
                </div>
                {/* the inventory screen, peeking out of a card that leads to every inventory feature */}
                <Item i={8} style={{ flex: 1, display: "flex", padding: "10px 4px 0" }}>
                    <Link href={ROUTES.inventory} className="cl-feat-preview">
                        <span style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", gap: 4, maxWidth: "44%" }}>
                            <span className="cl-row-title">{lt.label(L("inventory", ROUTES.inventory))}</span>
                            <span className="cl-row-desc">{lt.desc(L("inventory", ROUTES.inventory, true))}</span>
                            <span className="cl-more" style={{ margin: "8px 0 0" }}>
                                {t("exploreAll")} <Arrow size={14} stroke="#245c3e" />
                            </span>
                        </span>
                        <Shot src={SHOTS.gem} />
                    </Link>
                </Item>
            </div>
            <div className="cl-pop-side">
                <span style={kicker}>{t("kycKicker")}</span>
                {KYC_FEATURE_LINKS.map((l, i) => (
                    <Item key={l.href} i={8 + i}>
                        <MenuRow href={l.href} icon={FEATURE_ICONS[l.k] ?? "box"} title={lt.label(l)} />
                    </Item>
                ))}
                <span style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 6, paddingTop: 12 }}>
                    <span style={{ ...kicker, paddingRight: 0, letterSpacing: "0.1em" }}>{t("integrationsKicker")}</span>
                    <Link href={ROUTES.integrations} className="cl-kicker-link">
                        {lt.label(L("allIntegrations", ROUTES.integrations))} <span aria-hidden="true">→</span>
                    </Link>
                </span>
                <Item i={12} style={{ display: "flex", flexWrap: "wrap", gap: 6, padding: "0 12px" }}>
                    {INTEGRATIONS.map((it) => (
                        <Link key={it.href} href={it.href} className="cl-chip" title={it.name}>
                            <span className="cl-chip-mono" aria-hidden="true">
                                {it.mono}
                            </span>
                            {it.name}
                        </Link>
                    ))}
                </Item>
            </div>
        </div>
    );
}

const LEARN: { title: LinkKey; desc: "walkthroughDesc" | "faqDesc" | "integrationsDesc"; href: string; icon: IconName }[] = [
    { title: "walkthrough", desc: "walkthroughDesc", href: ROUTES.walkthrough, icon: "play" },
    { title: "faq", desc: "faqDesc", href: ROUTES.faq, icon: "help" },
    { title: "integrations", desc: "integrationsDesc", href: ROUTES.integrations, icon: "plug" },
];

// Article thumbnails reuse the product screens, each cropped to a different corner.
const POST_THUMBS = [
    { src: SHOTS.diamond, pos: "30% 18%" },
    { src: SHOTS.gem, pos: "40% 18%" },
    { src: SHOTS.overview, pos: "45% 20%" },
];
// The newest posts in the page's language (src/content/blogs/latest.json, written by scripts/import-blogs.py).
type LatestPost = { slug: string; title: string; category: BlogCategory; date: string; readMinutes: number };
function useArticles() {
    const locale = useLocale() as Locale;
    const format = useFormatter();
    return ((LATEST_POSTS as Record<string, LatestPost[]>)[locale] ?? []).slice(0, 3).map((b, i) => ({
        tag: b.category,
        title: b.title,
        date: format.dateTime(new Date(`${b.date}T00:00:00Z`), { month: "short", day: "numeric", timeZone: "UTC" }),
        minutes: b.readMinutes,
        href: `/blogs/${b.slug}`,
        thumb: POST_THUMBS[i % POST_THUMBS.length],
    }));
}

function ResourcesPanel() {
    const t = useTranslations("common.menu.resources");
    const tl = useTranslations("common.links");
    const articles = useArticles();
    return (
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 0.95fr) minmax(0, 1.2fr) minmax(0, 0.95fr)", gap: 6, padding: 10 }}>
            <div style={{ paddingTop: 10 }}>
                <span style={kicker}>{t("learn")}</span>
                {LEARN.map((it, i) => (
                    <Item key={it.title} i={i}>
                        <MenuRow href={it.href} icon={it.icon} title={tl(it.title)} desc={t(it.desc)} accent={i === 0} />
                    </Item>
                ))}
            </div>
            <div className="cl-pop-side">
                <span style={kicker}>{t("blogsKicker")}</span>
                {articles.map((a, i) => (
                    <Item key={a.href} i={3 + i}>
                        <Link href={a.href} className="cl-post">
                            <span className="cl-post-thumb">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={a.thumb.src} alt="" decoding="async" style={{ objectPosition: a.thumb.pos }} />
                            </span>
                            <span style={{ display: "flex", flexDirection: "column", gap: 3, minWidth: 0 }}>
                                <span className="cl-post-tag">
                                    {tl(a.tag)}
                                    <span className="cl-post-meta">{` · ${a.date} · ${t("minRead", { minutes: a.minutes })}`}</span>
                                </span>
                                <span className="cl-post-title">{a.title}</span>
                            </span>
                        </Link>
                    </Item>
                ))}
                <Item i={6}>
                    <Link href={ROUTES.blogs} className="cl-more">
                        {t("viewAllArticles")} <Arrow size={14} stroke="#245c3e" />
                    </Link>
                </Item>
            </div>
            <Item i={7} style={{ display: "flex", paddingTop: 10 }}>
                <Link href={ROUTES.walkthrough} className="cl-video">
                    <span style={{ ...kicker, padding: "0 4px 10px" }}>{t("featured")}</span>
                    <span className="cl-video-frame">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={SHOTS.overview} alt={t("featuredAlt")} decoding="async" />
                        <span className="cl-video-play" aria-hidden="true">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="#245c3e" aria-hidden="true">
                                <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" />
                            </svg>
                        </span>
                        <span className="cl-video-badge">{t("featuredBadge")}</span>
                    </span>
                    <span className="cl-video-title">{t("featuredTitle")}</span>
                    <span className="cl-row-desc" style={{ padding: "0 4px" }}>{t("featuredText")}</span>
                    <span className="cl-more" style={{ margin: "6px 4px 0" }}>
                        {t("watch")} <Arrow size={14} stroke="#245c3e" />
                    </span>
                </Link>
            </Item>
        </div>
    );
}

/** CaratLogic Inventory feature pages, in the design's order (Features menu, mobile menu, footer). */
export const INVENTORY_FEATURE_LINKS: LinkItem[] = [
    L("diamond", ROUTES.diamond),
    L("gem", ROUTES.gem),
    L("memo", ROUTES.memo),
    L("layouts", ROUTES.layouts),
    L("finance", ROUTES.finance),
    L("manufacturing", ROUTES.manufacturing),
    L("contacts", ROUTES.contacts),
    L("customisations", ROUTES.customisations),
];

/** CaratLogic KYC feature pages (Features menu, mobile menu, footer). */
export const KYC_FEATURE_LINKS: LinkItem[] = [L("kycForms", ROUTES.kycForms), L("kycOnboarding", ROUTES.kycOnboarding), L("kycDocuments", ROUTES.kycDocuments), L("kycReview", ROUTES.kycReview)];

const PANEL_W: Record<MenuKey, number> = { products: 660, features: 840, resources: 940 };
const MENU_ORDER: MenuKey[] = ["products", "features", "resources"];

/* ---------------------------------------------------------------- Mobile menu (MenuMobile design) */

type MobileItem = { key: keyof Messages["common"]["nav"]; href?: string; links?: LinkItem[] };

/** A `head` entry renders as a small sub-heading inside an open section (design's H(...) rows). */
const H = (k: LinkKey): LinkItem => ({ k, href: "", head: true });

const MOBILE_ITEMS: MobileItem[] = [
    { key: "products", links: [L("inventory", ROUTES.inventory, true), L("kyc", ROUTES.kyc, true)] },
    {
        key: "features",
        links: [H("inventory"), ...INVENTORY_FEATURE_LINKS, H("integrations"), ...INTEGRATION_LINKS, L("allIntegrations", ROUTES.integrations), H("kyc"), ...KYC_FEATURE_LINKS],
    },
    { key: "resources", links: [L("blogs", ROUTES.blogs), L("guides", ROUTES.guides), L("walkthrough", ROUTES.walkthrough)] },
    { key: "pricing", href: ROUTES.pricing },
    { key: "contact", href: ROUTES.contact },
];

function MobileMenu({ onClose }: { onClose: () => void }) {
    const reduce = useReducedMotion();
    const t = useTranslations("common");
    const lt = useLinkText();
    const locale = useLocale();
    const pathname = usePathname();
    const [section, setSection] = useState<string | null>("products");

    return (
        <motion.div
            className="cl-mobile"
            role="dialog"
            aria-modal="true"
            aria-label={t("nav.menu")}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: EASE }}
            style={{ position: "fixed", inset: 0, zIndex: 60, height: "100dvh", boxSizing: "border-box", color: "#111114", background: "#ffffff", flexDirection: "column" }}
        >
            {/* header */}
            <div style={{ flex: "none", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 16px", borderBottom: "1px solid #eceeed" }}>
                <Link href="/" aria-label={t("brand.home")} style={{ display: "flex" }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={LOGO} alt="CaratLogic" style={{ height: 38, width: "auto", display: "block" }} />
                </Link>
                <motion.button
                    type="button"
                    className="cl-x"
                    aria-label={t("nav.closeMenu")}
                    onClick={onClose}
                    initial={reduce ? false : { rotate: -90, scale: 0.6 }}
                    animate={{ rotate: 0, scale: 1 }}
                    transition={{ type: "spring", stiffness: 420, damping: 26 }}
                    style={{ width: 44, height: 44, borderRadius: 999, border: "none", background: "#111827", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                        <path d="M6 6l12 12" />
                        <path d="M18 6 6 18" />
                    </svg>
                </motion.button>
            </div>

            {/* menu */}
            <nav aria-label={t("nav.main")} style={{ flex: 1, overflowY: "auto", padding: "8px 20px 20px" }}>
                {MOBILE_ITEMS.map((it, i) => {
                    const on = section === it.key;
                    const panelId = `site-mm-${it.key}`;
                    return (
                        <motion.div
                            key={it.key}
                            initial={reduce ? false : { opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.35, ease: EASE, delay: 0.06 + i * 0.05 }}
                            style={{ borderBottom: "1px solid #eceeed" }}
                        >
                            {it.links ? (
                                <>
                                    <button
                                        type="button"
                                        className="cl-acc"
                                        aria-expanded={on}
                                        aria-controls={panelId}
                                        onClick={() => setSection(on ? null : it.key)}
                                        style={{ width: "100%", minHeight: 60, display: "flex", alignItems: "center", justifyContent: "space-between", padding: 0, border: "none", background: "transparent", cursor: "pointer", fontFamily: "inherit", textAlign: "left" }}
                                    >
                                        <span style={{ fontSize: 20, fontWeight: 600, letterSpacing: "-0.02em", color: on ? "#245c3e" : "#0c0c10", transition: "color .2s ease" }}>{t(`nav.${it.key}`)}</span>
                                        <span style={{ width: 32, height: 32, borderRadius: 999, display: "flex", alignItems: "center", justifyContent: "center", background: on ? "#111827" : "#f1f3f2", transition: "background-color .2s ease" }}>
                                            <motion.svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={on ? "#ffffff" : "#111827"} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" animate={{ rotate: on ? 180 : 0 }} transition={{ duration: 0.2, ease: "easeOut" }}>
                                                <path d="m6 9 6 6 6-6" />
                                            </motion.svg>
                                        </span>
                                    </button>
                                    <AnimatePresence initial={false}>
                                        {on && (
                                            <motion.div
                                                id={panelId}
                                                key="links"
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: reduce ? 0 : 0.3, ease: EASE }}
                                                style={{ overflow: "hidden" }}
                                            >
                                                <ul style={{ listStyle: "none", margin: 0, padding: "0 0 16px", display: "flex", flexDirection: "column", gap: 4 }}>
                                                    {it.links.map((l) =>
                                                        l.head ? (
                                                            <li key={`h-${l.k}`}>
                                                                <span style={{ display: "block", padding: "10px 4px 2px", fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#6b736f" }}>{lt.label(l)}</span>
                                                            </li>
                                                        ) : (
                                                        <li key={l.raw ?? l.k}>
                                                            <Link href={l.href} style={{ display: "flex", flexDirection: "column", gap: 2, padding: "10px 12px", borderRadius: 12, background: "#f6f7f7" }}>
                                                                <span style={{ fontSize: 15, fontWeight: 600, color: "#0c0c10" }}>{lt.label(l)}</span>
                                                                {l.desc && <span style={{ fontSize: 12, lineHeight: 1.4, color: "#6b736f" }}>{lt.desc(l)}</span>}
                                                            </Link>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </>
                            ) : (
                                <Link href={it.href ?? "/"} style={{ minHeight: 60, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                                    <span style={{ fontSize: 20, fontWeight: 600, letterSpacing: "-0.02em", color: "#0c0c10" }}>{t(`nav.${it.key}`)}</span>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8a908d" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="m9 6 6 6-6 6" />
                                    </svg>
                                </Link>
                            )}
                        </motion.div>
                    );
                })}

                {/* contact */}
                <motion.div
                    initial={reduce ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: EASE, delay: 0.34 }}
                    style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 10 }}
                >
                    <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: "#6b736f" }}>{t("menu.mobile.talkToUs")}</span>
                    <a href="mailto:hello@caratlogic.com" style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 15, color: "#111114" }}>
                        <span style={{ width: 36, height: 36, borderRadius: 10, background: "#eef6f0", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#317a51" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <rect x="3" y="5" width="18" height="14" rx="2" />
                                <path d="m3 7 9 6 9-6" />
                            </svg>
                        </span>
                        hello@caratlogic.com
                    </a>
                    <a href="tel:+32499712725" style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 15, color: "#111114" }}>
                        <span style={{ width: 36, height: 36, borderRadius: 10, background: "#eef6f0", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#317a51" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
                            </svg>
                        </span>
                        +32 499 71 27 25
                    </a>
                </motion.div>

                {/* language */}
                <motion.div
                    initial={reduce ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: EASE, delay: 0.4 }}
                    style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 10 }}
                >
                    <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: "#6b736f" }}>{t("menu.mobile.language")}</span>
                    <ul aria-label={t("menu.mobile.chooseLanguage")} style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(3, minmax(0,1fr))", gap: 8 }}>
                        {routing.locales.map((code) => {
                            const current = code === locale;
                            return (
                                <li key={code}>
                                    <Link
                                        href={pathname}
                                        locale={code}
                                        lang={code}
                                        hrefLang={code}
                                        aria-current={current || undefined}
                                        onClick={onClose}
                                        style={{ minHeight: 52, display: "flex", flexDirection: "column", justifyContent: "center", gap: 1, padding: "8px 10px", borderRadius: 12, border: `1px solid ${current ? "#317a51" : "#e3e6e5"}`, background: current ? "#eef6f0" : "#ffffff", boxSizing: "border-box" }}
                                    >
                                        <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 12, fontWeight: 700, letterSpacing: "0.04em", color: "#245c3e" }}>
                                            {code.toUpperCase()}
                                            {current && <CheckIcon />}
                                        </span>
                                        <span style={{ fontSize: 14, fontWeight: 500, color: "#1d2320" }}>{LOCALE_LABELS[code]}</span>
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </motion.div>
            </nav>

            {/* bottom actions */}
            <motion.div
                initial={reduce ? false : { y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.4, ease: EASE, delay: 0.15 }}
                style={{ flex: "none", padding: "12px 16px 22px", borderTop: "1px solid #eceeed", display: "flex", gap: 8, background: "#ffffff" }}
            >
                <MobileCtas elevated={false} />
            </motion.div>
        </motion.div>
    );
}

/* ---------------------------------------------------------------- Top strip (design: "top strip: book an appointment · announcement · language") */


function GlobeIcon() {
    return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18" />
            <path d="M12 3a14 14 0 0 1 0 18" />
            <path d="M12 3a14 14 0 0 0 0 18" />
        </svg>
    );
}

function CheckIcon() {
    return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#245c3e" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m5 12 5 5L20 7" />
        </svg>
    );
}

/** Language dropdown at the right of the top strip. */
function LanguageMenu({ disabled }: { disabled: boolean }) {
    const reduce = useReducedMotion();
    const t = useTranslations("common.strip");
    const locale = useLocale();
    const pathname = usePathname();
    const [openState, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);
    // The strip collapses on scroll; a collapsed strip never shows the menu.
    const open = openState && !disabled;

    useEffect(() => {
        if (!open) return;
        const onDown = (e: PointerEvent) => {
            if (!ref.current?.contains(e.target as Node)) setOpen(false);
        };
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpen(false);
        };
        document.addEventListener("pointerdown", onDown);
        document.addEventListener("keydown", onKey);
        return () => {
            document.removeEventListener("pointerdown", onDown);
            document.removeEventListener("keydown", onKey);
        };
    }, [open]);

    return (
        <div ref={ref} style={{ position: "relative", justifySelf: "end" }}>
            <button
                type="button"
                className="cl-lang-btn"
                aria-haspopup="true"
                aria-expanded={open}
                aria-label={t("changeLanguage", { language: LOCALE_LABELS[locale] })}
                onClick={() => setOpen((o) => !o)}
                tabIndex={disabled ? -1 : undefined}
                style={{ display: "flex", alignItems: "center", gap: 6, minHeight: 26, padding: "0 10px", borderRadius: 999, border: "1px solid rgba(255,255,255,0.35)", background: open ? "rgba(255,255,255,0.14)" : "transparent", fontFamily: "inherit", fontSize: 13, fontWeight: 600, color: "#ffffff", cursor: "pointer" }}
            >
                <GlobeIcon />
                <span>{LOCALE_LABELS[locale]}</span>
                <motion.svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2, ease: "easeOut" }}>
                    <path d="m6 9 6 6 6-6" />
                </motion.svg>
            </button>
            <AnimatePresence>
                {open && (
                    <motion.ul
                        key="langs"
                        initial={reduce ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={reduce ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.97 }}
                        transition={{ duration: 0.16, ease: EASE }}
                        style={{ position: "absolute", right: 0, top: "calc(100% + 8px)", zIndex: 40, listStyle: "none", margin: 0, padding: 6, width: 210, borderRadius: 16, background: "#ffffff", border: "1px solid #e3e6e5", boxShadow: "0 24px 48px rgba(16,24,20,0.16)", boxSizing: "border-box", transformOrigin: "top right" }}
                    >
                        {routing.locales.map((code) => {
                            const current = code === locale;
                            return (
                                <li key={code}>
                                    <Link
                                        href={pathname}
                                        locale={code}
                                        lang={code}
                                        hrefLang={code}
                                        aria-current={current || undefined}
                                        className="cl-lang-opt"
                                        onClick={() => setOpen(false)}
                                        style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, minHeight: 40, padding: "8px 12px", borderRadius: 10, fontSize: 15, fontWeight: current ? 600 : 500, color: "#1d2320" }}
                                    >
                                        <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                            <span style={{ width: 26, fontSize: 12, fontWeight: 700, letterSpacing: "0.04em", color: "#6b736f" }}>{code.toUpperCase()}</span>
                                            {LOCALE_LABELS[code]}
                                        </span>
                                        {current && <CheckIcon />}
                                    </Link>
                                </li>
                            );
                        })}
                    </motion.ul>
                )}
            </AnimatePresence>
        </div>
    );
}

/** Green strip above the nav: shown only while the page is scrolled to the very top. */
function AnnouncementBar({ show }: { show: boolean }) {
    const reduce = useReducedMotion();
    const t = useTranslations("common.strip");
    // Clip while collapsing/expanding; let the language menu overflow once fully open.
    const [settled, setSettled] = useState(show);

    const discover = (tab: boolean) => (
        <Link href={ROUTES.inventory} className="cl-sl" tabIndex={tab ? undefined : -1} style={{ color: "#ffffff", fontWeight: 600, textDecoration: "underline", textUnderlineOffset: 3 }}>
            {t("discover")}
        </Link>
    );

    return (
        <motion.div
            initial={false}
            animate={{ height: show ? 36 : 0, opacity: show ? 1 : 0 }}
            transition={{ duration: reduce ? 0 : 0.4, ease: [0.32, 0.72, 0, 1] }}
            onAnimationStart={() => setSettled(false)}
            onAnimationComplete={() => setSettled(show)}
            className="cl-announce"
            role="region"
            aria-label={t("region")}
            aria-hidden={!show}
            style={{ position: "relative", zIndex: 30, overflow: show && settled ? "visible" : "hidden", background: "#245c3e", color: "#ffffff", pointerEvents: show ? undefined : "none" }}
        >
            {/* wide screens: book an appointment · announcement · language */}
            <div className="cl-strip-full" style={{ maxWidth: 1280, margin: "0 auto", padding: "4px 24px", height: 36, gridTemplateColumns: "minmax(0,1fr) auto minmax(0,1fr)", alignItems: "center", gap: 24, boxSizing: "border-box" }}>
                <Link href={ROUTES.demo} className="cl-sl" tabIndex={show ? undefined : -1} style={{ justifySelf: "start", display: "flex", alignItems: "center", gap: 7, fontSize: 13, fontWeight: 600, color: "#ffffff" }}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="3" y="5" width="18" height="16" rx="2" />
                        <path d="M16 3v4" />
                        <path d="M8 3v4" />
                        <path d="M3 11h18" />
                    </svg>
                    {t("appointment")}
                </Link>
                <p style={{ margin: 0, fontSize: 13, lineHeight: 1.4, color: "#ffffff", textAlign: "center", whiteSpace: "nowrap" }}>
                    {t("announcement")}
                    {discover(show)}
                </p>
                <LanguageMenu disabled={!show} />
            </div>

            {/* narrow screens: scrolling announcement (mobile design) */}
            <div className="cl-strip-mq" style={{ height: 36, alignItems: "center", overflow: "hidden", whiteSpace: "nowrap" }}>
                <motion.div
                    style={{ display: "flex", alignItems: "center", minWidth: "max-content" }}
                    animate={reduce ? undefined : { x: ["0%", "-50%"] }}
                    transition={{ repeat: Infinity, ease: "linear", duration: 25 }}
                >
                    {[0, 1, 2, 3].map((i) => (
                        <span key={i} aria-hidden={i > 0 || undefined} style={{ fontSize: 13, paddingLeft: 16, paddingRight: 32 }}>
                            {t("announcement")}
                            {discover(show && i === 0)}
                        </span>
                    ))}
                </motion.div>
            </div>
        </motion.div>
    );
}

/* ---------------------------------------------------------------- Header */

/**
 * Site header, rendered once in the root layout: the announcement bar (shown only while the page
 * is scrolled to the very top) above the navigation bar. It is fixed, so <HeaderSpacer /> reserves
 * its full height in the page flow — content never jumps when the announcement collapses.
 */
export function Header() {
    const reduce = useReducedMotion();
    // buttons marked data-magnetic (here and in the hero) lean towards the pointer
    useMagnetic();
    const tc = useTranslations("common");
    const [open, setOpen] = useState<MenuKey | null>(null);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [atTop, setAtTop] = useState(true);
    const [hoverTab, setHoverTab] = useState<string | null>(null);
    // where the menu card sits: centred under its tab, kept inside the bar; `dir` slides content between menus
    const [anchor, setAnchor] = useState({ x: 0, wrapW: 0, dir: 1 });
    const [panelH, setPanelH] = useState<number | null>(null);
    const wrapRef = useRef<HTMLDivElement>(null);
    const { scrollY, scrollYProgress } = useScroll();

    const openMenu = (menu: MenuKey, el: HTMLElement) => {
        const wrap = wrapRef.current;
        if (wrap) {
            const w = wrap.getBoundingClientRect();
            const r = el.getBoundingClientRect();
            const dir = open ? Math.sign(MENU_ORDER.indexOf(menu) - MENU_ORDER.indexOf(open)) || 1 : 1;
            setAnchor({ x: r.left + r.width / 2 - w.left, wrapW: w.width, dir });
        }
        setOpen(menu);
    };

    useMotionValueEvent(scrollY, "change", (y) => setAtTop(y <= 10));

    useEffect(() => {
        if (!open && !mobileOpen) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setOpen(null);
                setMobileOpen(false);
            }
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open, mobileOpen]);

    // Lock page scroll behind the full-screen mobile menu.
    useEffect(() => {
        if (!mobileOpen) return;
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = prev;
        };
    }, [mobileOpen]);

    // Following any link inside the header closes whichever menu is open.
    const closeOnLink = (e: MouseEvent) => {
        if ((e.target as Element).closest("a")) {
            setOpen(null);
            setMobileOpen(false);
        }
    };


    return (
        <motion.header
            className="site-header"
            data-cursor="system"
            onMouseLeave={() => setOpen(null)}
            onPointerEnter={warmShots}
            onClickCapture={closeOnLink}
            style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 50 }}
        >
            <AnnouncementBar show={atTop && !mobileOpen} />

            {/* the bar: a plain white strip holding the logo, the tabs and the two calls to action */}
            <div className="cl-shell">
            {/* reading progress along the bar's bottom edge, across the full width of the window */}
            <motion.div
                aria-hidden="true"
                className="cl-progress"
                initial={false}
                animate={{ opacity: mobileOpen ? 0 : 1 }}
                transition={{ duration: 0.2 }}
                style={{ scaleX: scrollYProgress }}
            />
            <div ref={wrapRef} className="cl-wrap">
                <div className="cl-bar">
                    <Link href="/" aria-label={tc("brand.home")} className="cl-logo-link" onMouseEnter={() => setOpen(null)}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img className="cl-logo" src={LOGO} alt="CaratLogic" />
                    </Link>

                    {/* one soft highlight slides to the tab under the pointer (or the open menu's) */}
                    <nav className="cl-links cl-track" aria-label={tc("nav.main")} onMouseLeave={() => setHoverTab(null)}>
                        {TABS.map((t) => {
                            const on = t.menu !== undefined && open === t.menu;
                            const lit = hoverTab ? hoverTab === t.key : on;
                            const pill = lit && (
                                <motion.span
                                    layoutId="site-nav-pill"
                                    aria-hidden="true"
                                    className="cl-pill"
                                    transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 520, damping: 40 }}
                                />
                            );
                            if (!t.menu) {
                                return (
                                    <Link key={t.key} href={t.href ?? "/"} className="cl-tab" onMouseEnter={() => { setOpen(null); setHoverTab(t.key); }}>
                                        {pill}
                                        <span className="cl-tab-label">{tc(`nav.${t.key}`)}</span>
                                    </Link>
                                );
                            }
                            const menu = t.menu;
                            return (
                                <button
                                    key={t.key}
                                    type="button"
                                    className={on ? "cl-tab cl-tab-on" : "cl-tab"}
                                    aria-expanded={on}
                                    aria-haspopup="true"
                                    onClick={(e) => {
                                        // A mouse already opened the menu on hover, so a click must not toggle it shut;
                                        // keyboard and touch clicks toggle.
                                        const pointer = (e.nativeEvent as PointerEvent).pointerType;
                                        if (pointer === "mouse" || !on) openMenu(menu, e.currentTarget);
                                        else setOpen(null);
                                    }}
                                    onMouseEnter={(e) => {
                                        openMenu(menu, e.currentTarget);
                                        setHoverTab(t.key);
                                    }}
                                >
                                    {pill}
                                    <span className="cl-tab-label">{tc(`nav.${t.key}`)}</span>
                                    <motion.svg className="cl-tab-label" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" animate={{ rotate: on ? 180 : 0 }} transition={{ duration: 0.2, ease: "easeOut" }}>
                                        <path d="m6 9 6 6 6-6" />
                                    </motion.svg>
                                </button>
                            );
                        })}
                    </nav>

                    <div className="cl-cta" style={{ alignItems: "center", gap: 18 }}>
                        {/* the one main action, booking a demo, is the filled pill; getting started is the quiet link */}
                        <Link href={ROUTES.contact} className="cl-demo" data-magnetic="0.5" onMouseEnter={() => setOpen(null)}>
                            {tc("cta.getStartedTitle")}
                        </Link>
                        <Link href={ROUTES.demo} className="cl-start" data-magnetic onMouseEnter={() => setOpen(null)}>
                            <span>{tc("cta.bookDemoTitle")}</span>
                            <span className="cl-start-arrow">
                                <Arrow size={16} stroke="#245c3e" width={2.2} />
                            </span>
                        </Link>
                    </div>

                    <button
                        type="button"
                        className="cl-burger"
                        aria-label={tc("nav.openMenu")}
                        aria-expanded={mobileOpen}
                        onClick={() => setMobileOpen(true)}
                        style={{ width: 42, height: 42, borderRadius: 12, border: "1px solid #e3e6e5", background: "#ffffff", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#111114" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                            <path d="M4 7h16" />
                            <path d="M4 12h16" />
                            <path d="M4 17h16" />
                        </svg>
                    </button>
                </div>

                {/* desktop menu: one card that resizes and slides between menus; its transparent top edge
                    bridges the gap from the tab, so moving the pointer down never closes it */}
                <AnimatePresence>
                    {open && (() => {
                        const w = Math.min(PANEL_W[open], Math.max(600, anchor.wrapW - 32));
                        const left = Math.max(16, Math.min(anchor.x - w / 2, anchor.wrapW - w - 16));
                        const spring = reduce ? { duration: 0 } : { type: "spring" as const, stiffness: 420, damping: 36, mass: 0.8 };
                        return (
                            <motion.div
                                key="panel"
                                className="cl-panel cl-pop-wrap"
                                initial={{ opacity: 0, y: reduce ? 0 : -6, left, width: w }}
                                animate={{ opacity: 1, y: 0, left, width: w }}
                                exit={{ opacity: 0, y: reduce ? 0 : -6, transition: { duration: 0.16 } }}
                                transition={{ ...spring, opacity: { duration: 0.18 } }}
                            >
                                <motion.div className="cl-pop" initial={false} animate={{ height: panelH ?? "auto" }} transition={spring}>
                                    {/* switching menus: the new one slides in from the side it lies on (no overlapping exit) */}
                                    <motion.div
                                        key={open}
                                        ref={(el: HTMLDivElement | null) => {
                                            if (el && el.offsetHeight !== panelH) setPanelH(el.offsetHeight);
                                        }}
                                        initial={reduce ? { opacity: 0 } : { opacity: 0, x: anchor.dir * 28 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.22, ease: EASE }}
                                        style={{ width: w }}
                                    >
                                        {open === "products" && <ProductsPanel />}
                                        {open === "features" && <FeaturesPanel />}
                                        {open === "resources" && <ResourcesPanel />}
                                    </motion.div>
                                </motion.div>
                            </motion.div>
                        );
                    })()}
                </AnimatePresence>
            </div>
            </div>

            {/* mobile menu */}
            <AnimatePresence>{mobileOpen && <MobileMenu key="mobile-menu" onClose={() => setMobileOpen(false)} />}</AnimatePresence>
        </motion.header>
    );
}

/** Reserves the fixed header's full height (announcement + bar) at the top of every page. */
export function HeaderSpacer() {
    return <div aria-hidden="true" className="site-header-spacer" />;
}
