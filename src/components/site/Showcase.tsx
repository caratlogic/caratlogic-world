"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import "./showcase.css";

/**
 * Product visuals (the walkthrough videos, screenshots) presented the way the home page presents its dashboard:
 * a frosted glass frame with a fine green light on its top edge, holding a browser window (three dots and a
 * "caratlogic.com" address), at most 1040px wide and centred, so a page keeps room on both sides.
 *
 * As it scrolls into view it tilts up from the page and grows a little, settling flat (the home hero's
 * motion, gentler on phones); with reduced motion it simply sits flat.
 */
export function Showcase({ children, compact = false }: { children: ReactNode; compact?: boolean }) {
    const ref = useRef<HTMLDivElement>(null);
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "start 0.3"] });
    const eased = useTransform(scrollYProgress, (p) => 1 - Math.pow(1 - p, 2));
    const scale = useTransform(eased, [0, 1], [compact ? 0.94 : 0.88, 1]);
    const rotateX = useTransform(eased, [0, 1], [compact ? 10 : 18, 0]);

    return (
        <div ref={ref} className={compact ? "cl-show cl-show-m" : "cl-show"}>
            <motion.div className="cl-show-tilt" style={reduce ? undefined : { scale, rotateX }}>
                <div className="cl-show-frame">
                    <div className="cl-show-window">
                        <div className="cl-show-bar" aria-hidden="true">
                            <span className="cl-show-dot" />
                            <span className="cl-show-dot" />
                            <span className="cl-show-dot" />
                            <span className="cl-show-url">
                                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="5" y="11" width="14" height="10" rx="2" />
                                    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                                </svg>
                                caratlogic.com
                            </span>
                        </div>
                        {children}
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
