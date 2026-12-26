"use client";

import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { accentRange, accentWord } from "./accent";

/*
 * Small effects shared by Section 2 (desktop and mobile).
 */

/* A waiting word is a mid grey that can still be read (at least 3:1 on the light sections, the accessibility minimum for
   headings), not a faint ghost. Muted words are lighter to begin with, so they start less faded. */
const WAITING = 0.5;
const WAITING_MUTED = 0.8;

function ScrubWord({ progress, range, color, children }: { progress: MotionValue<number>; range: [number, number]; color?: string; children: ReactNode }) {
    const opacity = useTransform(progress, range, [color ? WAITING_MUTED : WAITING, 1]);
    const y = useTransform(progress, range, ["0.14em", "0em"]);
    return <motion.span style={{ display: "inline-block", opacity, y, color }}>{children}</motion.span>;
}

/**
 * A heading whose words ink in one after another as it is scrolled up the screen, so the reveal is driven
 * by the reader's own scroll (it plays back when scrolling up). Plain text with reduced motion.
 */
export function ScrubHeading({
    text,
    muted,
    accent,
    style,
    offset = ["start 0.92", "start 0.5"],
}: {
    text: string;
    muted?: string;
    /** Words of `text` (or `muted`) set in the italic serif accent, e.g. "Chasing". */
    accent?: string;
    style?: CSSProperties;
    offset?: [string, string];
}) {
    const reduce = useReducedMotion();
    const ref = useRef<HTMLHeadingElement>(null);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- motion's offset type is a template-literal union
    const { scrollYProgress } = useScroll({ target: ref, offset: offset as any });
    // `muted` words follow the main text in a softer colour (e.g. the second half of a title).
    const own = text.split(" ");
    const words = muted ? [...own, ...muted.split(" ")] : own;
    const full = muted ? `${text} ${muted}` : text;
    const MUTED = "#6b6b75";
    const range = accentRange(full, accent);
    // each word's offset in `full`, so the accent can be found word by word
    const starts: number[] = [];
    words.reduce((at, w) => {
        starts.push(at);
        return at + w.length + 1;
    }, 0);
    // a multi-word accent ("Both Ways.") never breaks across lines
    const inAccent = (i: number) => !!range && starts[i] >= range[0] && starts[i] < range[1];
    const gap = (i: number) => (i < words.length - 1 ? (inAccent(i) && inAccent(i + 1) ? "\u00a0" : " ") : null);
    const balanced: CSSProperties = { textWrap: "balance", ...style };
    if (reduce) {
        return (
            <h2 ref={ref} style={balanced}>
                {words.map((w, i) => (
                    <span key={i} style={i >= own.length ? { color: MUTED } : undefined}>
                        {accentWord(w, starts[i], range)}
                        {gap(i)}
                    </span>
                ))}
            </h2>
        );
    }
    const step = 1 / words.length;
    return (
        <h2 ref={ref} style={balanced} aria-label={full}>
            {words.map((w, i) => (
                <span key={i} aria-hidden="true">
                    <ScrubWord progress={scrollYProgress} range={[i * step * 0.85, i * step * 0.85 + step * 1.6]} color={i >= own.length ? MUTED : undefined}>
                        {accentWord(w, starts[i], range)}
                    </ScrubWord>
                    {gap(i)}
                </span>
            ))}
        </h2>
    );
}

/** Leans a card a few degrees towards the cursor (mouse only), springing back when it leaves. */
export function TiltCard({ children, style, max = 7, "data-cursor": cursor }: { children: ReactNode; style?: CSSProperties; max?: number; "data-cursor"?: string }) {
    const reduce = useReducedMotion();
    const rx = useSpring(0, { stiffness: 220, damping: 20 });
    const ry = useSpring(0, { stiffness: 220, damping: 20 });
    const onMove = (e: PointerEvent<HTMLDivElement>) => {
        if (reduce || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        ry.set(px * max * 2);
        rx.set(-py * max * 2);
    };
    const reset = () => {
        rx.set(0);
        ry.set(0);
    };
    return (
        <motion.div data-cursor={cursor} onPointerMove={onMove} onPointerLeave={reset} style={{ ...style, rotateX: rx, rotateY: ry, transformPerspective: 800 }}>
            {children}
        </motion.div>
    );
}

/**
 * Sets --mx / --my on the element as the mouse moves over it, for CSS spotlights (.s2-spot).
 * Written straight to the element's style, so moving the mouse never re-renders React.
 */
export function spotlightMove(e: PointerEvent<HTMLElement>) {
    if (e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
}
