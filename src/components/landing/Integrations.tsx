"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { AnimatePresence, motion, useAnimationFrame, useInView, useReducedMotion, type Variants } from "motion/react";
import { useTranslations } from "next-intl";
import { MotionLink } from "@/i18n/MotionLink";
import { EASE, Reveal, Stagger, itemVariants } from "./motion";
import { integrationHref, useIntegrationText } from "@/components/site/integrations";
import { ScrubHeading } from "./section2-fx";
import { IntegrationHub3D } from "./IntegrationHub3D";
import "./integrations.css";

type NodeOpts = { color?: string; dashed?: boolean };
/** Partner nodes carry their (untranslated) brand label and title; the two enquiry nodes name their text in home.integrations.extra. */
type NodeData = { road: RoadKey; at: number; mono: string; label?: string; slug: string; title?: string; extra?: Extra; opts: NodeOpts };

/*
 * The stage is an isometric road map (viewBox W × H, extended far to both sides so the roads run off the
 * screen). Every road leaves the hub's tile and runs out along the 30° iso directions, with rounded turns.
 * The integrations are stations on the roads (`at` = which turn), and packets of data travel the roads.
 */
const W = 1200;
const H = 520;
const HUB = { x: 600, y: 300 };
const HUB_BOX = 408; // the 3D hub's square canvas, in viewBox units (its tile spans 60% of it)
const ISO = { ul: [-0.866, -0.5], dl: [-0.866, 0.5], ur: [0.866, -0.5], dr: [0.866, 0.5] } as const;
type Dir = keyof typeof ISO;
type Pt = [number, number];
const walk = (start: Pt, moves: [Dir, number][]): Pt[] => {
    const pts: Pt[] = [start];
    let [x, y] = start;
    for (const [d, len] of moves) {
        x += ISO[d][0] * len;
        y += ISO[d][1] * len;
        pts.push([Math.round(x), Math.round(y)]);
    }
    return pts;
};
/** A polyline with its turns rounded off. */
function rounded(pts: Pt[], r = 30) {
    let d = `M ${pts[0][0]} ${pts[0][1]}`;
    for (let i = 1; i < pts.length - 1; i++) {
        const [px, py] = pts[i - 1];
        const [cx, cy] = pts[i];
        const [nx, ny] = pts[i + 1];
        const l1 = Math.hypot(cx - px, cy - py);
        const l2 = Math.hypot(nx - cx, ny - cy);
        const k = Math.min(r, l1 / 2, l2 / 2);
        d += ` L ${cx - ((cx - px) / l1) * k} ${cy - ((cy - py) / l1) * k} Q ${cx} ${cy} ${cx + ((nx - cx) / l2) * k} ${cy + ((ny - cy) / l2) * k}`;
    }
    const [lx, ly] = pts[pts.length - 1];
    return `${d} L ${lx} ${ly}`;
}
const mirror = (moves: [Dir, number][]): [Dir, number][] => moves.map(([d, l]) => [({ ul: "ur", dl: "dr", ur: "ul", dr: "dl" } as const)[d], l]);
const L0: Pt = [HUB.x - 110, HUB.y];
const R0: Pt = [HUB.x + 110, HUB.y];
const MOVES: Record<string, [Dir, number][]> = {
    top: [["ul", 330], ["dl", 110], ["ul", 900]],
    upper: [["ul", 120], ["dl", 260], ["ul", 150], ["ul", 750]],
    lower: [["dl", 120], ["ul", 260], ["dl", 900]],
    bottom: [["dl", 330], ["ul", 110], ["dl", 900]],
};
const ROADS = {
    lTop: walk(L0, MOVES.top),
    lUpper: walk(L0, MOVES.upper),
    lLower: walk(L0, MOVES.lower),
    lBottom: walk(L0, MOVES.bottom),
    rTop: walk(R0, mirror(MOVES.top)),
    rUpper: walk(R0, mirror(MOVES.upper)),
    rLower: walk(R0, mirror(MOVES.lower)),
    rBottom: walk(R0, mirror(MOVES.bottom)),
};
type RoadKey = keyof typeof ROADS;
const ROAD_KEYS = Object.keys(ROADS) as RoadKey[];
const ROAD_D = Object.fromEntries(ROAD_KEYS.map((k) => [k, rounded(ROADS[k])])) as Record<RoadKey, string>;
/** Background roads that only add texture. */
const DECOR = [
    walk([-420, 10], [["dr", 380], ["ur", 140], ["dr", 520]]),
    walk([1620, 10], [["dl", 380], ["ul", 140], ["dl", 520]]),
    walk([-330, 580], [["ur", 330], ["dr", 110], ["ur", 520]]),
    walk([1530, 580], [["ul", 330], ["dl", 110], ["ul", 520]]),
].map((pts) => rounded(pts, 40));

/* Each node links to its integration page; "More marketplaces" / "Request a connection" go to the enquiry form. */

const NODES: NodeData[] = [
    { road: "lTop", at: 1, mono: "RN", label: "Rapaport / RapNet", slug: "rapnet", title: "Rapaport Trade / RapNet", opts: {} },
    { road: "lUpper", at: 2, mono: "VDB", label: "VDB", slug: "vdb", title: "VDB", opts: {} },
    { road: "lLower", at: 2, mono: "NV", label: "Nivoda", slug: "nivoda", title: "Nivoda", opts: {} },
    { road: "lBottom", at: 1, mono: "IDX", label: "IDEX", slug: "idex", title: "IDEX", opts: {} },
    { road: "lUpper", at: 3, mono: "+", slug: "request", extra: "moreMarketplaces", opts: { color: "#317a51", dashed: true } },
    { road: "rTop", at: 1, mono: "PP", label: "Peppol", slug: "peppol", title: "Peppol", opts: {} },
    { road: "rLower", at: 2, mono: "KSeF", label: "KSeF", slug: "ksef", title: "KSeF", opts: {} },
    { road: "rUpper", at: 2, mono: "GST", label: "GST E-Invoicing", slug: "gst-e-invoicing", title: "GST E-Invoicing", opts: {} },
    { road: "rUpper", at: 3, mono: "+", slug: "request", extra: "requestConnection", opts: { color: "#317a51", dashed: true } },
];
const nodePoint = (n: { road: RoadKey; at: number }) => ROADS[n.road][n.at];

type Extra = "moreMarketplaces" | "requestConnection";

/** Node text in the current language: partner names stay as is; category / description come from common.integrations, the two enquiry nodes from home.integrations.extra. */
function useNodes() {
    const t = useTranslations("home.integrations");
    const it = useIntegrationText();
    return NODES.map((n) =>
        n.extra
            ? { ...n, label: t(`extra.${n.extra}.label`), title: t(`extra.${n.extra}.title`), category: t(`extra.${n.extra}.category`), desc: t(`extra.${n.extra}.desc`) }
            : { ...n, label: n.label ?? "", title: n.title ?? "", category: it.category(n.slug), desc: it.desc(n.slug) },
    );
}

/** Nodes near the cursor lean towards it (up to MAGNET px), through CSS variables, so React never re-renders. */
const MAGNET = 9;
const MAGNET_RANGE = 150;
function magnetMove(e: PointerEvent<HTMLElement>) {
    if (e.pointerType !== "mouse") return;
    e.currentTarget.querySelectorAll<HTMLElement>(".cl-node").forEach((n) => {
        const r = n.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const d = Math.hypot(dx, dy);
        const pull = d < MAGNET_RANGE ? (1 - d / MAGNET_RANGE) * MAGNET : 0;
        n.style.setProperty("--dx", `${d ? (dx / d) * pull : 0}px`);
        n.style.setProperty("--dy", `${d ? (dy / d) * pull : 0}px`);
    });
}
function magnetLeave(e: PointerEvent<HTMLElement>) {
    e.currentTarget.querySelectorAll<HTMLElement>(".cl-node").forEach((n) => {
        n.style.setProperty("--dx", "0px");
        n.style.setProperty("--dy", "0px");
    });
}

/*
 * Packets: stock lists come in from the marketplaces on the left, invoices go out to the e-invoicing networks
 * on the right (a few travel the other way). `phase` spaces packets that share a road.
 */
type Icon = "gem" | "list" | "invoice" | "check" | "sync" | "coin";
type Packet = { road: RoadKey; inbound: boolean; phase: number; icon: Icon };
/** Each kind of packet in its real-world colour: icy sapphire stones, violet stock sheets, blue invoices, gold payments, green approvals, teal syncs. [light, deep, glow rgb] */
const PACKET_COLOR: Record<Icon, [string, string, string]> = {
    gem: ["#7cc8ff", "#1d5fd6", "29,95,214"],
    list: ["#a78bfa", "#5b21b6", "91,33,182"],
    invoice: ["#60a5fa", "#1e40af", "30,64,175"],
    coin: ["#fcd34d", "#c2780a", "194,120,10"],
    check: ["#4ade80", "#15803d", "21,128,61"],
    sync: ["#5eead4", "#0f766e", "15,118,110"],
};
const PACKETS: Packet[] = [
    { road: "lTop", inbound: true, phase: 0, icon: "gem" },
    { road: "lTop", inbound: true, phase: 0.5, icon: "list" },
    { road: "lUpper", inbound: true, phase: 0.22, icon: "list" },
    { road: "lUpper", inbound: true, phase: 0.72, icon: "gem" },
    { road: "lLower", inbound: true, phase: 0.4, icon: "gem" },
    { road: "lLower", inbound: false, phase: 0.9, icon: "sync" },
    { road: "lBottom", inbound: true, phase: 0.12, icon: "list" },
    { road: "lBottom", inbound: true, phase: 0.62, icon: "check" },
    { road: "rTop", inbound: false, phase: 0.05, icon: "invoice" },
    { road: "rTop", inbound: false, phase: 0.55, icon: "invoice" },
    { road: "rUpper", inbound: false, phase: 0.3, icon: "coin" },
    { road: "rUpper", inbound: true, phase: 0.8, icon: "check" },
    { road: "rLower", inbound: false, phase: 0.45, icon: "invoice" },
    { road: "rLower", inbound: false, phase: 0.95, icon: "check" },
    { road: "rBottom", inbound: false, phase: 0.18, icon: "sync" },
    { road: "rBottom", inbound: true, phase: 0.68, icon: "invoice" },
];
const PACKET_SPEED = 92; // viewBox units per second
const TRAIL = 120;
const HUB_EDGE = 70; // packets vanish into / come out of the tile here (path length from the road's start)

function PacketIcon({ icon }: { icon: Icon }) {
    const common = { width: 14, height: 14, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
    switch (icon) {
        case "gem":
            return (
                <svg {...common}>
                    <path d="M6 3h12l4 6-10 12L2 9z" />
                    <path d="M2 9h20" />
                </svg>
            );
        case "list":
            return (
                <svg {...common}>
                    <path d="M8 6h13M8 12h13M8 18h13" />
                    <path d="M3 6h.01M3 12h.01M3 18h.01" />
                </svg>
            );
        case "invoice":
            return (
                <svg {...common}>
                    <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
                    <path d="M14 3v6h6M8 13h8M8 17h5" />
                </svg>
            );
        case "check":
            return (
                <svg {...common}>
                    <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
                    <path d="m8.5 12 2.5 2.5 4.5-5" />
                </svg>
            );
        case "sync":
            return (
                <svg {...common}>
                    <path d="M21 12a9 9 0 0 1-15.5 6.2L3 16" />
                    <path d="M3 12A9 9 0 0 1 18.5 5.8L21 8" />
                    <path d="M21 3v5h-5M3 21v-5h5" />
                </svg>
            );
        case "coin":
            return (
                <svg {...common}>
                    <circle cx="12" cy="12" r="9" />
                    <path d="M15 9.5a3.5 3.5 0 1 0 0 5M7.5 11h6M7.5 13.5h6" />
                </svg>
            );
    }
}

/* Stage choreography: connector lines draw in, then hub, then nodes, then the flowing pulses. */
const lineVariants: Variants = {
    hidden: { pathLength: 0 },
    show: (i: number) => ({ pathLength: 1, transition: { duration: 0.9, ease: EASE, delay: 0.15 + i * 0.06 } }),
};
const hubVariants: Variants = {
    hidden: { opacity: 0, y: 40, scale: 0.9 },
    show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 120, damping: 18, delay: 0.1 } },
};
const nodeVariants: Variants = {
    // opacity only: the node's transform belongs to the magnet effect (integrations.css)
    hidden: { opacity: 0 },
    show: (i: number) => ({ opacity: 1, transition: { duration: 0.45, ease: EASE, delay: 0.45 + i * 0.06 } }),
};

const STAGE_VIEWPORT = { once: true, margin: "0px 0px -10% 0px" } as const;

const dashLine: CSSProperties = { width: 40, height: 2, backgroundImage: "repeating-linear-gradient(90deg, #317a51 0 6px, rgba(0,0,0,0) 6px 11px)" };
const tile: CSSProperties = { width: 56, height: 56, borderRadius: 16, background: "#ffffff", border: "1px solid #e3e6e5", boxShadow: "0 8px 18px rgba(16,24,20,0.1)", display: "flex", alignItems: "center", justifyContent: "center" };

function SyncIcon({ size, strokeWidth }: { size: number; strokeWidth: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 7h12l-3-3" />
            <path d="M17 17H5l3 3" />
        </svg>
    );
}

export function Integrations() {
    const reduce = useReducedMotion();
    const t = useTranslations("home.integrations");
    const nodes = useNodes();
    const [hov, setHov] = useState(-1);
    // Hover card: opens on node hover/focus and stays open while the pointer is on the card. Closing waits
    // briefly so the pointer can travel from the node into the card without it disappearing.
    const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const open = (i: number) => {
        if (closeTimer.current) clearTimeout(closeTimer.current);
        setHov(i);
    };
    const leave = () => {
        if (closeTimer.current) clearTimeout(closeTimer.current);
        closeTimer.current = setTimeout(() => setHov(-1), 180);
    };
    useEffect(() => () => {
        if (closeTimer.current) clearTimeout(closeTimer.current);
    }, []);

    const stageRef = useRef<HTMLDivElement>(null);
    const roadRefs = useRef<Partial<Record<RoadKey, SVGPathElement | null>>>({});
    const trailRefs = useRef<(SVGPathElement | null)[]>([]);
    const packetRefs = useRef<(HTMLSpanElement | null)[]>([]);
    const pingRef = useRef<() => void>(() => {});
    // Observe the stage wrapper (it always has size), not the zero-length paths inside it.
    const entered = useInView(stageRef, STAGE_VIEWPORT);
    const visible = useInView(stageRef);

    // Packets travel the roads at a constant speed, each pulling a short green trail; one that reaches the
    // hub makes it answer. Positions are written straight to the DOM, so React never re-renders.
    const clock = useRef({ t0: -1, last: new Map<number, number>() });
    const lengths = useRef<Partial<Record<RoadKey, number>>>({});
    useAnimationFrame((now) => {
        if (reduce || !visible || !entered) return;
        const stage = stageRef.current;
        if (!stage) return;
        if (clock.current.t0 < 0) clock.current.t0 = now + 1100; // let the roads draw in first
        const s = (now - clock.current.t0) / 1000;
        const k = stage.clientWidth / W;
        PACKETS.forEach((pk, i) => {
            const road = roadRefs.current[pk.road];
            const el = packetRefs.current[i];
            const trail = trailRefs.current[i];
            if (!road || !el || !trail) return;
            const len = (lengths.current[pk.road] ??= road.getTotalLength());
            if (s < 0) {
                el.style.opacity = "0";
                trail.style.opacity = "0";
                return;
            }
            const lap = len / PACKET_SPEED;
            const f = (((s / lap + pk.phase) % 1) + 1) % 1;
            const at = pk.inbound ? len * (1 - f) : len * f; // distance from the hub end
            const pt = road.getPointAtLength(at);
            const fade = Math.min(1, Math.max(0, (at - HUB_EDGE) / 50));
            el.style.transform = `translate3d(${pt.x * k}px, ${pt.y * k}px, 0) scale(${0.55 + fade * 0.45})`;
            el.style.opacity = String(fade);
            trail.style.strokeDashoffset = String(-(pk.inbound ? at : Math.max(0, at - TRAIL)));
            trail.style.opacity = String(fade);
            const prev = clock.current.last.get(i);
            if (pk.inbound && prev !== undefined && prev > HUB_EDGE && at <= HUB_EDGE) pingRef.current();
            clock.current.last.set(i, at);
        });
    });

    const stageState = reduce || entered ? "show" : "hidden";

    const pop = hov >= 0 ? nodes[hov] : null;
    let popWrap: CSSProperties = {};
    let below = true;
    if (pop) {
        const [px, py] = nodePoint(pop);
        below = py <= HUB.y;
        const tx = px < W * 0.2 ? "-12%" : px > W * 0.8 ? "-88%" : "-50%";
        const top = below ? `calc(${(py / H) * 100}% + 40px)` : `calc(${(py / H) * 100}% - 40px)`;
        const ty = below ? "0" : "-100%";
        popWrap = { position: "absolute", zIndex: 10, left: `${(px / W) * 100}%`, top, transform: `translate(${tx}, ${ty})`, padding: below ? "14px 0 0" : "0 0 14px" };
    }

    return (
        <section className="lp-integrations" style={{ position: "relative", color: "#111114", padding: "72px 24px 48px", boxSizing: "border-box", overflowX: "clip" }}>
            {/* soft tint that fades in from white and back out, so the section has no hard edges */}
            <div aria-hidden="true" className="int-bg" />
            <div style={{ position: "relative", maxWidth: 1100, margin: "0 auto", display: "flex", flexDirection: "column", alignItems: "center", gap: 56 }}>
                {/* heading */}
                <div style={{ position: "relative", zIndex: 5, maxWidth: 780, textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
                    <ScrubHeading text={t("title")} accent={t("titleAccent")} style={{ margin: 0, fontSize: "clamp(34px, 4.4vw, 56px)", lineHeight: 1.08, fontWeight: 600, letterSpacing: "-0.04em", color: "#0c0c10" }} />
                    <Reveal delay={0.1}>
                        <p style={{ margin: 0, maxWidth: 600, fontSize: 17, lineHeight: 1.6, color: "#5f6663" }}>{t("lead")}</p>
                    </Reveal>
                </div>

                {/* hub map */}
                <motion.div
                    ref={stageRef}
                    className="cl-stage"
                    style={{ position: "relative", flex: "none", width: "min(1280px, calc(100vw - 32px))", aspectRatio: `${W} / ${H}`, marginTop: -44 }}
                    initial={reduce ? false : "hidden"}
                    animate={stageState}
                    onPointerMove={reduce ? undefined : magnetMove}
                    onPointerLeave={magnetLeave}
                >
                    {/* roads: the map runs a full stage-width past each side, fading out far beyond the screen */}
                    <svg aria-hidden="true" className="int-map" viewBox={`${-W / 2} 0 ${W * 2} ${H}`} style={{ position: "absolute", top: 0, left: "-50%", width: "200%", height: "100%", overflow: "visible" }}>
                        <g fill="none" stroke="#dfe3e1" strokeWidth="1.6" strokeLinecap="round">
                            {DECOR.map((d, i) => (
                                <motion.path key={i} d={d} variants={lineVariants} custom={i + 4} style={{ opacity: 0.45 }} />
                            ))}
                        </g>
                        <g fill="none" stroke="#d6dcd9" strokeWidth="2.2" strokeLinecap="round">
                            {ROAD_KEYS.map((k, i) => (
                                <motion.path
                                    key={k}
                                    d={ROAD_D[k]}
                                    variants={lineVariants}
                                    custom={i % 4}
                                    ref={(el: SVGPathElement | null) => {
                                        roadRefs.current[k] = el;
                                    }}
                                />
                            ))}
                        </g>
                    </svg>
                    {/* trails and the hover route live in their own layer, so the big masked road map never repaints */}
                    <svg aria-hidden="true" viewBox={`${-W / 2} 0 ${W * 2} ${H}`} style={{ position: "absolute", top: 0, left: "-50%", width: "200%", height: "100%", overflow: "visible", pointerEvents: "none" }}>
                        {/* light trails behind the packets */}
                        {!reduce && (
                            <g fill="none" stroke="#3f9463" strokeWidth="3" strokeLinecap="round">
                                {PACKETS.map((pk, i) => (
                                    <path
                                        key={i}
                                        d={ROAD_D[pk.road]}
                                        strokeDasharray={`${TRAIL} 99999`}
                                        style={{ opacity: 0, stroke: PACKET_COLOR[pk.icon][1] }}
                                        className={pk.inbound ? "int-trail int-trail-in" : "int-trail"}
                                        ref={(el) => {
                                            trailRefs.current[i] = el;
                                        }}
                                    />
                                ))}
                            </g>
                        )}
                        {/* the hovered station's road to the hub, drawn over in green */}
                        <g fill="none" stroke="#317a51" strokeWidth="3" strokeLinecap="round">
                            <AnimatePresence>
                                {hov >= 0 && (
                                    <motion.path
                                        key={hov}
                                        d={rounded(ROADS[NODES[hov].road].slice(0, NODES[hov].at + 1))}
                                        initial={{ pathLength: 0, opacity: 1 }}
                                        animate={{ pathLength: 1, opacity: 1 }}
                                        exit={{ opacity: 0, transition: { duration: 0.2 } }}
                                        transition={{ duration: reduce ? 0 : 0.45, ease: EASE }}
                                        style={{ filter: "drop-shadow(0 0 6px rgba(49,122,81,0.45))" }}
                                    />
                                )}
                            </AnimatePresence>
                        </g>
                    </svg>

                    {/* packets */}
                    {!reduce &&
                        PACKETS.map((pk, i) => (
                            <span
                                key={i}
                                aria-hidden="true"
                                className="int-packet"
                                style={{ ["--c1" as string]: PACKET_COLOR[pk.icon][0], ["--c2" as string]: PACKET_COLOR[pk.icon][1], ["--glow" as string]: PACKET_COLOR[pk.icon][2] }}
                                ref={(el) => {
                                    packetRefs.current[i] = el;
                                }}
                            >
                                <PacketIcon icon={pk.icon} />
                            </span>
                        ))}

                    {/* the hub: the mark in 3D on its tile */}
                    <motion.div
                        className="int-hub"
                        variants={hubVariants}
                        style={{ position: "absolute", zIndex: 4, left: `${((HUB.x - HUB_BOX / 2) / W) * 100}%`, top: `${((HUB.y - HUB_BOX / 2) / H) * 100}%`, width: `${(HUB_BOX / W) * 100}%` }}
                    >
                        <span aria-hidden="true" className="int-hub-shadow" />
                        <IntegrationHub3D pingRef={pingRef} still={!!reduce} />
                    </motion.div>

                    {/* stations */}
                    {nodes.map((n, i) => {
                        const on = i === hov;
                        const [x, y] = nodePoint(n);
                        const border = n.opts.dashed ? "1px dashed #b9cdbf" : `1px solid ${on ? "#317a51" : "#e3e7e5"}`;
                        return (
                            <MotionLink
                                key={`${n.slug}-${i}`}
                                className="cl-node"
                                href={integrationHref(n.slug)}
                                aria-label={t("nodeAria", { name: n.label })}
                                onMouseEnter={() => open(i)}
                                onMouseLeave={leave}
                                onFocus={() => open(i)}
                                onBlur={leave}
                                variants={nodeVariants}
                                custom={i}
                                style={{
                                    position: "absolute",
                                    zIndex: on ? 6 : 3,
                                    left: `${(x / W) * 100}%`,
                                    top: `${(y / H) * 100}%`,
                                    transform: "translate(-50%, -50%)",
                                    width: "4.6%",
                                    aspectRatio: 1,
                                    borderRadius: "28%",
                                    background: "#ffffff",
                                    border,
                                    boxShadow: `${on ? "0 0 0 4px rgba(49,122,81,0.15), " : ""}0 10px 22px rgba(16,24,20,0.1)`,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                }}
                            >
                                <span style={{ fontSize: 14, fontWeight: 700, letterSpacing: "-0.02em", color: n.opts.color || "#111827" }}>{n.mono}</span>
                                <span className="int-label">{n.label}</span>
                            </MotionLink>
                        );
                    })}

                    {/* hover popover */}
                    <AnimatePresence>
                        {pop && (
                            <div key={hov} style={popWrap} onMouseEnter={() => open(hov)} onMouseLeave={leave} onFocus={() => open(hov)} onBlur={leave}>
                                <MotionLink
                                    href={integrationHref(pop.slug)}
                                    aria-label={pop.slug === "request" ? t("popAriaRequest", { title: pop.title }) : t("popAriaDetails", { title: pop.title })}
                                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: below ? -8 : 8, scale: 0.97 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: below ? -4 : 4, scale: 0.98 }}
                                    transition={{ duration: reduce ? 0 : 0.22, ease: EASE }}
                                    style={{ display: "block", color: "inherit", transformOrigin: below ? "50% 0%" : "50% 100%", width: 300, borderRadius: 22, background: "#ffffff", border: "1px solid #e6e9e8", boxShadow: "0 28px 56px rgba(16,24,20,0.18)", overflow: "hidden", textAlign: "left" }}
                                >
                                    <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", height: 118, backgroundColor: "#f6f7f7", backgroundImage: "radial-gradient(#d9dddb 1px, rgba(0,0,0,0) 1px)", backgroundSize: "14px 14px", borderBottom: "1px solid #eceeed" }}>
                                        <span style={{ position: "absolute", left: 12, top: 12, padding: "4px 9px", borderRadius: 999, background: "#ffffff", border: "1px solid #e3e6e5", fontSize: 11, fontWeight: 600, color: "#3a403d" }}>{pop.category}</span>
                                        <span style={{ ...tile, fontSize: 16, fontWeight: 700, color: "#111827" }}>{pop.mono}</span>
                                        <span aria-hidden="true" style={dashLine} />
                                        <span aria-hidden="true" style={{ width: 22, height: 22, borderRadius: 999, background: "#317a51", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 0 4px #f6f7f7" }}>
                                            <SyncIcon size={11} strokeWidth={2.8} />
                                        </span>
                                        <span aria-hidden="true" style={dashLine} />
                                        <span style={{ ...tile, padding: 7, boxSizing: "border-box" }}>
                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                            <img src="/design/a0624d387c799bef34880b03ced88e69.webp" alt="" style={{ width: "100%", height: "auto", display: "block" }} />
                                        </span>
                                    </div>
                                    <div style={{ display: "flex", flexDirection: "column", gap: 6, padding: "18px 20px 6px" }}>
                                        <span style={{ fontSize: 18, fontWeight: 600, letterSpacing: "-0.01em", color: "#0c0c10" }}>{pop.title}</span>
                                        <span style={{ fontSize: 14, lineHeight: 1.55, color: "#5f6663" }}>{pop.desc}</span>
                                    </div>
                                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 20px 18px" }}>
                                        <span style={{ fontSize: 13, fontWeight: 600, color: "#111827" }}>{pop.slug === "request" ? t("ctaRequest") : t("ctaDetails")}</span>
                                        <span style={{ width: 32, height: 32, borderRadius: 999, background: "#f1f3f2", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#111827" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                                <path d="M5 12h14" />
                                                <path d="m13 6 6 6-6 6" />
                                            </svg>
                                        </span>
                                    </div>
                                </MotionLink>
                            </div>
                        )}
                    </AnimatePresence>

                </motion.div>

                {/* mobile fallback (below 760px) */}
                <Stagger className="cl-chips" style={{ flexWrap: "wrap", justifyContent: "center", gap: 10 }} stagger={0.05}>
                    {nodes.map((n, i) => (
                        <MotionLink key={`${n.slug}-${i}`} href={integrationHref(n.slug)} variants={itemVariants} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", borderRadius: 14, background: "#ffffff", border: "1px solid #e6e9e8", fontSize: 14, fontWeight: 600, color: "#111114" }}>
                            <span style={{ fontSize: 12, fontWeight: 700, color: "#245c3e" }}>{n.mono}</span>
                            {n.label}
                        </MotionLink>
                    ))}
                </Stagger>
            </div>
        </section>
    );
}
