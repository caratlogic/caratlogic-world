"use client";

import { useEffect, useLayoutEffect, useRef, type PointerEvent } from "react";
import { animate, motion, useInView, useMotionTemplate, useMotionValue, useReducedMotion, type Variants } from "motion/react";
import "./footer-wordmark.css";

/*
 * The giant "CaratLogic" across the foot of the footer (decorative; the logo above carries the name for
 * screen readers). It sizes itself so the word runs edge to edge of the footer at any width. Its letters rise in as the footer arrives; the outline fills with green light wherever
 * the cursor is, and on touch screens the light sweeps across by itself now and then.
 */
const WORD = "CaratLogic";
const group: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.045 } } };
const letter: Variants = {
    hidden: { y: "105%" },
    show: { y: "0%", transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

export function FooterWordmark({ compact = false }: { compact?: boolean }) {
    const reduce = useReducedMotion();
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { amount: 0.3 });
    const mx = useMotionValue(-30);
    const my = useMotionValue(50);
    const hovering = useRef(false);
    // a wide, full light: solid at its heart, fading out softly
    const r = compact ? 170 : 340;
    const mask = useMotionTemplate`radial-gradient(${r}px ${r * 0.8}px at ${mx}% ${my}%, #000 0%, #000 28%, rgba(0,0,0,0.75) 52%, transparent 82%)`;

    // Fit the word to the full width: measure the letters at the current size and scale the font to match.
    useLayoutEffect(() => {
        const el = ref.current;
        if (!el) return;
        let lastW = 0;
        const fit = (force = false) => {
            // only a change of width needs a new size (the font change itself resizes the height)
            if (!force && el.clientWidth === lastW) return;
            lastW = el.clientWidth;
            const slots = el.querySelectorAll<HTMLElement>(".fw-line:first-child .fw-slot");
            if (!slots.length) return;
            const size = parseFloat(getComputedStyle(el).fontSize);
            const width = slots[slots.length - 1].getBoundingClientRect().right - slots[0].getBoundingClientRect().left;
            if (!width || !el.clientWidth) return;
            el.style.fontSize = `${(size * el.clientWidth) / width}px`;
        };
        fit(true);
        const ro = new ResizeObserver(() => fit());
        ro.observe(el);
        document.fonts?.ready.then(() => fit(true));
        return () => ro.disconnect();
    }, []);

    // Sweep the light across while nobody is pointing at it.
    useEffect(() => {
        if (reduce || !inView) return;
        let stop = () => {};
        let timer = 0;
        const sweep = () => {
            if (!hovering.current) {
                my.set(55);
                const c = animate(mx, [-20, 120], { duration: 2.8, ease: [0.45, 0, 0.25, 1] });
                stop = () => c.stop();
            }
            timer = window.setTimeout(sweep, 6000);
        };
        timer = window.setTimeout(sweep, 1200);
        return () => {
            window.clearTimeout(timer);
            stop();
        };
    }, [reduce, inView, mx, my]);

    const onMove = (e: PointerEvent<HTMLDivElement>) => {
        if (e.pointerType !== "mouse" || !ref.current) return;
        hovering.current = true;
        const b = ref.current.getBoundingClientRect();
        mx.set(((e.clientX - b.left) / b.width) * 100);
        my.set(((e.clientY - b.top) / b.height) * 100);
    };

    const letters = (fill: boolean) =>
        WORD.split("").map((ch, i) => (
            <span key={i} className="fw-slot">
                <motion.span className={fill ? "fw-ch fw-ch-fill" : "fw-ch"} variants={reduce ? undefined : letter}>
                    {ch === " " ? " " : ch}
                </motion.span>
            </span>
        ));

    return (
        <motion.div
            ref={ref}
            aria-hidden="true"
            className={compact ? "fw fw-compact" : "fw"}
            onPointerMove={onMove}
            onPointerLeave={() => {
                hovering.current = false;
                mx.set(-30);
            }}
            variants={group}
            initial={reduce ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
        >
            <div className="fw-line">{letters(false)}</div>
            <motion.div className="fw-line fw-light" variants={group} style={{ WebkitMaskImage: mask, maskImage: mask }}>
                {letters(true)}
            </motion.div>
        </motion.div>
    );
}
