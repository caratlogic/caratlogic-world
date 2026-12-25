"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import "./cursor.css";

/*
 * The home page cursor (mouse and trackpad only; touch screens and reduced motion keep the system cursor).
 *
 * - At rest it is a small diamond outline with a dot at its heart. It sits exactly on the pointer (no
 *   trailing, so it never feels late) and leans a little into fast movements. It inverts against what is under it, so it reads on light and dark sections.
 * - It changes into an icon for what is under it: an arrow over links and buttons, or whatever an element
 *   asks for with data-cursor="view | gem | pause | tilt" (see ICONS).
 * - Over form fields and iframes it steps aside and the system cursor comes back.
 * - Clicking throws off a few small sparkles.
 *
 * Moving it must cost next to nothing, or it feels heavier than the computer's own cursor: each move only writes a
 * position (no React render, no springs), aimed a few milliseconds ahead to make up for the time a frame takes to
 * reach the screen.
 */

/** How far ahead the cursor is drawn (ms), how far that may be (px), and when a pause counts as a stop (ms). */
const AHEAD = 10;
const MAX_AHEAD = 22;
const STOPPED = 34;

type Mode = "default" | "link" | "view" | "gem" | "pause" | "tilt" | "native";
/** `offset` moves the bubble off the pointer (down-right), so it never covers what is being pointed at. */
type Look = { size: number; bg: string; fg: string; ring: string; offset?: number };

const LOOKS: Record<Exclude<Mode, "default" | "native">, Look> = {
    link: { size: 30, bg: "#317a51", fg: "#ffffff", ring: "rgba(49,122,81,0.18)", offset: 24 },
    view: { size: 74, bg: "rgba(12,12,16,0.88)", fg: "#ffffff", ring: "rgba(255,255,255,0.18)" },
    gem: { size: 62, bg: "rgba(255,255,255,0.75)", fg: "#245c3e", ring: "rgba(49,122,81,0.45)" },
    pause: { size: 50, bg: "rgba(12,12,16,0.88)", fg: "#ffffff", ring: "rgba(255,255,255,0.18)" },
    tilt: { size: 56, bg: "rgba(49,122,81,0.92)", fg: "#ffffff", ring: "rgba(49,122,81,0)" },
};

const svg = (children: ReactNode, size = 20) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {children}
    </svg>
);

const ICONS: Record<Exclude<Mode, "default" | "native">, ReactNode> = {
    link: svg(<path d="M7 17 17 7M8 7h9v9" />, 14),
    view: svg(
        <>
            <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
            <circle cx="12" cy="12" r="3" />
        </>,
        24,
    ),
    gem: svg(
        <>
            <path d="M6 3h12l4 6-10 12L2 9z" />
            <path d="M2 9h20M12 21 8 9l4-6 4 6-4 12" />
        </>,
        24,
    ),
    pause: svg(<path d="M9 6v12M15 6v12" />, 18),
    tilt: svg(<path d="m5 9-3 3 3 3M9 5l3-3 3 3M15 19l-3 3-3-3M19 9l3 3-3 3M2 12h20M12 2v20" />),
};

function resolve(el: Element | null): Mode {
    if (!el) return "default";
    if (el.closest("input, textarea, select, iframe, [contenteditable='true']")) return "native";
    const tagged = el.closest<HTMLElement>("[data-cursor]");
    // "system": the custom cursor steps aside for the normal one (the header and its menus, whose rows
    // already light up under the pointer; a diamond drifting over small menu text only gets in the way)
    if (tagged?.dataset.cursor === "system") return "native";
    if (tagged?.dataset.cursor && tagged.dataset.cursor in LOOKS) return tagged.dataset.cursor as Mode;
    if (el.closest("a[href], button, [role='button'], summary, label[for], select")) return "link";
    return "default";
}

type Spark = { id: number; x: number; y: number };

export function DiamondCursor() {
    const reduce = useReducedMotion();
    const [enabled, setEnabled] = useState(false);
    const [mode, setMode] = useState<Mode>("default");
    const [shown, setShown] = useState(false);
    const [down, setDown] = useState(false);
    const [sparks, setSparks] = useState<Spark[]>([]);
    const sparkId = useRef(0);

    const shapeRef = useRef<HTMLDivElement>(null);
    const dotRef = useRef<HTMLDivElement>(null);

    // Only for a real mouse or trackpad.
    useEffect(() => {
        if (reduce) return;
        const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
        const update = () => setEnabled(mq.matches);
        update();
        mq.addEventListener("change", update);
        return () => mq.removeEventListener("change", update);
    }, [reduce]);

    useEffect(() => {
        if (!enabled) return;
        const root = document.documentElement;
        root.classList.add("dc-on");
        let current: Mode = "default";
        let on = false;
        const show = (v: boolean) => {
            if (v !== on) setShown((on = v));
        };
        // where the pointer is, and its smoothed speed (px/ms)
        const at = { x: -100, y: -100, t: 0, vx: 0, vy: 0 };
        let stop = 0;
        const place = (x: number, y: number, lean: number) => {
            const to = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
            if (dotRef.current) dotRef.current.style.translate = to;
            if (!shapeRef.current) return;
            shapeRef.current.style.translate = to;
            shapeRef.current.style.setProperty("--lean", `${lean.toFixed(1)}deg`);
        };
        const settle = () => {
            at.vx = at.vy = 0;
            shapeRef.current?.setAttribute("data-still", "");
            place(at.x, at.y, 0);
        };
        const onMove = (e: PointerEvent) => {
            if (e.pointerType !== "mouse") return;
            const dt = e.timeStamp - at.t;
            const moving = dt > 0 && dt < 60;
            if (dt > 0) {
                at.vx = moving ? at.vx * 0.4 + ((e.clientX - at.x) / dt) * 0.6 : 0;
                at.vy = moving ? at.vy * 0.4 + ((e.clientY - at.y) / dt) * 0.6 : 0;
            }
            at.x = e.clientX;
            at.y = e.clientY;
            at.t = e.timeStamp;
            const ahead = (v: number) => Math.min(Math.max(v * AHEAD, -MAX_AHEAD), MAX_AHEAD);
            place(at.x + ahead(at.vx), at.y + ahead(at.vy), Math.min(Math.max(at.vx * 10, -24), 24));
            if (shapeRef.current?.hasAttribute("data-still")) shapeRef.current.removeAttribute("data-still");
            window.clearTimeout(stop);
            stop = window.setTimeout(settle, STOPPED);
            show(true);
        };
        const onOver = (e: PointerEvent) => {
            const next = resolve(e.target as Element);
            if (next !== current) {
                current = next;
                setMode(next);
            }
        };
        const onLeave = (e: PointerEvent) => {
            if (!e.relatedTarget) show(false);
        };
        const onDown = (e: PointerEvent) => {
            if (e.pointerType !== "mouse") return;
            setDown(true);
            if (current === "native") return;
            const id = ++sparkId.current;
            setSparks((s) => [...s.slice(-3), { id, x: e.clientX, y: e.clientY }]);
            window.setTimeout(() => setSparks((s) => s.filter((p) => p.id !== id)), 700);
        };
        const onUp = () => setDown(false);
        const onBlur = () => show(false);
        window.addEventListener("pointermove", onMove, { passive: true });
        document.addEventListener("pointerover", onOver, { passive: true });
        document.addEventListener("pointerout", onLeave, { passive: true });
        window.addEventListener("pointerdown", onDown, { passive: true });
        window.addEventListener("pointerup", onUp, { passive: true });
        window.addEventListener("blur", onBlur);
        return () => {
            root.classList.remove("dc-on");
            window.clearTimeout(stop);
            window.removeEventListener("pointermove", onMove);
            document.removeEventListener("pointerover", onOver);
            document.removeEventListener("pointerout", onLeave);
            window.removeEventListener("pointerdown", onDown);
            window.removeEventListener("pointerup", onUp);
            window.removeEventListener("blur", onBlur);
        };
    }, [enabled]);

    if (!enabled) return null;

    const look = mode === "default" || mode === "native" ? null : LOOKS[mode];
    const visible = shown && mode !== "native";
    return (
        <div aria-hidden="true">
            {/* the shape on the pointer: diamond at rest, an icon bubble over things */}
            <div ref={shapeRef} className={look ? "dc-follow" : "dc-follow dc-blend dc-lean"}>
                <motion.div
                    className={look ? "dc-shape" : "dc-shape dc-shape-rest"}
                    initial={false}
                    animate={{
                        width: look ? look.size : 18,
                        height: look ? look.size : 18,
                        rotate: look ? 0 : 45,
                        x: look?.offset ?? 0,
                        y: look?.offset ?? 0,
                        borderRadius: look ? look.size / 2 : 3,
                        backgroundColor: look ? look.bg : "rgba(255,255,255,0)",
                        boxShadow: look ? `0 0 0 6px ${look.ring}, 0 10px 30px rgba(12,12,16,0.18)` : "0 0 0 0px rgba(0,0,0,0), 0 0 0 rgba(0,0,0,0)",
                        opacity: visible ? 1 : 0,
                        scale: down ? 0.82 : 1,
                    }}
                    transition={{ type: "spring", stiffness: 420, damping: 30, mass: 0.7, opacity: { duration: 0.2 } }}
                >
                    <AnimatePresence mode="popLayout" initial={false}>
                        {look && (
                            <motion.span
                                key={mode}
                                className={mode === "gem" ? "dc-icon dc-icon-gem" : "dc-icon"}
                                style={{ color: look.fg }}
                                initial={{ opacity: 0, scale: 0.4, rotate: -30 }}
                                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                                exit={{ opacity: 0, scale: 0.4, rotate: 30 }}
                                transition={{ type: "spring", stiffness: 500, damping: 28 }}
                            >
                                {ICONS[mode as keyof typeof ICONS]}
                            </motion.span>
                        )}
                    </AnimatePresence>
                </motion.div>
            </div>

            {/* the dot sits exactly on the pointer */}
            <div ref={dotRef} className="dc-follow dc-blend">
                <motion.div className="dc-dot" initial={false} animate={{ scale: visible && (!look || look.offset) ? (down ? 1.8 : 1) : 0 }} transition={{ type: "spring", stiffness: 600, damping: 30 }} />
            </div>

            {/* sparkles thrown off by a click */}
            {sparks.map((s) => (
                <span key={s.id} className="dc-burst" style={{ left: s.x, top: s.y }}>
                    {Array.from({ length: 7 }, (_, i) => (
                        <i key={i} style={{ "--a": `${(360 / 7) * i + (s.id % 3) * 17}deg`, "--d": `${22 + (i % 3) * 9}px` } as CSSProperties} />
                    ))}
                </span>
            ))}
        </div>
    );
}
