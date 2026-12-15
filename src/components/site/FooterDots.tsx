"use client";

import { useEffect, useRef } from "react";
import { CELL, CELL_COMPACT, DOT_RGB, TWINKLE, dotSeeds, runDotCanvas } from "./dotCanvas";
import "./footer-gem.css";

/*
 * The dotted background of the footer's contact band ("Have questions? Let's talk."): sparse, faint dots on a loose
 * grid, like a halftone screen, each twinkling slowly; thinner toward the band's edges. It never competes with what you
 * read or click: there are no dots behind the buttons and contact cards, and the dots clear away around the cursor. It covers the footer from its top to just below the contact band (desktop: .ft-top; phones: .ftm-contact).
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
        // the buttons and contact cards, in dots (with a margin): kept clear of dots
        let keepClear: [number, number, number, number][] = [];
        let measuredAt = -1e9;
        const measureClear = () => {
            const band = bandOf();
            if (!band) return;
            const fb = footer.getBoundingClientRect();
            const pad = 14;
            keepClear = [...band.querySelectorAll<HTMLElement>("a, button")].map((el) => {
                const r = el.getBoundingClientRect();
                return [(r.left - fb.left - pad) / cell, (r.top - fb.top - pad) / cell, (r.right - fb.left + pad) / cell, (r.bottom - fb.top + pad) / cell];
            });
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

        // where the cursor is over the band (in dots), for the clear patch that follows it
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
            const lensR = (compact ? 90 : 130) / cell;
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
                    let on = false;
                    // dots sit on a loose grid (every third), like a halftone screen, never in clumps
                    if (x % 3 === 0 && y % 3 === 0 && !keepClear.some(([l, t, r, b]) => x >= l && x <= r && y >= t && y <= b)) {
                        const fx = Math.min(1, x / edgeX, (cols - 1 - x) / edgeX);
                        const dx = x - lens.x;
                        const near = lens.k > 0.01 ? lens.k * Math.exp(-(dx * dx + dy * dy) / (2 * lensR * lensR)) : 0;
                        // around the cursor the dots thin out to almost none
                        const density = 0.12 * (1 - 0.95 * near) * Math.max(0, Math.min(fx, fy));
                        on = seed[i] < density * (0.6 + 0.4 * Math.sin(tw + phase[i]));
                    }
                    const o = i * 4;
                    px[o] = DOT_RGB[0];
                    px[o + 1] = DOT_RGB[1];
                    px[o + 2] = DOT_RGB[2];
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
