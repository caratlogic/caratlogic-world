"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useId, useRef, type ReactNode } from "react";

/* A hand-painted highlighter stroke behind a short phrase: the brush lands a little heavier on the left, ink pools
   along its top and bottom edges, bristle streaks run through it and the dry end breaks into loose strands. A soft
   turbulence filter roughens the edges. It sweeps on once, left to right, when it scrolls into view. */
export function PaintMark({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
    const reduce = useReducedMotion();
    // every copy (desktop and phone render side by side) needs its own ids, or a hidden copy can break the filter
    const uid = "pp" + useId().replace(/[^a-zA-Z0-9]/g, "");
    // its own observer drives the sweep (the cards' entrance variants would otherwise swallow a whileInView)
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, amount: 0.6 });
    return (
        <span ref={ref} className="pc-paint">
            <motion.svg
                className="pc-paint-ink"
                viewBox="0 0 300 60"
                preserveAspectRatio="none"
                aria-hidden="true"
                initial={reduce ? false : { clipPath: "inset(0 100% 0 0)" }}
                animate={inView || reduce ? { clipPath: "inset(0 0% 0 0)" } : { clipPath: "inset(0 100% 0 0)" }}
                transition={{ duration: 0.85, delay, ease: [0.65, 0, 0.25, 1] }}
            >
                <defs>
                    <filter id={`${uid}r`} x="-5%" y="-20%" width="110%" height="140%">
                        <feTurbulence type="fractalNoise" baseFrequency="0.035 0.6" numOctaves="2" seed="7" result="n" />
                        <feDisplacementMap in="SourceGraphic" in2="n" scale="3.2" xChannelSelector="R" yChannelSelector="G" />
                    </filter>
                    <linearGradient id={`${uid}b`} x1="0" x2="1" y1="0" y2="0">
                        <stop offset="0" stopColor="#a9dcb9" />
                        <stop offset="0.12" stopColor="#bce6c9" />
                        <stop offset="0.85" stopColor="#c3e9cf" />
                        <stop offset="1" stopColor="#b2e0c0" />
                    </linearGradient>
                </defs>
                <g filter={`url(#${uid}r)`} fill="none" strokeLinecap="round">
                    {/* the body of the stroke, rising a touch from left to right */}
                    <path
                        d="M12 18C60 14 130 15 200 12s68-2 80 0l6 4-7 3 10 4-8 4 9 4-10 4 7 4-9 3c-58 3-128 2-188 5s-60 1-76-1C8 40 6 30 9 24c1-3 1-5 3-6Z"
                        fill={`url(#${uid}b)`}
                    />
                    {/* where the brush landed: a little more ink */}
                    <path d="M12 19c-4 7-4 19 2 27 5-6 5-20 2-27Z" fill="#9fd6b0" opacity="0.55" />
                    {/* ink pooled along the edges */}
                    <path d="M14 19c66-4 146-3 264-7" stroke="#8fcda3" strokeWidth="1.6" opacity="0.6" />
                    <path d="M16 45c74 1 154-2 260-3" stroke="#8fcda3" strokeWidth="1.8" opacity="0.5" />
                    {/* bristle streaks: lighter sheen and darker drag lines */}
                    <path d="M22 25c80-2 168-3 250-5" stroke="#e2f5e8" strokeWidth="2.6" opacity="0.85" />
                    <path d="M24 37c86 1 176-2 246-4" stroke="#e2f5e8" strokeWidth="1.5" opacity="0.6" />
                    <path d="M18 30c92-1 180-2 258-4" stroke="#a5d9b5" strokeWidth="1.1" opacity="0.65" />
                    <path d="M26 41c94 0 172-2 242-3" stroke="#a2d7b2" strokeWidth="0.9" opacity="0.55" />
                    {/* the dry end breaking into strands */}
                    <path d="M258 16l38-2" stroke="#b4e1c2" strokeWidth="1.5" opacity="0.85" />
                    <path d="M264 24l34-1" stroke="#b9e3c7" strokeWidth="2" opacity="0.8" />
                    <path d="M256 31l38 0" stroke="#b4e1c2" strokeWidth="1.2" opacity="0.75" />
                    <path d="M262 38l30 1" stroke="#b9e3c7" strokeWidth="1.6" opacity="0.8" />
                </g>
            </motion.svg>
            {children}
        </span>
    );
}
