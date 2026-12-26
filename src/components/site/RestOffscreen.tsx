"use client";

import { useEffect } from "react";

/*
 * Endless CSS animations (spinning borders, pulsing dots, drifting strips) rest while they are off screen. The browser
 * keeps working on them otherwise, on every frame, wherever the reader is on the page. Each one is paused as it leaves
 * the screen and carries on where it was just before it comes back.
 */
const endless = (el: Element) => el.getAnimations({ subtree: true }).filter((a) => a instanceof CSSAnimation && a.effect instanceof KeyframeEffect && a.effect.target === el && a.effect.getTiming().iterations === Infinity);

export function RestOffscreen() {
    useEffect(() => {
        const io = new IntersectionObserver(
            (entries) => {
                for (const e of entries) {
                    for (const a of endless(e.target)) {
                        if (e.isIntersecting && a.playState === "paused") a.play();
                        else if (!e.isIntersecting && a.playState === "running") a.pause();
                    }
                }
            },
            { rootMargin: "240px" },
        );
        const watch = (el: Element) => {
            if (!endless(el).length) return;
            // (observing again makes the observer report the element's place afresh)
            io.unobserve(el);
            io.observe(el);
        };
        const onStart = (e: AnimationEvent) => {
            if (e.target instanceof Element && getComputedStyle(e.target, e.pseudoElement || null).animationIterationCount.includes("infinite")) watch(e.target);
        };
        document.addEventListener("animationstart", onStart);
        const targets = document.getAnimations().map((a) => (a.effect instanceof KeyframeEffect ? a.effect.target : null));
        new Set(targets).forEach((el) => el && watch(el));
        return () => {
            document.removeEventListener("animationstart", onStart);
            io.disconnect();
        };
    }, []);
    return null;
}
