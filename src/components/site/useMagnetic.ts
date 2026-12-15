"use client";

import { useEffect } from "react";

/**
 * Magnetic buttons: anything marked `data-magnetic` leans a little towards the pointer while it is hovered
 * (about a fifth of the way from its centre sideways, a third up and down) and glides back when the pointer
 * leaves. `data-magnetic="0.5"` halves the pull (quiet text links). Mouse and trackpad only; nothing happens
 * on touch screens or with reduced motion. The glide is the CSS transition on [data-magnetic] (globals.css).
 *
 * Mounted once (by the header), it serves every magnetic element on the page.
 */
export function useMagnetic() {
    useEffect(() => {
        const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
        const still = window.matchMedia("(prefers-reduced-motion: reduce)");
        let current: HTMLElement | null = null;
        const release = () => {
            if (current) current.style.translate = "";
            current = null;
        };
        const onMove = (e: PointerEvent) => {
            if (e.pointerType !== "mouse" || !fine.matches || still.matches) return;
            const target = e.target instanceof Element ? e.target.closest<HTMLElement>("[data-magnetic]") : null;
            if (current && current !== target) release();
            if (!target) return;
            current = target;
            const r = target.getBoundingClientRect();
            const pull = Number(target.dataset.magnetic) || 1;
            const x = (e.clientX - r.left - r.width / 2) * 0.22 * pull;
            const y = (e.clientY - r.top - r.height / 2) * 0.3 * pull;
            target.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
        };
        const onOut = (e: PointerEvent) => {
            if (!e.relatedTarget) release();
        };
        document.addEventListener("pointermove", onMove, { passive: true });
        document.addEventListener("pointerout", onOut, { passive: true });
        window.addEventListener("blur", release);
        return () => {
            document.removeEventListener("pointermove", onMove);
            document.removeEventListener("pointerout", onOut);
            window.removeEventListener("blur", release);
            release();
        };
    }, []);
}
