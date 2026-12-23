"use client";

import { useEffect, useId, useRef, type CSSProperties } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform, type Variants } from "motion/react";
import { EASE } from "./motion";

/* Small effects shared by the desktop and mobile hero (styles in hero.css, prefixed hx-). */

/** Counts up from 0 to `to` once, shown as prefix + number (with `decimals`) + suffix, e.g. "$2.1M". */
export function CountUp({ to, prefix = "", suffix = "", decimals = 0, delay = 0.6, duration = 1.6 }: { to: number; prefix?: string; suffix?: string; decimals?: number; delay?: number; duration?: number }) {
    const reduce = useReducedMotion();
    const value = useMotionValue(reduce ? to : 0);
    const text = useTransform(value, (v) => `${prefix}${v.toFixed(decimals)}${suffix}`);
    useEffect(() => {
        if (reduce) return;
        const controls = animate(value, to, { duration, delay, ease: [0.16, 1, 0.3, 1] });
        return () => controls.stop();
    }, [reduce, to, delay, duration, value]);
    return <motion.span>{text}</motion.span>;
}

/** A figure that rolls to each new value it is given (the first time after `delay`). */
export function LiveNumber({ v, format, delay = 1.1 }: { v: number; format: (n: number) => string; delay?: number }) {
    const reduce = useReducedMotion();
    const value = useMotionValue(reduce ? v : 0);
    const text = useTransform(value, format);
    const first = useRef(true);
    useEffect(() => {
        const c = animate(value, v, { duration: reduce ? 0 : first.current ? 1.6 : 0.9, delay: reduce || !first.current ? 0 : delay, ease: [0.16, 1, 0.3, 1] });
        first.current = false;
        return () => c.stop();
    }, [v, value, reduce, delay]);
    return <motion.span>{text}</motion.span>;
}

const wordsVariants: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.18 } } };
const wordVariants: Variants = {
    hidden: { opacity: 0, y: "0.32em", filter: "blur(10px)" },
    show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.9, ease: EASE } },
};

/** Reveals a line word by word (rise + unblur). The words stay on one line when `nowrap`. */
export function RevealWords({ text, style }: { text: string; style?: CSSProperties }) {
    const reduce = useReducedMotion();
    const words = text.split(" ");
    return (
        <motion.span variants={wordsVariants} initial={reduce ? false : "hidden"} animate="show" style={{ display: "block", ...style }}>
            {words.map((w, i) => (
                <span key={i}>
                    <motion.span variants={wordVariants} style={{ display: "inline-block", willChange: "transform, filter, opacity" }}>
                        {w}
                    </motion.span>
                    {i < words.length - 1 ? " " : null}
                </span>
            ))}
        </motion.span>
    );
}

/** A four-point sparkle that twinkles now and then (positions and timing come from the caller). */
export function Glint({ size, style, delay, duration = 5.5 }: { size: number; style: CSSProperties; delay: number; duration?: number }) {
    const fill = `hx-glint-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
    return (
        <span className="hx-glint" aria-hidden="true" style={{ width: size, height: size, animationDelay: `${delay}s`, animationDuration: `${duration}s`, ...style }}>
            <svg viewBox="0 0 24 24" width={size} height={size}>
                <defs>
                    <linearGradient id={fill} x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stopColor="#bfe8cc" />
                        <stop offset="0.5" stopColor="#3f9463" />
                        <stop offset="1" stopColor="#245c3e" />
                    </linearGradient>
                </defs>
                <path d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0z" fill={`url(#${fill})`} />
            </svg>
        </span>
    );
}

/** A line whose last word is set in the italic serif accent: "All in One *Place.*" (works in every language). */
export function AccentLast({ text }: { text: string }) {
    const cut = text.trimEnd().lastIndexOf(" ");
    if (cut < 0) return <em className="cl-accent">{text}</em>;
    return (
        <>
            {text.slice(0, cut)} <em className="cl-accent">{text.slice(cut + 1)}</em>
        </>
    );
}
