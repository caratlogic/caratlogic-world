"use client";

import { useEffect, useRef, type RefObject } from "react";
import { useReducedMotion } from "motion/react";

/*
 * The hero's backdrop: a field of tiny diamond dots.
 * - A soft lens follows the cursor (or drifts on its own when the cursor is elsewhere), lifting and pushing the
 *   dots under it into brighter, larger diamonds.
 * - Every so often a ping ripples out from a dot with a small product label ("#M-1042 · Out on memo"), and a click
 *   on the background drops one right there.
 * - Dots stay faint behind the copy and fade out above the product frame, so nothing competes with the text.
 * Drawn on one canvas, only as tall as the field shows, about 30 times a second (a soft light needs no more; a click's
 * sparks get every frame); stopped when off screen or the tab is hidden; a still field for reduced motion.
 * Its drift and fade on scroll are in hero.css.
 */

/** A ripple from one dot; `box` is where its label sits (null: no room for one), `tag` the label's picture. */
type Ping = { x: number; y: number; r: number; age: number; life: number; tag: HTMLCanvasElement | null; box: Box | null; strong: boolean };
/** A spark thrown out by a click: a small diamond flying outwards and fading. */
type Spark = { x: number; y: number; vx: number; vy: number; age: number; life: number; size: number };
type Box = { l: number; t: number; r: number; b: number };

const LIFE = 2.6;
const SPAWN_EVERY = 1.25;
const MAX_PINGS = 3; // random ones at a time
const MAX_CLICKED = 6; // with the reader's own clicks on top
const LABEL_H = 24;
const BUCKET_ALPHA = [0.1, 0.16, 0.22, 0.3];

export function HeroField({
    clearRef,
    stopRef,
    labels,
    compact = false,
    topPad = 0,
}: {
    /** The copy block: dots behind it stay faint and labels never land on it. */
    clearRef: RefObject<HTMLElement | null>;
    /** The product frame: the field fades out just above it. */
    stopRef: RefObject<HTMLElement | null>;
    /** Labels shown beside pings (desktop only). */
    labels: string[];
    /** Phones: a tighter grid, a smaller lens and no labels. */
    compact?: boolean;
    /** Space at the top (behind the floating nav) where labels shouldn't appear. */
    topPad?: number;
}) {
    const wrapRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const reduce = useReducedMotion();
    const labelsRef = useRef(labels);
    useEffect(() => {
        labelsRef.current = labels;
    }, [labels]);

    useEffect(() => {
        const wrap = wrapRef.current;
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        if (!wrap || !canvas || !ctx) return;
        const host = wrap.parentElement;
        if (!host) return;

        const mono = getComputedStyle(document.body).getPropertyValue("--font-geist-mono").trim() || "ui-monospace, monospace";
        const font = `500 10.5px ${mono}`;
        const gap = compact ? 22 : 26;
        const lensR = compact ? 110 : 165;

        let w = 0;
        let h = 0;
        let limit = 0; // y where the field ends (just above the product frame)
        let clear: Box = { l: 0, t: 0, r: 0, b: 0 };
        let clearBoxes: Box[] = []; // the copy's actual text lines and buttons
        let pts = new Float32Array(0); // x, y, strength: whole rows of `grid.cols` dots, `gap` apart
        let grid = { cols: 1, rows: 0, ox: 0 };
        const resting = document.createElement("canvas"); // the dots at rest, drawn once per layout
        let pings: Ping[] = [];
        let sparks: Spark[] = [];
        let nextPing = 0;
        let labelIdx = 0;
        const lens = { x: -999, y: -999, tx: -999, ty: -999, on: false, at: 0 };

        const rel = (el: Element, base: DOMRect): Box => {
            const r = el.getBoundingClientRect();
            return { l: r.left - base.left, t: r.top - base.top, r: r.right - base.left, b: r.bottom - base.top };
        };

        /** Measure the canvas, the copy and the frame, then lay the dots out. */
        const layout = () => {
            const base = host.getBoundingClientRect();
            const dpr = Math.min(2, window.devicePixelRatio || 1);
            w = wrap.clientWidth;
            h = wrap.clientHeight;
            const stop = stopRef.current;
            limit = Math.min(h - 30, stop ? rel(stop, base).t - 24 : h - 30);
            h = Math.min(h, Math.ceil(limit + 80)); // the dots have faded out by there
            canvas.style.height = `${h}px`;
            canvas.width = Math.round(w * dpr);
            canvas.height = Math.round(h * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            const copy = clearRef.current;
            if (copy) {
                // the copy block is full width; measure its real text lines and controls instead
                clearBoxes = [];
                const range = document.createRange();
                const walker = document.createTreeWalker(copy, NodeFilter.SHOW_TEXT);
                for (let node = walker.nextNode(); node; node = walker.nextNode()) {
                    if (!node.textContent?.trim()) continue;
                    range.selectNodeContents(node);
                    for (const r of Array.from(range.getClientRects())) {
                        if (r.width && r.height) clearBoxes.push({ l: r.left - base.left, t: r.top - base.top, r: r.right - base.left, b: r.bottom - base.top });
                    }
                }
                // and the pill and buttons as whole shapes
                for (const el of Array.from(copy.querySelectorAll("a, button"))) clearBoxes.push(rel(el, base));
                clear = clearBoxes.reduce(
                    (u, b) => ({ l: Math.min(u.l, b.l), t: Math.min(u.t, b.t), r: Math.max(u.r, b.r), b: Math.max(u.b, b.b) }),
                    { l: Infinity, t: Infinity, r: -Infinity, b: -Infinity },
                );
                if (!isFinite(clear.l)) clear = rel(copy, base);
            }
            const cx = (clear.l + clear.r) / 2 || w / 2;
            const cy = (clear.t + clear.b) / 2 || limit / 2;
            const ex = Math.max(160, (clear.r - clear.l) * 0.42);
            const ey = Math.max(120, (clear.b - clear.t) * 0.56);

            const cols = Math.ceil(w / gap) + 1;
            const rows = Math.ceil(h / gap) + 1;
            const ox = (w - (cols - 1) * gap) / 2;
            const out: number[] = [];
            for (let r = 0; r < rows; r++) {
                const row: number[] = [];
                for (let k = 0; k < cols; k++) {
                    const x = ox + k * gap;
                    const y = 8 + r * gap;
                    const e = ((x - cx) / ex) ** 2 + ((y - cy) / ey) ** 2;
                    const damp = Math.max(0.16, Math.min(1, 0.16 + (e - 0.55) * 1.1));
                    const fade = Math.max(0, Math.min(1, (limit + 60 - y) / 160));
                    const s = damp * fade;
                    row.push(x, y, s);
                }
                if (row.every((v, i) => i % 3 !== 2 || v <= 0.01)) break; // faded out from here down
                out.push(...row);
            }
            pts = new Float32Array(out);
            grid = { cols, rows: out.length / 3 / cols, ox };

            resting.width = canvas.width;
            resting.height = canvas.height;
            const rc = resting.getContext("2d");
            if (!rc) return;
            rc.setTransform(dpr, 0, 0, dpr, 0, 0);
            for (let i = 0; i < pts.length; i += 3) {
                if (pts[i + 2] <= 0.01) continue;
                rc.fillStyle = `rgba(36,92,62,${BUCKET_ALPHA[Math.min(3, Math.floor(pts[i + 2] * 4))]})`;
                rc.fillRect(pts[i] - 0.8, pts[i + 1] - 0.8, 1.6, 1.6);
            }
        };

        /** Labels must stay clear of the copy, the floating cards and the top edge. */
        const blocked = (b: Box) => {
            const pad = 12;
            const hit = (o: Box) => b.l < o.r + pad && b.r > o.l - pad && b.t < o.b + pad && b.b > o.t - pad;
            for (const c of clearBoxes) if (hit(c)) return true;
            const base = host.getBoundingClientRect();
            for (const el of host.querySelectorAll("[data-field-avoid]")) if (hit(rel(el, base))) return true;
            return false;
        };

        /** Where a label fits beside its dot: above-right, above-left, below-right or below-left, clear of the copy, cards and other labels. */
        const place = (x: number, y: number, label: string): Box | null => {
            if (compact || !label) return null;
            ctx.font = font;
            const bw = ctx.measureText(label).width + 30;
            const spots = [
                [x + 12, y - LABEL_H - 8],
                [x - 12 - bw, y - LABEL_H - 8],
                [x + 12, y + 10],
                [x - 12 - bw, y + 10],
                [x - bw / 2, y - LABEL_H - 16],
                [x - bw / 2, y + 16],
                [x + 22, y - LABEL_H / 2],
                [x - 22 - bw, y - LABEL_H / 2],
            ];
            for (const [bx, by] of spots) {
                const box = { l: bx, t: by, r: bx + bw, b: by + LABEL_H };
                if (box.l < 8 || box.r > w - 8 || box.t < topPad + 8 || box.b > limit + 30) continue;
                if (blocked(box)) continue;
                if (pings.some((p) => p.box && box.l < p.box.r + 8 && box.r > p.box.l - 8 && box.t < p.box.b + 6 && box.b > p.box.t - 6)) continue;
                return box;
            }
            return null;
        };

        /** Room around a label's picture for its shadow. */
        const TAG_PAD = 20;
        /** The label as a small picture, drawn once: text drawn on every frame makes the browser redo the page's styles. */
        const tagOf = (box: Box | null, label: string) => {
            if (!box) return null;
            const bw = box.r - box.l;
            const dpr = Math.min(2, window.devicePixelRatio || 1);
            const tag = document.createElement("canvas");
            tag.width = Math.ceil((bw + TAG_PAD * 2) * dpr);
            tag.height = Math.ceil((LABEL_H + TAG_PAD * 2) * dpr);
            const c = tag.getContext("2d");
            if (!c) return null;
            c.setTransform(dpr, 0, 0, dpr, TAG_PAD * dpr, TAG_PAD * dpr);
            c.shadowColor = "rgba(12,12,16,0.12)";
            c.shadowBlur = 14;
            c.shadowOffsetY = 4;
            c.fillStyle = "#ffffff";
            c.beginPath();
            if (c.roundRect) c.roundRect(0, 0, bw, LABEL_H, 12);
            else c.rect(0, 0, bw, LABEL_H);
            c.fill();
            c.shadowColor = "transparent";
            c.strokeStyle = "rgba(36,92,62,0.16)";
            c.stroke();
            c.fillStyle = "#3f9463";
            c.beginPath();
            c.arc(12, LABEL_H / 2, 3, 0, Math.PI * 2);
            c.fill();
            c.fillStyle = "#2b302e";
            c.font = font;
            c.textBaseline = "middle";
            c.fillText(label, 21, LABEL_H / 2 + 0.5);
            return tag;
        };

        const nextLabel = () => {
            const list = labelsRef.current;
            return list.length ? list[labelIdx++ % list.length] : "";
        };

        const spawn = (t: number) => {
            nextPing = t + SPAWN_EVERY;
            for (let tries = 0; tries < 14; tries++) {
                const i = Math.floor(Math.random() * (pts.length / 3)) * 3;
                const x = pts[i];
                const y = pts[i + 1];
                if (pts[i + 2] < 0.85 || y < topPad + 40 || y > limit - 20) continue;
                const label = nextLabel();
                const box = place(x, y, label);
                if (!box && !compact) continue; // keep looking for a dot with room for its label
                pings.push({ x, y, r: 0, age: 0, life: LIFE, tag: tagOf(box, label), box, strong: false });
                return;
            }
        };

        /** A click on the background: a stronger ping from the nearest dot, with the next label. */
        const spawnAt = (cx: number, cy: number) => {
            let best = -1;
            let bestD = Infinity;
            for (let i = 0; i < pts.length; i += 3) {
                const d = (pts[i] - cx) ** 2 + (pts[i + 1] - cy) ** 2;
                if (d < bestD) {
                    bestD = d;
                    best = i;
                }
            }
            if (best < 0 || bestD > gap * gap * 2) return;
            const x = pts[best];
            const y = pts[best + 1];
            // labels near the click make way at once, so rapid clicks swap the label in place instead of
            // stacking or waiting for the old one to fade
            pings = pings.filter((p) => !(p.box && Math.hypot((p.box.l + p.box.r) / 2 - x, (p.box.t + p.box.b) / 2 - y) < 170));
            while (pings.filter((p) => p.strong).length >= MAX_CLICKED) {
                const oldest = pings.findIndex((p) => p.strong);
                if (oldest < 0) break;
                pings.splice(oldest, 1);
            }
            const label = nextLabel();
            const box = place(x, y, label);
            pings.push({ x, y, r: 0, age: 0, life: LIFE + 0.8, tag: tagOf(box, label), box, strong: true });
            // instant feedback on every click: a little burst of diamond sparks
            for (let k = 0; k < 9; k++) {
                const an = (k / 9) * Math.PI * 2 + Math.random() * 0.5;
                const sp = 70 + Math.random() * 90;
                sparks.push({ x: cx, y: cy, vx: Math.cos(an) * sp, vy: Math.sin(an) * sp, age: 0, life: 0.55 + Math.random() * 0.25, size: 2 + Math.random() * 2 });
            }
            if (sparks.length > 90) sparks = sparks.slice(-90);
        };

        const diamond = (x: number, y: number, s: number) => {
            ctx.moveTo(x, y - s);
            ctx.lineTo(x + s, y);
            ctx.lineTo(x, y + s);
            ctx.lineTo(x - s, y);
            ctx.closePath();
        };

        const draw = (t: number, dt: number, still: boolean) => {
            const R2 = lensR * lensR;
            if (lens.on && performance.now() - lens.at > 3500) lens.on = false;
            if (!lens.on) {
                lens.tx = w * (0.5 + 0.4 * Math.sin(t * 0.21));
                lens.ty = Math.max(110, limit * (0.5 + 0.3 * Math.sin(t * 0.33 + 1)));
            }
            if (lens.x < -900) {
                lens.x = lens.tx;
                lens.y = lens.ty;
            }
            const k = Math.min(1, dt * (lens.on ? 10 : 2.4));
            lens.x += (lens.tx - lens.x) * k;
            lens.y += (lens.ty - lens.y) * k;

            if (!still && t > nextPing && pings.filter((p) => !p.strong).length < MAX_PINGS) spawn(t);
            for (const p of pings) {
                p.age += dt;
                p.r += dt * (p.strong ? 190 : 150);
            }
            pings = pings.filter((p) => p.age < p.life);
            for (const k of sparks) {
                k.age += dt;
                k.x += k.vx * dt;
                k.y += k.vy * dt;
                k.vx *= 1 - Math.min(1, dt * 3.2);
                k.vy *= 1 - Math.min(1, dt * 3.2);
            }
            sparks = sparks.filter((k) => k.age < k.life);

            ctx.clearRect(0, 0, w, h);
            if (canvas.width) ctx.drawImage(resting, 0, 0, w, h);

            // only the dots near the lens or a ping are worked out and drawn one by one, over the resting ones
            const lit: number[] = [];
            const near = (x: number, y: number, r: number, visit: (i: number) => void) => {
                const c0 = Math.max(0, Math.ceil((x - r - grid.ox) / gap));
                const c1 = Math.min(grid.cols - 1, Math.floor((x + r - grid.ox) / gap));
                const r1 = Math.min(grid.rows - 1, Math.floor((y + r - 8) / gap));
                for (let q = Math.max(0, Math.ceil((y - r - 8) / gap)); q <= r1; q++) {
                    for (let c = c0; c <= c1; c++) {
                        const i = (q * grid.cols + c) * 3;
                        if (pts[i + 2] > 0.01) visit(i);
                    }
                }
            };
            const pulse = (p: Ping, x: number, y: number) => {
                const band = Math.abs(Math.hypot(x - p.x, y - p.y) - p.r);
                return band < 16 ? (1 - band / 16) * Math.max(0, 1 - p.r / (p.strong ? 320 : 230)) : 0;
            };
            const underLens = new Set<number>();
            if (!still) {
                near(lens.x, lens.y, lensR, (i) => {
                    const x = pts[i];
                    const y = pts[i + 1];
                    const dx = x - lens.x;
                    const dy = y - lens.y;
                    const d2 = dx * dx + dy * dy;
                    if (d2 >= R2) return;
                    const q = 1 - Math.sqrt(d2) / lensR;
                    const m = q * q * (3 - 2 * q);
                    if (m < 0.02) return;
                    let pu = 0;
                    for (const p of pings) pu = Math.max(pu, pulse(p, x, y));
                    underLens.add(i);
                    ctx.clearRect(x - 1.5, y - 1.5, 3, 3); // the lens pushes it aside
                    lit.push(x, y, pts[i + 2], m, pu, dx, dy);
                });
            }
            for (const p of pings) {
                if (p.r > (p.strong ? 320 : 230)) continue; // its ripple has died out
                near(p.x, p.y, p.r + 16, (i) => {
                    const pu = pulse(p, pts[i], pts[i + 1]);
                    if (pu >= 0.02 && !underLens.has(i)) lit.push(pts[i], pts[i + 1], pts[i + 2], 0, pu, 0, 0);
                });
            }

            // the lens's soft green light
            if (!still) {
                const g = ctx.createRadialGradient(lens.x, lens.y, 0, lens.x, lens.y, lensR * 1.5);
                g.addColorStop(0, "rgba(63,148,99,0.13)");
                g.addColorStop(0.6, "rgba(63,148,99,0.04)");
                g.addColorStop(1, "rgba(63,148,99,0)");
                ctx.fillStyle = g;
                ctx.fillRect(lens.x - lensR * 1.5, lens.y - lensR * 1.5, lensR * 3, lensR * 3);
            }

            for (let i = 0; i < lit.length; i += 7) {
                const a = lit[i + 2];
                const m = lit[i + 3];
                const pu = lit[i + 4];
                const dx = lit[i + 5];
                const dy = lit[i + 6];
                const d = Math.hypot(dx, dy) || 1;
                const x = lit[i] + (dx / d) * m * 10;
                const y = lit[i + 1] + (dy / d) * m * 10;
                const s = 1.1 + m * 4.4 + pu * 2.2;
                const al = Math.max(a, 0.55) * (0.25 + 0.75 * Math.max(m, pu));
                ctx.fillStyle = `rgba(49,122,81,${al.toFixed(3)})`;
                ctx.beginPath();
                diamond(x, y, s);
                ctx.fill();
                if (m > 0.45) {
                    // a white facet glint on the biggest diamonds
                    ctx.fillStyle = `rgba(255,255,255,${((m - 0.45) * 1.4).toFixed(3)})`;
                    ctx.beginPath();
                    ctx.moveTo(x, y - s);
                    ctx.lineTo(x + s * 0.5, y - s * 0.5);
                    ctx.lineTo(x, y);
                    ctx.lineTo(x - s * 0.5, y - s * 0.5);
                    ctx.closePath();
                    ctx.fill();
                }
            }
            if (still) return;

            // the lens ring with four slowly turning ticks
            ctx.lineWidth = 1;
            ctx.strokeStyle = "rgba(49,122,81,0.16)";
            ctx.beginPath();
            ctx.arc(lens.x, lens.y, lensR, 0, Math.PI * 2);
            ctx.stroke();
            ctx.strokeStyle = "rgba(49,122,81,0.32)";
            ctx.beginPath();
            for (let q = 0; q < 4; q++) {
                const an = (q * Math.PI) / 2 + t * 0.15;
                const c = Math.cos(an);
                const sn = Math.sin(an);
                ctx.moveTo(lens.x + c * (lensR - 5), lens.y + sn * (lensR - 5));
                ctx.lineTo(lens.x + c * (lensR + 5), lens.y + sn * (lensR + 5));
            }
            ctx.stroke();

            // click sparks
            for (const k of sparks) {
                const f = 1 - k.age / k.life;
                ctx.fillStyle = `rgba(49,122,81,${(0.85 * f).toFixed(3)})`;
                ctx.beginPath();
                diamond(k.x, k.y, k.size * (0.6 + 0.4 * f));
                ctx.fill();
            }

            // pings and their labels
            for (const p of pings) {
                // clicked labels show almost at once (fast clicks must read instantly); random ones ease in
                const fadeIn = p.strong ? Math.min(1, 0.6 + p.age * 8) : Math.min(1, p.age * 5);
                const la = fadeIn * Math.min(1, (p.life - p.age) * 2.2);
                const s = 3.2 * (1 - p.age / p.life) + 1.4;
                ctx.fillStyle = `rgba(49,122,81,${(0.9 * la).toFixed(3)})`;
                ctx.beginPath();
                diamond(p.x, p.y, s);
                ctx.fill();
                if (p.strong && p.r < 320) {
                    // a clicked ping also shows its expanding ring
                    ctx.strokeStyle = `rgba(49,122,81,${(0.32 * (1 - p.r / 320)).toFixed(3)})`;
                    ctx.lineWidth = 1.2;
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                    ctx.stroke();
                }
                if (!p.box || !p.tag) continue;
                const bx = p.box.l;
                const by = p.box.t;
                const bw = p.box.r - p.box.l;
                const bh = LABEL_H;
                ctx.save();
                ctx.globalAlpha = la;
                // pop in: a quick scale from 0.86 to 1 around the label's centre
                const pop = 0.86 + 0.14 * Math.min(1, p.age / 0.18);
                if (pop < 1) {
                    const mx = bx + bw / 2;
                    const my = by + bh / 2;
                    ctx.translate(mx, my);
                    ctx.scale(pop, pop);
                    ctx.translate(-mx, -my);
                }
                ctx.drawImage(p.tag, bx - TAG_PAD, by - TAG_PAD, bw + TAG_PAD * 2, bh + TAG_PAD * 2);
                ctx.restore();
            }
        };

        layout();

        // still field for reduced motion: drawn once, redrawn on resize
        if (reduce) {
            draw(0, 0, true);
            const ro = new ResizeObserver(() => {
                layout();
                draw(0, 0, true);
            });
            ro.observe(wrap);
            return () => ro.disconnect();
        }

        let visible = true;
        const io = new IntersectionObserver(([en]) => {
            visible = en.isIntersecting;
            run();
        });
        io.observe(canvas);
        document.addEventListener("visibilitychange", run);

        const onPointer = (e: PointerEvent) => {
            if (e.pointerType === "touch" || !visible) return;
            const r = canvas.getBoundingClientRect();
            const x = e.clientX - r.left;
            const y = e.clientY - r.top;
            lens.tx = x;
            lens.ty = y;
            lens.on = x >= 0 && x <= r.width && y > 0 && y < limit + 40;
            lens.at = performance.now();
        };
        window.addEventListener("pointermove", onPointer, { passive: true });

        /** What a press in the hero lands on: a control (ignore), the actual letters of the copy, or open background. */
        const CONTROLS = "a, button, input, select, textarea, [role=button], [data-field-avoid], .hx-frame";
        const pressKind = (e: MouseEvent): "control" | "text" | "background" | null => {
            const tg = e.target as Element | null;
            if (!tg || !host.contains(tg)) return null;
            if (tg.closest(CONTROLS)) return "control";
            // the headline and lead boxes are much wider than their words: only the letters themselves count as text
            const block = tg.closest("h1, h2, p");
            if (block) {
                const range = document.createRange();
                const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
                for (let node = walker.nextNode(); node; node = walker.nextNode()) {
                    range.selectNodeContents(node);
                    for (const r of Array.from(range.getClientRects())) {
                        if (e.clientX >= r.left - 2 && e.clientX <= r.right + 2 && e.clientY >= r.top && e.clientY <= r.bottom) return "text";
                    }
                }
            }
            return "background";
        };

        // a press on the open background drops a ping there
        const onDown = (e: PointerEvent) => {
            if (e.button !== 0 || pressKind(e) !== "background") return;
            const r = canvas.getBoundingClientRect();
            const x = e.clientX - r.left;
            const y = e.clientY - r.top;
            if (x < 0 || x > r.width || y < topPad || y > limit + 20) return;
            spawnAt(x, y);
            lens.tx = x;
            lens.ty = y;
            lens.on = true;
            lens.at = performance.now();
        };
        window.addEventListener("pointerdown", onDown, { passive: true });
        // pressing the background never selects text, and double/triple clicks never select a whole heading
        // (click-and-drag on the words still selects them as usual)
        const onMouseDown = (e: MouseEvent) => {
            if (e.button !== 0) return;
            const kind = pressKind(e);
            if (kind === "background" || (kind === "text" && e.detail > 1)) e.preventDefault();
        };
        window.addEventListener("mousedown", onMouseDown);

        const ro = new ResizeObserver(() => layout());
        ro.observe(wrap);
        // the copy and frame settle after their load-in animations and web fonts
        const settle = window.setTimeout(layout, 1800);
        document.fonts?.ready.then(layout);

        let raf = 0;
        let pause = 0;
        let last = performance.now();
        const loop = (now: number) => {
            // the wait between frames is a timer: asking for a frame, even one that draws nothing, puts the page to work
            if (sparks.length) raf = requestAnimationFrame(loop);
            else pause = window.setTimeout(() => (raf = requestAnimationFrame(loop)), 20);
            const dt = Math.min(0.05, (now - last) / 1000);
            last = now;
            draw(now / 1000, dt, false);
        };
        /** Starts or stops the frames as the field comes on or goes off screen. */
        function run() {
            cancelAnimationFrame(raf);
            window.clearTimeout(pause);
            if (visible && !document.hidden) raf = requestAnimationFrame(loop);
        }
        run();

        return () => {
            cancelAnimationFrame(raf);
            window.clearTimeout(pause);
            document.removeEventListener("visibilitychange", run);
            window.clearTimeout(settle);
            window.removeEventListener("pointermove", onPointer);
            window.removeEventListener("pointerdown", onDown);
            window.removeEventListener("mousedown", onMouseDown);
            io.disconnect();
            ro.disconnect();
        };
    }, [reduce, compact, topPad, clearRef, stopRef]);

    return (
        <div ref={wrapRef} aria-hidden="true" className={compact ? "hx-field hx-field-m" : "hx-field"}>
            <canvas ref={canvasRef} style={{ display: "block", width: "100%", height: "100%" }} />
        </div>
    );
}
