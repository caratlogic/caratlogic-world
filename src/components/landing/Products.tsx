"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { EASE, Reveal, Stagger, StaggerItem } from "./motion";
import { ScrubHeading } from "./section2-fx";
import { SCREENS, ScreenImage } from "@/components/site/ScreenShot";
import "./products.css";

/*
 * Products (desktop, and mobile through `compact`): two product stories, Inventory and KYC.
 *
 * - Scrolling through a story fills the rail beside its three features and lights up the one being read
 *   (hovering a feature lights it up too).
 * - On desktop the screenshot stays pinned beside the features and follows along: it zooms towards the
 *   part of the app that feature is about and spotlights it with a labelled frame.
 * - The screenshot frame swings in from its side as it comes up the page.
 */

/* ---------- shared styles ---------- */

const badge: CSSProperties = { alignSelf: "flex-start", padding: "6px 14px", borderRadius: 999, border: "1px solid rgba(49,122,81,0.35)", background: "#eef6f0", fontSize: 13, fontWeight: 600, color: "#245c3e" };
const h2Style = (compact: boolean): CSSProperties => ({ margin: 0, fontSize: compact ? 30 : "clamp(32px, 3.6vw, 48px)", lineHeight: compact ? 1.12 : 1.08, fontWeight: 600, letterSpacing: "-0.03em", color: "#0c0c10" });
const lead: CSSProperties = { margin: 0, fontSize: 17, lineHeight: 1.6, color: "#5f6663" };
const detailsLink: CSSProperties = { alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: 8, marginTop: 8, fontSize: 16, fontWeight: 600, color: "#245c3e", borderBottom: "1px solid rgba(36,92,62,0.4)", paddingBottom: 3 };

function Icon({ children }: { children: ReactNode }) {
    return (
        <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {children}
        </svg>
    );
}

/* ---------- features ---------- */

/** Where in the screenshot each feature lives, as fractions of the image (x, y, w, h). */
type Region = { x: number; y: number; w: number; h: number };
type Feature = { icon: ReactNode; title: string; desc: string; region: Region };

/** Feature copy from home.products.<product>.features, zipped with its icons and screenshot regions. */
function useFeatures(product: "inventory" | "kyc", icons: ReactNode[], regions: Region[]): Feature[] {
    const t = useTranslations("home.products");
    return (t.raw(`${product}.features`) as { title: string; desc: string }[]).map((f, i) => ({ ...f, icon: icons[i], region: regions[i] }));
}

/** Which feature is being read: -1 before the list, then 0..n-1 as it scrolls up the screen. */
/** Where the desktop screenshot pins (px from the top of the viewport), and how much longer the pin lasts. */
const PIN_TOP = 120;
// a little room under the features so the last step still plays while the screenshot is pinned
const PIN_EXTRA = 180;

/**
 * Which feature is being read: the steps follow the feature list itself as it scrolls up the screen, so the
 * tour paces with the reading (about a third of a screen per step) and needs no empty space beside it.
 * Desktop (pinned screenshot) finishes a little lower on the screen, while the screenshot is still pinned.
 */
function useActiveFeature(ref: React.RefObject<HTMLElement | null>, count: number, pinned: boolean) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- motion's offset type is a template-literal union
    const offset: any = pinned ? ["start 0.78", "end 0.6"] : ["start 0.72", "end 0.5"];
    const { scrollYProgress } = useScroll({ target: ref, offset });
    const fill = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });
    const [active, setActive] = useState(-1);
    const sync = (v: number) => setActive(v <= 0.001 ? -1 : Math.min(count - 1, Math.floor(v * count)));
    useMotionValueEvent(scrollYProgress, "change", sync);
    useEffect(() => {
        const id = requestAnimationFrame(() => sync(scrollYProgress.get()));
        return () => cancelAnimationFrame(id);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    return { fill, active };
}

function FeatureList({ items, fill, active, onHover, compact }: { items: Feature[]; fill: MotionValue<number>; active: number; onHover: (i: number | null) => void; compact: boolean }) {
    const reduce = useReducedMotion();
    return (
        <Stagger style={{ position: "relative", display: "flex", flexDirection: "column", marginTop: 12 }} stagger={0.12}>
            {/* the rail fills down as the features are read */}
            <span aria-hidden="true" style={{ position: "absolute", left: 0, top: 4, bottom: 6, width: 2, borderRadius: 2, background: "#e3e9e5" }} />
            <motion.span
                aria-hidden="true"
                style={{ position: "absolute", left: 0, top: 4, bottom: 6, width: 2, borderRadius: 2, background: "linear-gradient(180deg, #7fc88f, #317a51)", transformOrigin: "50% 0%", scaleY: reduce ? 1 : fill }}
            />
            {items.map((f, i) => {
                const on = reduce || active === -1 ? i === 0 : i === active;
                const last = i === items.length - 1;
                return (
                    <StaggerItem key={f.title}>
                        <motion.div
                            onPointerEnter={(e) => e.pointerType === "mouse" && onHover(i)}
                            onPointerLeave={() => onHover(null)}
                            initial={false}
                            animate={{ opacity: on || active === -1 ? 1 : 0.42, x: on && !reduce ? 4 : 0 }}
                            transition={{ duration: 0.45, ease: EASE }}
                            style={{ display: "flex", gap: 18, padding: last ? "4px 0 6px 22px" : `4px 0 ${compact ? 26 : 56}px 22px` }}
                        >
                            <motion.span
                                initial={false}
                                animate={{ backgroundColor: on ? "#317a51" : "#f1f5f2", color: on ? "#ffffff" : "#2c6f4b", scale: on ? 1.06 : 1 }}
                                transition={{ duration: 0.4, ease: EASE }}
                                style={{ flex: "none", width: 44, height: 44, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: on ? "0 8px 18px rgba(49,122,81,0.28)" : "none" }}
                            >
                                <Icon>{f.icon}</Icon>
                            </motion.span>
                            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                                <h3 style={{ margin: 0, fontSize: compact ? 18 : 21, fontWeight: 600, color: "#0c0c10" }}>{f.title}</h3>
                                <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "#5f6663" }}>{f.desc}</p>
                            </div>
                        </motion.div>
                    </StaggerItem>
                );
            })}
        </Stagger>
    );
}

function TextColumn({ tag, title, accent, intro, href, compact, children }: { tag: string; title: string; accent?: string; intro: string; href: string; compact: boolean; children: ReactNode }) {
    const tc = useTranslations("common.cta");
    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <Reveal as="span" style={badge}>
                {tag}
            </Reveal>
            <ScrubHeading text={title} accent={accent} style={h2Style(compact)} offset={compact ? ["start 0.95", "start 0.55"] : ["start 0.9", "start 0.45"]} />
            <Reveal delay={0.1}>
                <p style={lead}>{intro}</p>
            </Reveal>
            {children}
            <Link href={href} style={detailsLink}>
                {tc("viewDetails")} <span aria-hidden="true">→</span>
            </Link>
        </div>
    );
}

/* ---------- screenshot that follows the features ---------- */

/**
 * The device frame: swings in from `side` as it rises into view, then (desktop) zooms towards the active
 * feature's region and spotlights it. The zoom and the spotlight share one transformed layer, so they
 * always line up with the image.
 */
function FocusFrame({ side, aspect, focus, label, compact, children, below }: { side: "left" | "right"; aspect: string; focus: Region | null; label?: string; compact: boolean; children: ReactNode; below?: ReactNode }) {
    const reduce = useReducedMotion();
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", compact ? "start 0.55" : "start 0.35"] });
    const p = useSpring(scrollYProgress, { stiffness: 160, damping: 30, restDelta: 0.001 });
    const turn = side === "right" ? -1 : 1;
    const rotateY = useTransform(p, [0, 1], [turn * (compact ? 10 : 18), 0]);
    const rotateX = useTransform(p, [0, 1], [8, 0]);
    const scale = useTransform(p, [0, 1], [0.9, 1]);
    const opacity = useTransform(p, [0, 0.35], [0, 1]);

    const f = !compact && focus ? focus : null;
    const zoom = f ? Math.min(1.32, Math.max(1.06, 0.9 / Math.max(f.w, f.h))) : 1;
    // Pan + zoom from the top-left corner: centre the region, but never past the image's own edges, so a
    // region on the edge of the screenshot stays whole inside the frame.
    const pan = (start: number, size: number) => Math.min(0, Math.max(1 - zoom, 0.5 - zoom * (start + size / 2)));
    const tx = f ? pan(f.x, f.w) : 0;
    const ty = f ? pan(f.y, f.h) : 0;
    // where the box lands in the frame: labels on the right half hang from the box's right edge
    const labelRight = f ? tx + zoom * f.x > 0.5 : false;
    const labelBelow = f ? f.y < 0.15 : false;
    return (
        <div ref={ref} style={{ perspective: 1800 }}>
            <motion.div style={reduce ? undefined : { rotateY, rotateX, scale, opacity, transformOrigin: side === "right" ? "100% 50%" : "0% 50%" }}>
                {/* the screenshot alone, no frame lines: just rounded corners and a soft shadow */}
                <div style={{ position: "relative", borderRadius: compact ? 14 : 16, boxShadow: "0 0 0 1px rgba(16,24,20,0.05), 0 30px 70px -24px rgba(16,24,20,0.3), 0 12px 24px -16px rgba(16,24,20,0.16)" }}>
                    <div style={{ position: "relative", borderRadius: compact ? 14 : 16, overflow: "hidden", background: "#ffffff", aspectRatio: aspect }}>
                        <motion.div
                            style={{ position: "absolute", inset: 0, originX: 0, originY: 0 }}
                            initial={false}
                            animate={{ scale: zoom, x: `${tx * 100}%`, y: `${ty * 100}%` }}
                            transition={{ type: "spring", stiffness: 90, damping: 20, mass: 0.9 }}
                        >
                            {children}
                            {/* spotlight on the feature's part of the app */}
                            <motion.div
                                className="pr-focus"
                                aria-hidden="true"
                                initial={false}
                                animate={
                                    f
                                        ? { left: `${f.x * 100}%`, top: `${f.y * 100}%`, width: `${f.w * 100}%`, height: `${f.h * 100}%`, opacity: 1 }
                                        : { left: "0%", top: "0%", width: "100%", height: "100%", opacity: 0 }
                                }
                                transition={{ type: "spring", stiffness: 120, damping: 22 }}
                            >
                                <AnimatePresence mode="popLayout" initial={false}>
                                    {f && label && (
                                        <motion.span
                                            key={label}
                                            className={`pr-focus-label${labelBelow ? " pr-focus-label-below" : ""}${labelRight ? " pr-focus-label-right" : ""}`}
                                            style={{ scale: 1 / zoom, transformOrigin: `${labelRight ? "100%" : "0%"} ${labelBelow ? "0%" : "100%"}` }}
                                            initial={{ opacity: 0, y: 6 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -4 }}
                                            transition={{ duration: 0.3, ease: EASE, delay: 0.15 }}
                                        >
                                            {label}
                                        </motion.span>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </motion.div>
            {below}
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
/** Inventory screenshot regions (Gem Inventory): the stock table, the actions and filters bar, the Cost Price/Carat column. */
const INVENTORY_REGIONS: Region[] = [
    { x: 0.25, y: 0.345, w: 0.745, h: 0.565 },
    { x: 0.25, y: 0.08, w: 0.745, h: 0.235 },
    { x: 0.762, y: 0.345, w: 0.155, h: 0.565 },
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
/** KYC screenshot regions: the forms menu, the status counters, the contacts under review. */
const KYC_REGIONS: Region[] = [
    { x: 0.008, y: 0.09, w: 0.155, h: 0.33 },
    { x: 0.168, y: 0.09, w: 0.83, h: 0.175 },
    { x: 0.168, y: 0.405, w: 0.83, h: 0.51 },
];

/* ---------- inventory screenshot ---------- */

function InventoryVisual({ focus, label, compact }: { focus: Region | null; label?: string; compact: boolean }) {
    const s = SCREENS.gemInventory;
    return (
        <FocusFrame side="right" aspect={`${s.w} / ${s.h}`} focus={focus} label={label} compact={compact}>
            <ScreenImage k="gemInventory" style={{ position: "absolute", inset: 0, height: "100%", objectFit: "cover", objectPosition: "left top" }} />
        </FocusFrame>
    );
}

function KycVisual({ focus, label, compact }: { focus: Region | null; label?: string; compact: boolean }) {
    const s = SCREENS.kycDashboard;
    return (
        <FocusFrame side="left" aspect={`${s.w} / ${s.h}`} focus={focus} label={label} compact={compact}>
            <ScreenImage k="kycDashboard" style={{ position: "absolute", inset: 0, height: "100%", objectFit: "cover" }} />
        </FocusFrame>
    );
}

/* ---------- one product story ---------- */

function Story({
    product,
    reverse,
    compact,
    tag,
    href,
}: {
    product: "inventory" | "kyc";
    reverse: boolean;
    compact: boolean;
    tag: string;
    href: string;
}) {
    const t = useTranslations("home.products");
    const features = useFeatures(product, product === "inventory" ? INVENTORY_ICONS : KYC_ICONS, product === "inventory" ? INVENTORY_REGIONS : KYC_REGIONS);
    const listRef = useRef<HTMLDivElement>(null);
    const { fill, active } = useActiveFeature(listRef, features.length, !compact);
    const [hover, setHover] = useState<number | null>(null);
    const shown = hover ?? active;
    const focus = shown >= 0 ? features[shown].region : null;
    const label = shown >= 0 ? features[shown].title : undefined;

    const text = (
        <TextColumn tag={tag} title={t(`${product}.title`)} accent={t(`${product}.titleAccent`)} intro={t(`${product}.intro`)} href={href} compact={compact}>
            <div ref={listRef}>
                <FeatureList items={features} fill={fill} active={shown} onHover={setHover} compact={compact} />
            </div>
        </TextColumn>
    );
    // Desktop: the screenshot stays pinned beside the features while they are read.
    const visual = (
        <div className={compact ? undefined : "cl-pin"} style={compact ? undefined : { top: PIN_TOP }}>
            {product === "inventory" ? <InventoryVisual focus={focus} label={label} compact={compact} /> : <KycVisual focus={focus} label={label} compact={compact} />}
        </div>
    );
    return (
        <div className={reverse ? "cl-prod cl-prod-rev" : "cl-prod"} style={compact ? undefined : { ["--pin-extra" as string]: `${PIN_EXTRA}px` }}>
            {reverse ? visual : text}
            {reverse ? text : visual}
        </div>
    );
}

/* ---------- section ---------- */

export function ProductsView({ compact = false }: { compact?: boolean }) {
    const tl = useTranslations("common.links");
    return (
        <section className={compact ? "lp-products-m" : "lp-products"} style={{ padding: compact ? "48px 20px 56px" : "40px 24px 72px" }}>
            <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", flexDirection: "column", gap: compact ? 80 : 24 }}>
                <Story product="inventory" reverse={false} compact={compact} tag={tl("inventory")} href="/inventory" />
                <Story product="kyc" reverse compact={compact} tag={tl("kyc")} href="/kyc" />
            </div>
        </section>
    );
}

export function Products() {
    return <ProductsView />;
}
