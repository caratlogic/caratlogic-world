"use client";

import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";

/*
 * Small effects shared by Section 2 (desktop and mobile).
 */

function ScrubWord({ progress, range, color, children }: { progress: MotionValue<number>; range: [number, number]; color?: string; children: string }) {
    const opacity = useTransform(progress, range, [0.16, 1]);
    const y = useTransform(progress, range, ["0.14em", "0em"]);
    return <motion.span style={{ display: "inline-block", opacity, y, color }}>{children}</motion.span>;
}

/**
 * A heading whose words ink in one after another as it is scrolled up the screen, so the reveal is driven
 * by the reader's own scroll (it plays back when scrolling up). Plain text with reduced motion.
 */
export function ScrubHeading({ text, muted, style, offset = ["start 0.92", "start 0.5"] }: { text: string; muted?: string; style?: CSSProperties; offset?: [string, string] }) {
    const reduce = useReducedMotion();
    const ref = useRef<HTMLHeadingElement>(null);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- motion's offset type is a template-literal union
    const { scrollYProgress } = useScroll({ target: ref, offset: offset as any });
    // `muted` words follow the main text in a softer colour (e.g. the second half of a title).
    const own = text.split(" ");
    const words = muted ? [...own, ...muted.split(" ")] : own;
    const full = muted ? `${text} ${muted}` : text;
    const MUTED = "#6b6b75";
    if (reduce) {
        return (
            <h2 ref={ref} style={style}>
                {text}
                {muted ? <span style={{ color: MUTED }}> {muted}</span> : null}
            </h2>
        );
    }
    const step = 1 / words.length;
    return (
        <h2 ref={ref} style={style} aria-label={full}>
            {words.map((w, i) => (
                <span key={i} aria-hidden="true">
                    <ScrubWord progress={scrollYProgress} range={[i * step * 0.85, i * step * 0.85 + step * 1.6]} color={i >= own.length ? MUTED : undefined}>
                        {w}
                    </ScrubWord>
                    {i < words.length - 1 ? " " : null}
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
