/*
 * Shared by the footer's dotted pieces (FooterGem, the diamond; FooterDots, the field behind the contact band):
 * the 1-bit look (dot size, colour, the 8×8 ordered dither) and the frame loop that runs only while the canvas is on
 * screen and the tab is visible, about 30 times a second, or draws once and stops for reduced motion.
 */

/** Pixels per dot, in CSS pixels (finer on phones, where things are small). */
export const CELL = 2;
export const CELL_COMPACT = 1.5;

/** A soft silver-mint, not pure white: these live in the background. */
export const DOT_RGB: [number, number, number] = [206, 224, 213];

/** The 8×8 Bayer matrix, as thresholds between 0 and 1. */
export const BAYER: number[] = (() => {
    let m = [[0]];
    while (m.length < 8) {
        const n = m.length;
        const next: number[][] = Array.from({ length: n * 2 }, () => new Array<number>(n * 2).fill(0));
        for (let y = 0; y < n; y++)
            for (let x = 0; x < n; x++) {
                const v = m[y][x] * 4;
                next[y][x] = v;
                next[y][x + n] = v + 2;
                next[y + n][x] = v + 3;
                next[y + n][x + n] = v + 1;
            }
        m = next;
    }
    return m.flat().map((v) => (v + 0.5) / 64);
})();

/** The slow twinkle every dot shares (radians per millisecond): a dot fades in or out over a few seconds. */
export const TWINKLE = 0.0011;

/** Fixed random values per dot (a chance and a twinkle phase), so nothing ever flickers frame to frame. */
export function dotSeeds(count: number) {
    return {
        seed: new Float32Array(count).map(() => Math.random()),
        phase: new Float32Array(count).map(() => Math.random() * Math.PI * 2),
    };
}

/**
 * Runs `draw` on a canvas: every frame (capped at 30 a second) while it is on screen and the tab is visible; once,
 * still, with reduced motion. `size` is called first and whenever one of `watch` changes size. Returns the cleanup.
 */
export function runDotCanvas(canvas: HTMLCanvasElement, opts: { size: () => void; draw: (t: number, dt: number) => void; watch: (Element | null | undefined)[]; reduce: boolean }) {
    const { size, draw, watch, reduce } = opts;
    let raf = 0;
    let last = 0;
    let visible = false;
    const loop = (t: number) => {
        raf = requestAnimationFrame(loop);
        if (t - last < 1000 / 30) return;
        const dt = last ? Math.min(100, t - last) : 16;
        last = t;
        draw(t, dt);
    };
    const start = () => {
        if (!raf && visible && !reduce && !document.hidden) {
            last = 0;
            raf = requestAnimationFrame(loop);
        }
    };
    const stop = () => {
        cancelAnimationFrame(raf);
        raf = 0;
    };
    const io = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        if (visible) start();
        else stop();
    });
    io.observe(canvas);
    const ro = new ResizeObserver(() => {
        size();
        if (reduce || !raf) draw(performance.now(), 16);
    });
    watch.forEach((el) => el && ro.observe(el));
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);
    size();
    draw(performance.now(), 16);
    return () => {
        stop();
        io.disconnect();
        ro.disconnect();
        document.removeEventListener("visibilitychange", onVis);
    };
}
