"use client";

import { useEffect, useRef } from "react";
import { CELL, CELL_COMPACT, DOT_RGB, TWINKLE, dotSeeds, runDotCanvas } from "./dotCanvas";
import "./footer-gem.css";

/*
 * The dotted background of the footer's contact band ("Have questions? Let's talk."): sparse, faint dots on a loose
 * grid, like a halftone screen, each twinkling slowly; thinner toward the band's edges. It never competes with what you
 * read or click: there are no dots behind the buttons and contact cards, or over the diamond. Around the cursor the dots gather: finer dots
 * fill in, the grid's own dots show more often, and those closest take on a soft brand-green glow. It covers the footer
 * from its top to just below the contact band (desktop: .ft-top; phones: .ftm-contact).
 * Decorative (aria-hidden), a background layer that takes no space.
 */
export function FooterDots({ compact = false }: { compact?: boolean }) {
    const ref = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = ref.current;
        const out = canvas?.getContext("2d");
        const footer = canvas?.closest("footer");
        if (!canvas || !out || !footer) return;

        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const cell = compact ? CELL_COMPACT : CELL;
        const bandOf = () => footer.querySelector<HTMLElement>(compact ? ".ftm-contact" : ".ft-top");

        let cols = 0;
        let rows = 0;
        let img: ImageData | null = null;
        let seeds = dotSeeds(0);
        // the buttons and contact cards, in dots: kept clear of dots (only their own area, not the gaps between them)
        let keepClear: [number, number, number, number][] = [];
        // the diamond, as a circle (centre x, y, radius in dots): no dots drawn over it
        let gem: [number, number, number] | null = null;
        let measuredAt = -1e9;
        const measureClear = () => {
            const band = bandOf();
            if (!band) return;
            const fb = footer.getBoundingClientRect();
            // just the buttons and cards themselves: the gaps between them keep their dots
            const pad = 2;
            keepClear = [...band.querySelectorAll<HTMLElement>("a, button")].map((el) => {
                const r = el.getBoundingClientRect();
                return [(r.left - fb.left - pad) / cell, (r.top - fb.top - pad) / cell, (r.right - fb.left + pad) / cell, (r.bottom - fb.top + pad) / cell];
            });
            const g = footer.querySelector<HTMLElement>(".fg-gem")?.getBoundingClientRect();
            gem = g && g.width > 0 ? [(g.left + g.width / 2 - fb.left) / cell, (g.top + g.height / 2 - fb.top) / cell, (g.width * 0.4) / cell] : null;
        };
        const size = () => {
            const band = bandOf();
            const W = footer.clientWidth;
            // the copy of the footer that CSS hides (desktop or phone) has no size: nothing to draw there
            if (!band || W < 1 || band.offsetHeight < 1) return;
            const H = band.getBoundingClientRect().bottom - footer.getBoundingClientRect().top + (compact ? 24 : 30);
            const nextCols = Math.ceil(W / cell);
            const nextRows = Math.max(20, Math.ceil(H / cell));
            measureClear();
            if (nextCols === cols && nextRows === rows) return;
            cols = nextCols;
            rows = nextRows;
            canvas.width = cols;
            canvas.height = rows;
            // whole dots only, so every dot is the same size (the footer clips the last part-dot)
            canvas.style.width = `${cols * cell}px`;
            canvas.style.height = `${rows * cell}px`;
            img = out.createImageData(cols, rows);
            seeds = dotSeeds(cols * rows);
        };

        // where the cursor is over the band (in dots), for the gathering of dots that follows it
        const lens = { x: -999, y: -999, tx: -999, ty: -999, k: 0, tk: 0 };

        const draw = (t: number, dt: number) => {
            if (!img) return;
            // the buttons and cards slide in when the footer arrives: re-measure them now and then
            if (t - measuredAt > 1000) {
                measuredAt = t;
                measureClear();
            }
            lens.x += (lens.tx - lens.x) * Math.min(1, dt * 0.01);
            lens.y += (lens.ty - lens.y) * Math.min(1, dt * 0.01);
            lens.k += (lens.tk - lens.k) * Math.min(1, dt * 0.006);
            const lensR = (compact ? 80 : 120) / cell;
            const edgeY = 70 / cell;
            const edgeX = cols * 0.06;
            const tw = t * TWINKLE;
            const { seed, phase } = seeds;
            const px = img.data;
            for (let y = 0; y < rows; y++) {
                const fy = Math.min(1, y / edgeY, (rows - 1 - y) / edgeY);
                const dy = y - lens.y;
                for (let x = 0; x < cols; x++) {
                    const i = y * cols + x;
                    const dx = x - lens.x;
                    // the gathering fades out near the diamond, so dots never pile up into a halo round its edge
                    const gd = gem ? Math.sqrt((x - gem[0]) ** 2 + (y - gem[1]) ** 2) / gem[2] : 9;
                    const awayFromGem = Math.max(0, Math.min(1, (gd - 1.05) / 0.6));
                    const near = lens.k > 0.01 ? lens.k * awayFromGem * Math.exp(-(dx * dx + dy * dy) / (2 * lensR * lensR)) : 0;
                    const onGrid = x % 3 === 0 && y % 3 === 0;
                    // the loose grid everywhere (like a halftone screen); near the cursor, finer dots fill in between
                    const finer = !onGrid && near > 0.12 && (x + y) % 2 === 0;
                    let on = false;
                    const overGem = gem !== null && (x - gem[0]) ** 2 + (y - gem[1]) ** 2 < gem[2] * gem[2];
                    if ((onGrid || finer) && !overGem && !keepClear.some(([l, t, r, b]) => x >= l && x <= r && y >= t && y <= b)) {
                        const fx = Math.min(1, x / edgeX, (cols - 1 - x) / edgeX);
                        const edge = Math.max(0, Math.min(fx, fy));
                        // around the cursor the dots gather: the grid shows more of its dots, and finer ones appear
                        const density = (onGrid ? 0.12 * edge * (1 + 4.5 * near) : 0.5 * near * edge) * (0.35 + 0.65 * awayFromGem);
                        on = seed[i] < density * (0.6 + 0.4 * Math.sin(tw + phase[i]));
                    }
                    // closest to the cursor, a soft brand-green glow
                    const g = Math.min(1, near * 1.2);
                    const o = i * 4;
                    px[o] = DOT_RGB[0] + (111 - DOT_RGB[0]) * g;
                    px[o + 1] = DOT_RGB[1] + (212 - DOT_RGB[1]) * g;
                    px[o + 2] = DOT_RGB[2] + (148 - DOT_RGB[2]) * g;
                    px[o + 3] = on ? 255 : 0;
                }
            }
            out.putImageData(img, 0, 0);
        };

        const stopLoop = runDotCanvas(canvas, { size, draw, watch: [footer, bandOf()], reduce });

        const onMove = (e: PointerEvent) => {
            if (e.pointerType !== "mouse") return;
            const b = canvas.getBoundingClientRect();
            const inside = e.clientY < b.bottom;
            lens.tx = (e.clientX - b.left) / cell;
            lens.ty = (e.clientY - b.top) / cell;
            lens.tk = inside ? 1 : 0;
            if (inside && lens.k < 0.01) {
                lens.x = lens.tx;
                lens.y = lens.ty;
            }
        };
        const onLeave = () => (lens.tk = 0);
        if (!reduce) {
            footer.addEventListener("pointermove", onMove);
            footer.addEventListener("pointerleave", onLeave);
        }
        return () => {
            stopLoop();
            footer.removeEventListener("pointermove", onMove);
            footer.removeEventListener("pointerleave", onLeave);
        };
    }, [compact]);

    return <canvas ref={ref} className={compact ? "fd-dots fd-dots-m" : "fd-dots"} aria-hidden="true" />;
}
