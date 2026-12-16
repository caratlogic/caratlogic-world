"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/*
 * Smooth, quick wheel and trackpad scrolling for the whole site (Lenis). Touch screens keep the browser's
 * own scrolling. Every wheel event goes through Lenis: splitting one gesture between Lenis and the browser
 * makes the page stall as they hand over.
 *
 * - In-page anchor links glide to their target (honouring scroll-margin, e.g. scroll-mt-32).
 * - Scrollable panels inside the page (the chat, menus) scroll on their own first; add
 *   data-lenis-prevent to any element that must never hand its wheel to the page.
 * - Native scroll events still fire, so motion's useScroll and the scroll-driven reveals keep working.
 */
export function SmoothScroll() {
    useEffect(() => {
        // Lenis does its own smoothing; the site's CSS smooth scrolling (scroll-smooth on <html>) on top of it
        // would smooth every frame twice and make scrolls drift, so it is switched off while Lenis runs.
        const root = document.documentElement;
        const prevBehavior = root.style.scrollBehavior;
        root.style.scrollBehavior = "auto";
        const lenis = new Lenis({
            // each frame covers 22% of the way to the target: a short, snappy glide that never feels behind
            lerp: 0.22,
            wheelMultiplier: 1,
            anchors: true,
            allowNestedScroll: true,
            stopInertiaOnNavigate: true,
            autoRaf: true,
        });
        // Handy for checking scroll behaviour from the console while developing.
        if (process.env.NODE_ENV !== "production") (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
        return () => {
            lenis.destroy();
            root.style.scrollBehavior = prevBehavior;
        };
    }, []);
    return null;
}
