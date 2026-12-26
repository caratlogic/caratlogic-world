/**
 * The first screen's entrance: a short rise and fade, run by CSS (`[data-enter]`, globals.css) from the very first
 * paint. Nothing waits for the page's scripts, so a page's headline shows as soon as its HTML arrives.
 *
 *     <h1 {...enter(0.1)}>
 *
 * `delay` is in seconds (steps of 0.05, up to 1.5). `soft` sharpens from a blur as well.
 */
export const enter = (delay = 0, soft = false) => ({ "data-enter": Math.min(30, Math.max(0, Math.round(delay * 20))), ...(soft ? { "data-enter-soft": "" } : {}) });

/** The same rise without the fade, for the first screen's main picture: it can be seen from the first paint. */
export const enterRise = { "data-enter": 0, "data-enter-rise": "" };

/** An empty image, for `<source media>`: a picture made for the other screen size isn't downloaded. */
export const NO_IMAGE = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";
