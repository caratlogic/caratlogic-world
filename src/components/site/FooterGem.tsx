"use client";

import { useEffect, useRef } from "react";
import { BAYER, CELL, CELL_COMPACT, DOT_RGB, TWINKLE, dotSeeds, runDotCanvas } from "./dotCanvas";
import "./footer-gem.css";

/*
 * The footer's diamond, on its own (no haze around it): a brilliant cut drawn live and printed in 1-bit dither like an
 * old halftone, with a starburst glint that flares now and then. It turns slowly by itself and leans toward the cursor;
 * the light follows the cursor too, so facets flash as you move. Decorative (aria-hidden), a background layer that
 * takes no space. Where it sits is set only in footer-gem.css (.site-footer .fg-gem / .fg-gem-m), so it can be moved
 * without touching anything else.
 *
 * Each frame: the 57 facets (table, crown, girdle, pavilion) are turned in 3D and shaded like a lit stone (back facets
 * dimly first, the "inside" seen through the crystal, then front facets and their edges, then the glint); that grey
 * picture, drawn small, becomes dots with an 8×8 ordered dither plus a little fixed grain that twinkles slowly.
 */

type V3 = [number, number, number];

/** A round brilliant: 16 girdle points, an 8-sided table above, 8 lower points and the culet below. */
function brilliant(): V3[][] {
    const ring = (n: number, r: number, y: number, turn = 0): V3[] => Array.from({ length: n }, (_, i) => {
        const a = ((i + turn) / n) * Math.PI * 2;
        return [Math.cos(a) * r, y, Math.sin(a) * r];
    });
    const g = ring(16, 1, 0);
    const table = ring(8, 0.56, 0.36);
    const low = ring(8, 0.53, -0.43, 0.5);
    const culet: V3 = [0, -0.86, 0];
    const gi = (k: number) => g[(k + 16) % 16];
    const faces: V3[][] = [table];
    for (let j = 0; j < 8; j++) {
        const j1 = (j + 1) % 8;
        faces.push([table[j], table[j1], gi(2 * j + 1)]); // star
        faces.push([table[j], gi(2 * j - 1), gi(2 * j)]); // upper girdle
        faces.push([table[j], gi(2 * j), gi(2 * j + 1)]);
        faces.push([gi(2 * j), gi(2 * j + 1), low[j]]); // lower girdle
        faces.push([gi(2 * j + 1), gi(2 * j + 2), low[j]]);
        faces.push([low[j], gi(2 * j + 2), low[j1]]); // pavilion
        faces.push([low[j], low[j1], culet]);
    }
    return faces;
}

const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a: V3): V3 => {
    const l = Math.hypot(a[0], a[1], a[2]) || 1;
    return [a[0] / l, a[1] / l, a[2] / l];
};

export function FooterGem({ compact = false }: { compact?: boolean }) {
    const ref = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = ref.current;
        const out = canvas?.getContext("2d");
        const src = document.createElement("canvas");
        const sx = src.getContext("2d", { willReadFrequently: true });
        if (!canvas || !out || !sx) return;

        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const cell = compact ? CELL_COMPACT : CELL;
        const faces = brilliant();
        const centre: V3 = [0, -0.2, 0];
        const facetSeed = faces.map((_, i) => ((Math.sin(i * 91.7) * 43758.5) % 1 + 1) % 1);

        let res = 0;
        let img: ImageData | null = null;
        let seeds = dotSeeds(0);
        const size = () => {
            const css = canvas.clientWidth;
            if (css < 1) return; // the copy of the footer that CSS hides has no size
            const next = Math.max(60, Math.round(css / cell));
            if (next === res) return;
            res = next;
            canvas.width = canvas.height = src.width = src.height = res;
            img = out.createImageData(res, res);
            seeds = dotSeeds(res * res);
        };

        // the cursor turns the stone a little and moves the light; without one, both drift by themselves
        const aim = { x: 0, y: 0, has: false };
        const now = { x: 0, y: 0 };
        let yaw = 0.4;

        const draw = (t: number, dt: number) => {
            if (!img) return;
            const R = res * 0.37;
            const cx = res * 0.5;
            const cy = res * 0.5 - 0.25 * R;
            const D = 5;

            if (!aim.has) {
                aim.x = Math.sin(t * 0.00031) * 0.6;
                aim.y = Math.cos(t * 0.00023) * 0.4;
            }
            now.x += (aim.x - now.x) * Math.min(1, dt * 0.004);
            now.y += (aim.y - now.y) * Math.min(1, dt * 0.004);
            if (!reduce) yaw += dt * 0.00013;
            const ry = yaw + now.x * 0.7;
            const rx = 0.16 + now.y * 0.12; // nearly side-on: the crown and the pavilion's V, like a stone held up to the light
            const light = norm([-0.45 + now.x * 0.9, 0.75 - now.y * 0.5, 0.6]);
            const cam: V3 = [0, 0, D];

            const [cY, sY, cX, sX] = [Math.cos(ry), Math.sin(ry), Math.cos(rx), Math.sin(rx)];
            const turn = (p: V3): V3 => {
                const x = p[0] * cY + p[2] * sY;
                const z = -p[0] * sY + p[2] * cY;
                const y = p[1];
                return [x, y * cX - z * sX, y * sX + z * cX];
            };
            const proj = (p: V3): [number, number] => {
                const s = (D - 1.2) / (D - p[2]);
                return [cx + p[0] * s * R, cy - p[1] * s * R];
            };

            sx.globalCompositeOperation = "source-over";
            sx.fillStyle = "#000";
            sx.fillRect(0, 0, res, res);

            const front: { pts: [number, number][]; lum: number }[] = [];
            const back: { pts: [number, number][]; lum: number }[] = [];
            faces.forEach((f, i) => {
                const p = f.map(turn);
                const c = p.reduce<V3>((a, q) => [a[0] + q[0] / p.length, a[1] + q[1] / p.length, a[2] + q[2] / p.length], [0, 0, 0]);
                let n = norm(cross(sub(p[1], p[0]), sub(p[2], p[0])));
                if (dot(n, sub(c, turn(centre))) < 0) n = [-n[0], -n[1], -n[2]];
                const v = norm(sub(cam, c));
                const facing = dot(n, v) > 0;
                const nn: V3 = facing ? n : [-n[0], -n[1], -n[2]];
                const k = 2 * dot(nn, v);
                const r = norm([nn[0] * k - v[0], nn[1] * k - v[1], nn[2] * k - v[2]]);
                const spec = Math.pow(Math.max(0, dot(r, light)), 24);
                const band = Math.max(0, Math.min(1, (r[1] - 0.45) * 2.2));
                const fire = 0.5 + 0.5 * Math.sin(t * 0.0016 + facetSeed[i] * 40 + ry * 6);
                // most facets dark, a few lit by the light, and now and then one flashes (the "fire")
                const lum = 0.02 + 0.12 * Math.max(0, dot(nn, light)) + 0.95 * spec + 0.12 * band + 0.7 * Math.pow(fire, 6) + (nn[1] < 0 ? 0.1 : 0);
                (facing ? front : back).push({ pts: p.map(proj), lum });
            });
            const poly = (pts: [number, number][]) => {
                sx.beginPath();
                pts.forEach(([x, y], i) => (i ? sx.lineTo(x, y) : sx.moveTo(x, y)));
                sx.closePath();
            };
            // brightness in a few fixed steps: a facet's dot pattern then holds still until its light really changes,
            // instead of shimmering with every tiny turn
            const grey = (l: number, a = 1) => {
                const v = Math.round((Math.round(Math.max(0, Math.min(1, l)) * 6) / 6) * 255);
                return `rgba(${v},${v},${v},${a})`;
            };
            for (const f of back) {
                poly(f.pts);
                sx.fillStyle = grey(0.04 + f.lum * 0.35);
                sx.fill();
            }
            for (const f of front) {
                poly(f.pts);
                sx.fillStyle = grey(f.lum, 0.85);
                sx.fill();
            }
            sx.lineWidth = Math.max(1, res / 200);
            sx.lineJoin = "round";
            for (const f of front) {
                poly(f.pts);
                sx.strokeStyle = grey(0.92); // the facet lines, solid, so the cut always reads
                sx.stroke();
            }

            // the glint: a soft core and a few rays at the upper left of the crown (it stays there while the stone
            // turns), resting small and flaring up every few seconds
            const [gx, gy] = proj([-0.86, 0.12 * cX, 0.12 * sX]);
            const flare = reduce ? 0.8 : 0.35 + 0.75 * Math.pow(Math.abs(Math.sin(t * 0.0006)), 8);
            sx.globalCompositeOperation = "lighter";
            // a small, bright core (a wide soft one turns into a fuzzy cloud of dots once dithered)
            const core = sx.createRadialGradient(gx, gy, 0, gx, gy, R * 0.14 * flare);
            core.addColorStop(0, `rgba(255,255,255,${Math.min(1, 1.2 * flare)})`);
            core.addColorStop(0.5, `rgba(255,255,255,${0.55 * flare})`);
            core.addColorStop(1, "rgba(255,255,255,0)");
            sx.fillStyle = core;
            sx.fillRect(gx - R, gy - R, R * 2, R * 2);
            const ray = (angle: number, len: number, w: number) => {
                const ex = gx + Math.cos(angle) * len;
                const ey = gy + Math.sin(angle) * len;
                const g = sx.createLinearGradient(gx, gy, ex, ey);
                g.addColorStop(0, `rgba(255,255,255,${0.95 * flare})`);
                g.addColorStop(0.6, `rgba(255,255,255,${0.35 * flare})`);
                g.addColorStop(1, "rgba(255,255,255,0)");
                sx.strokeStyle = g;
                sx.lineWidth = w;
                sx.beginPath();
                sx.moveTo(gx, gy);
                sx.lineTo(ex, ey);
                sx.stroke();
            };
            const spin = t * 0.00008;
            ray(-2.36 + spin, R * 1.25 * flare, res / 80);
            ray(0.79 + spin, R * 0.4 * flare, res / 160);
            ray(-0.79 + spin, R * 0.32 * flare, res / 160);
            ray(2.36 + spin, R * 0.32 * flare, res / 160);
            ray(0, R * 0.5 * flare, res / 220);
            ray(Math.PI, R * 0.5 * flare, res / 220);
            ray(-Math.PI / 2, R * 0.42 * flare, res / 220);
            ray(Math.PI / 2, R * 0.42 * flare, res / 220);

            // grey to dots; the grain is each dot's own fixed value with the slow shared twinkle, so nothing flickers
            const grey8 = sx.getImageData(0, 0, res, res).data;
            const px = img.data;
            const tw = t * TWINKLE;
            const { seed, phase } = seeds;
            for (let y = 0; y < res; y++) {
                const row = (y & 7) * 8;
                for (let x = 0; x < res; x++) {
                    const i = y * res + x;
                    const g = grey8[i * 4] / 255;
                    const on = g > 0.03 && g + (seed[i] - 0.5) * 0.1 + 0.03 * Math.sin(tw + phase[i]) > BAYER[row + (x & 7)];
                    const o = i * 4;
                    px[o] = DOT_RGB[0];
                    px[o + 1] = DOT_RGB[1];
                    px[o + 2] = DOT_RGB[2];
                    px[o + 3] = on ? 255 : 0;
                }
            }
            out.putImageData(img, 0, 0);
        };

        const stopLoop = runDotCanvas(canvas, { size, draw, watch: [canvas], reduce });

        // the cursor anywhere over the footer steers it
        const footer = canvas.closest("footer");
        const onMove = (e: PointerEvent) => {
            if (e.pointerType !== "mouse") return;
            const b = canvas.getBoundingClientRect();
            aim.x = Math.max(-1, Math.min(1, (e.clientX - (b.left + b.width / 2)) / 700));
            aim.y = Math.max(-1, Math.min(1, (e.clientY - (b.top + b.height / 2)) / 500));
            aim.has = true;
        };
        const onLeave = () => (aim.has = false);
        if (!reduce) {
            footer?.addEventListener("pointermove", onMove);
            footer?.addEventListener("pointerleave", onLeave);
        }
        return () => {
            stopLoop();
            footer?.removeEventListener("pointermove", onMove);
            footer?.removeEventListener("pointerleave", onLeave);
        };
    }, [compact]);

    return <canvas ref={ref} className={compact ? "fg-gem fg-gem-m" : "fg-gem"} aria-hidden="true" />;
}
