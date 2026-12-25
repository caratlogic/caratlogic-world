/**
 * The first screen's entrance: a short rise and fade, run by CSS (`[data-enter]`, globals.css) from the very first
 * paint. Nothing waits for the page's scripts, so a page's headline shows as soon as its HTML arrives.
 *
 *     <h1 {...enter(0.1)}>
 *
 * `delay` is in seconds (steps of 0.05, up to 1.5). `soft` sharpens from a blur as well.
 */
export const enter = (delay = 0, soft = false) => ({ "data-enter": Math.min(30, Math.max(0, Math.round(delay * 20))), ...(soft ? { "data-enter-soft": "" } : {}) });
