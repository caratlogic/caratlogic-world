import { cubicBezier } from "motion/react";

/*
 * The demo's moving parts: the camera over the app, and the pointer above it. Every move is worked out ahead as a
 * path and handed to the browser as keyframes on transforms (Web Animations), so it runs on the compositor and stays
 * smooth even while the page is busy rendering.
 */

/** The app's own size; the frame shows it scaled. */
export const W = 1440;
export const H = 689;

/** The whole demo's speed: 1 is full speed, 0.75 is a quarter slower. The pointer, the camera and the script all follow it. */
export const PACE = 0.75;

export type Point = { x: number; y: number };
type Cam = { z: number; u: number; v: number };

export const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);
/** The camera never looks past the app's edges. */
const pan = (u: number, z: number) => clamp(u, 0, Math.max(z - 1, 0));

/** The camera's spring (critically damped, so it never overshoots), in 1/ms, and when it has settled. */
const STIFF = 0.0088 * PACE;
const SETTLED = 1000 / PACE;
/** Quick off the mark with a soft landing; the two axes differ a little, which bends the path like a hand does. */
const easeX = cubicBezier(0.42, 0, 0.12, 1);
const easeY = cubicBezier(0.36, 0.02, 0.16, 1);
/** How far behind the pointer its name tag runs, and each image of the trail it leaves at speed (ms). */
const TAG_LAG = 46;
const TRAIL = [11, 22, 33];

export type Rig = ReturnType<typeof createRig>;

export function createRig(el: { app: HTMLElement; cursor: HTMLElement; arrow: HTMLElement; tail: HTMLElement; trail: HTMLElement[] }, start: Point) {
    let w = 0;
    const rest: Cam = { z: 1, u: 0, v: 0 };
    const cam = { t0: -1e6, from: rest, speed: { z: 0, u: 0, v: 0 }, to: rest };
    const path = { t0: -1e6, d: 1, from: start, to: start };
    let running: Animation[] = [];
    let queued = false;

    const now = () => (document.timeline.currentTime as number | null) ?? performance.now();

    const camAt = (t: number): Cam => {
        const s = Math.max(t - cam.t0, 0);
        const k = Math.exp(-STIFF * s);
        const at = (key: keyof Cam) => {
            const gap = cam.from[key] - cam.to[key];
            return cam.to[key] + (gap + (cam.speed[key] + STIFF * gap) * s) * k;
        };
        const z = Math.max(at("z"), 1);
        return { z, u: pan(at("u"), z), v: pan(at("v"), z) };
    };
    const pointAt = (t: number): Point => {
        const p = clamp((t - path.t0) / path.d, 0, 1);
        return { x: path.from.x + (path.to.x - path.from.x) * easeX(p), y: path.from.y + (path.to.y - path.from.y) * easeY(p) };
    };
    /** The pointer's place in the frame, in pixels. */
    const onScreen = (t: number): Point => {
        const c = camAt(t);
        const p = pointAt(t);
        return { x: w * ((p.x / W) * c.z - c.u), y: (w / W) * H * ((p.y / H) * c.z - c.v) };
    };
    const size = () => Math.max(0.76, w / W);

    const play = () => {
        queued = false;
        if (!w) return;
        const t0 = now();
        const end = Math.max(cam.t0 + SETTLED, path.t0 + path.d + 90, t0 + 1);
        const n = Math.max(1, Math.ceil((end - t0) / (1000 / 60)));
        const k = size();
        const app: string[] = [];
        const cursor: string[] = [];
        const arrow: string[] = [];
        const tail: string[] = [];
        const trail = el.trail.map(() => ({ transform: [] as string[], opacity: [] as number[] }));
        const place = (p: Point) => `translate3d(${p.x.toFixed(2)}px, ${p.y.toFixed(2)}px, 0) scale(${k.toFixed(4)})`;
        for (let i = 0; i <= n; i++) {
            const t = t0 + ((end - t0) * i) / n;
            const c = camAt(t);
            const p = onScreen(t);
            const a = onScreen(t - 12);
            const b = onScreen(t + 12);
            const vx = (b.x - a.x) / 24;
            const speed = Math.hypot(b.x - a.x, b.y - a.y) / 24;
            const late = onScreen(t - TAG_LAG);
            app.push(`translate3d(${(-c.u * w).toFixed(2)}px, ${((-c.v * w * H) / W).toFixed(2)}px, 0) scale(${((w / W) * c.z).toFixed(5)})`);
            cursor.push(place(p));
            arrow.push(`rotate(${clamp(vx * 5.5, -13, 13).toFixed(2)}deg)`);
            tail.push(`translate3d(${clamp((late.x - p.x) / k, -52, 52).toFixed(2)}px, ${clamp((late.y - p.y) / k, -34, 34).toFixed(2)}px, 0)`);
            trail.forEach((f, j) => {
                f.transform.push(place(onScreen(t - TRAIL[j])));
                f.opacity.push(clamp((speed - 0.35) / 1.6, 0, 1) * (0.34 - j * 0.1));
            });
        }
        const before = running;
        const run = (node: HTMLElement, frames: PropertyIndexedKeyframes) => {
            const anim = node.animate(frames, { duration: end - t0, fill: "both", easing: "linear" });
            anim.startTime = t0; // in step with what the last frame showed
            return anim;
        };
        running = [run(el.app, { transform: app }), run(el.cursor, { transform: cursor }), run(el.arrow, { transform: arrow }), run(el.tail, { transform: tail }), ...el.trail.map((node, j) => run(node, trail[j]))];
        before.forEach((a) => a.cancel());
    };
    /** A camera move and a pointer move asked for together start on the same frame. */
    const queue = () => {
        if (queued) return;
        queued = true;
        queueMicrotask(play);
    };

    return {
        /** The frame's width changed. */
        fit(width: number) {
            w = width;
            queue();
        },
        /** Moves the camera `z` times closer, centred on a point of the app. */
        look(z: number, p: Point) {
            const t = now();
            const at = camAt(t);
            const next = camAt(t + 1);
            cam.from = at;
            cam.speed = { z: next.z - at.z, u: next.u - at.u, v: next.v - at.v };
            cam.to = { z, u: pan((z * p.x) / W - 0.5, z), v: pan((z * p.y) / H - 0.5, z) };
            cam.t0 = t;
            queue();
        },
        /** Sends the pointer to a point of the app; returns how long that takes (ms). */
        move(p: Point) {
            const t = now();
            path.from = pointAt(t);
            path.to = p;
            path.d = clamp(150 + Math.hypot(p.x - path.from.x, p.y - path.from.y) / 3.1, 190, 430) / PACE;
            path.t0 = t;
            queue();
            return path.d;
        },
        /** Where a point of the app will sit in the frame once the camera has settled. */
        settled(p: Point) {
            const { z, u, v } = cam.to;
            return { x: w * ((p.x / W) * z - u), y: (w / W) * H * ((p.y / H) * z - v), w, h: (w / W) * H, k: size() };
        },
        stop() {
            running.forEach((a) => a.pause());
        },
    };
}
