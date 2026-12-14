"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { animate, motion, useAnimationFrame, useInView, useMotionValue, useMotionTemplate, useReducedMotion, useScroll, useSpring, useVelocity, type Variants } from "motion/react";
import { CLIENTS } from "@/components/site/clients";
import { ClientChip } from "@/components/site/ClientChip";
import { EASE } from "./motion";

/*
 * The "Trusted by" strip (desktop and mobile).
 *
 * - The marquee runs on one animation frame loop and picks up speed while the page is scrolled, so the
 *   motion carried down from the hero flows through it instead of stopping dead. It eases off on hover.
 * - Logos sit in monochrome; a soft "loupe" brings them to full colour: it follows the cursor over the
 *   strip, and otherwise sweeps across now and then on its own (also on touch screens).
 *   Two copies of the track move together: the plain one carries the links, the coloured one on top is
 *   only drawn inside the loupe.
 */

type Size = "lg" | "sm";

const GAP: Record<Size, number> = { lg: 72, sm: 36 };
/** Seconds one set of logos takes to pass at rest. */
const SECONDS_PER_SET: Record<Size, number> = { lg: 44, sm: 38 };
/** How many sets each half of the track repeats, so very wide screens never see its end. */
const REPEATS: Record<Size, number> = { lg: 3, sm: 1 };
const LOUPE: Record<Size, [number, number]> = { lg: [260, 150], sm: [170, 110] };
const SWEEP_EVERY = 5.5;

const edgeMask = (fade: number) => `linear-gradient(90deg, rgba(0,0,0,0) 0%, #000000 ${fade}%, #000000 ${100 - fade}%, rgba(0,0,0,0) 100%)`;

function Track({ size, hidden, layer }: { size: Size; hidden: boolean; layer: "base" | "color" }) {
    const gap = GAP[size];
    return (
        <>
            {[0, 1].map((half) => (
                <div key={half} aria-hidden={hidden || half === 1 || undefined} style={{ display: "flex", alignItems: "center", gap, paddingRight: gap }}>
                    {Array.from({ length: REPEATS[size] }, (_, k) =>
                        CLIENTS.map((c) => (
                            <ClientChip
                                key={`${k}-${c.name}`}
                                client={c}
                                size={size}
                                hidden={hidden || half === 1 || k > 0}
                                className={layer === "base" ? "lg-logo" : "lg-logo lg-logo-color"}
                            />
                        )),
                    )}
                </div>
            ))}
        </>
    );
}

export function LogoMarquee({ size }: { size: Size }) {
    const reduce = useReducedMotion();
    const stripRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const inView = useInView(stripRef);
    const [hovering, setHovering] = useState(false);

    // Marquee position, wrapped over one half of the track.
    const x = useMotionValue(0);
    const half = useRef(0);
    useEffect(() => {
        const el = trackRef.current;
        if (!el) return;
        const measure = () => (half.current = el.scrollWidth / 2);
        measure();
        const ro = new ResizeObserver(measure);
        ro.observe(el);
        return () => ro.disconnect();
    }, []);

    // Scrolling speeds the strip up (in either direction of scroll it keeps running forwards).
    const { scrollY } = useScroll();
    const velocity = useSpring(useVelocity(scrollY), { damping: 40, stiffness: 300 });
    const hoverFactor = useSpring(1, { damping: 30, stiffness: 120 });
    useEffect(() => hoverFactor.set(hovering ? 0.22 : 1), [hovering, hoverFactor]);

    useAnimationFrame((_, delta) => {
        if (reduce || !inView || !half.current) return;
        const setWidth = half.current / REPEATS[size];
        const base = setWidth / SECONDS_PER_SET[size];
        const boost = Math.min(Math.abs(velocity.get()) / 260, 7);
        let next = x.get() - base * (delta / 1000) * hoverFactor.get() * (1 + boost);
        if (next <= -half.current) next += half.current;
        x.set(next);
    });

    // The loupe: follows the pointer over the strip, otherwise sweeps across on its own.
    const lx = useMotionValue(-30);
    const ly = useMotionValue(50);
    const [lw, lh] = LOUPE[size];
    const loupe = useMotionTemplate`radial-gradient(${lw}px ${lh}px at ${lx}% ${ly}%, #000 0%, rgba(0,0,0,0.85) 35%, transparent 72%)`;
    useEffect(() => {
        if (reduce || hovering || !inView) return;
        let stop = () => {};
        let timer = 0;
        const sweep = () => {
            ly.set(50);
            const controls = animate(lx, [-30, 130], { duration: 2.6, ease: [0.45, 0, 0.25, 1] });
            stop = () => controls.stop();
            timer = window.setTimeout(sweep, SWEEP_EVERY * 1000);
        };
        timer = window.setTimeout(sweep, 900);
        return () => {
            window.clearTimeout(timer);
            stop();
        };
    }, [reduce, hovering, inView, lx, ly]);

    const onMove = (e: PointerEvent<HTMLDivElement>) => {
        if (e.pointerType !== "mouse") return;
        const r = stripRef.current?.getBoundingClientRect();
        if (!r) return;
        lx.set(((e.clientX - r.left) / r.width) * 100);
        ly.set(((e.clientY - r.top) / r.height) * 100);
    };

    const fade = size === "lg" ? 10 : 8;
    return (
        <div
            ref={stripRef}
            className="lg-strip"
            data-cursor="pause"
            onPointerEnter={(e) => e.pointerType === "mouse" && setHovering(true)}
            onPointerLeave={() => {
                setHovering(false);
                lx.set(-30);
            }}
            onPointerMove={onMove}
            style={{ position: "relative", width: "100%", overflow: "hidden", padding: "10px 0", WebkitMaskImage: edgeMask(fade), maskImage: edgeMask(fade) }}
        >
            <motion.div ref={trackRef} style={{ display: "flex", width: "max-content", x }}>
                <Track size={size} hidden={false} layer="base" />
            </motion.div>
            {/* coloured copy, drawn only inside the loupe */}
            <motion.div aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none", WebkitMaskImage: loupe, maskImage: loupe }}>
                <motion.div style={{ display: "flex", width: "max-content", x, paddingTop: 10 }}>
                    <Track size={size} hidden layer="color" />
                </motion.div>
            </motion.div>
        </div>
    );
}

const lineVariants: Variants = {
    hidden: { scaleX: 0, opacity: 0 },
    show: { scaleX: 1, opacity: 1, transition: { duration: 1.1, ease: EASE, delay: 0.15 } },
};
const wordsVariants: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.045 } } };
const wordVariants: Variants = {
    hidden: { opacity: 0, y: 10, filter: "blur(6px)" },
    show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: EASE } },
};

/** "Trusted by …": hairlines draw outwards from the title while its words rise in. */
export function LogosTitle({ text, size }: { text: string; size: Size }) {
    const reduce = useReducedMotion();
    const lineW = size === "lg" ? 120 : 36;
    const words = text.split(" ");
    const line = (origin: string, dir: string) => (
        <motion.span
            aria-hidden="true"
            variants={lineVariants}
            style={{ flex: "none", width: lineW, height: 1, transformOrigin: origin, background: `linear-gradient(${dir}, rgba(49,122,81,0), rgba(49,122,81,0.55))` }}
        />
    );
    return (
        <motion.div
            initial={reduce ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: size === "lg" ? 20 : 12, padding: "0 20px" }}
        >
            {line("100% 50%", "90deg")}
            <motion.p variants={wordsVariants} style={{ margin: 0, textAlign: "center", fontSize: size === "lg" ? 17 : 14, lineHeight: 1.45, fontWeight: 500, color: "#3a403d", letterSpacing: "-0.01em" }}>
                {words.map((w, i) => (
                    <span key={i}>
                        <motion.span variants={wordVariants} style={{ display: "inline-block" }}>
                            {w}
                        </motion.span>
                        {i < words.length - 1 ? " " : null}
                    </span>
                ))}
            </motion.p>
            {line("0% 50%", "270deg")}
        </motion.div>
    );
}
