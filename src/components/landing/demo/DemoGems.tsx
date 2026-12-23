import { memo } from "react";
import type { GemType, Shape } from "./demo-data";

/*
 * The stones in the demo's stock list, drawn facet by facet instead of as flat icons: each cut's face-up
 * pattern (a brilliant's table, stars, kites and girdle facets; a step cut's nested rows), lit from the top left.
 * Facets of the same shade are merged into one path, so a stone is only a handful of elements.
 */

type P = readonly [number, number];

const TAU = Math.PI * 2;
/** Light from the top left. */
const LIGHT: P = [-0.62, -0.78];

/** What the marketing cards draw: the demo's gemstones, and colourless diamonds. */
export type Stone = { type: GemType | "Diamond"; shape: Shape };

/** Each stone's own colours: deep, body, light. */
const COLOURS: Record<Stone["type"], readonly [string, string, string]> = {
    Diamond: ["#5d7780", "#c3d6db", "#ffffff"],
    Ruby: ["#5a0716", "#c4173a", "#ff9aa9"],
    Sapphire: ["#0a1a55", "#2b52c9", "#a3bcff"],
    Emerald: ["#043a25", "#0f8f58", "#93ebc0"],
    Spinel: ["#6a1038", "#d93b79", "#ffb6d3"],
    Tanzanite: ["#221860", "#5c4ac8", "#c4b9ff"],
    Tourmaline: ["#07473d", "#1f9f87", "#a8f1de"],
    Aquamarine: ["#175c78", "#54b4d1", "#d8f7ff"],
    Garnet: ["#430a10", "#a3222c", "#f29a8e"],
};

/** A brilliant cut's outline at t (0…1, clockwise from the top), centred on 0,0. */
const OUTLINE: Partial<Record<Shape, (t: number) => P>> = {
    Round: (t) => [12.6 * Math.sin(t * TAU), -12.6 * Math.cos(t * TAU)],
    Oval: (t) => [10 * Math.sin(t * TAU), -13.2 * Math.cos(t * TAU)],
    Cushion: (t) => {
        const s = Math.sin(t * TAU);
        const c = Math.cos(t * TAU);
        const r = 12 / Math.pow(Math.pow(Math.abs(s), 3.6) + Math.pow(Math.abs(c), 3.6), 1 / 3.6);
        return [r * s, -r * c];
    },
    Pear: (t) => {
        const a = t * TAU;
        return [13 * Math.sin(a) * Math.pow(Math.sin(a / 2), 1.25), 0.6 - 13.4 * Math.cos(a)];
    },
    Heart: (t) => {
        const a = t * TAU;
        return [0.8 * 16 * Math.pow(Math.sin(a), 3), 1.4 - 0.8 * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a))];
    },
};

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: P, b: P, k: number): P => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

/** A facet's colour for its shade (0 deep … 1 a flash of light). */
function tint(type: Stone["type"], shade: number) {
    const [deep, body, light] = COLOURS[type].map(rgb);
    const mix = (a: number[], b: number[], k: number) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
    const c = shade < 0.48 ? mix(deep, body, shade / 0.48) : shade < 0.86 ? mix(body, light, (shade - 0.48) / 0.38) : mix(light, [255, 255, 255], (shade - 0.86) / 0.14);
    return `rgb(${c.join(",")})`;
}

type Facet = { pts: P[]; shade: number };

const centroid = (pts: P[]): P => [pts.reduce((s, p) => s + p[0], 0) / pts.length, pts.reduce((s, p) => s + p[1], 0) / pts.length];
/** How much a facet at `p` (seen from the stone's centre) faces the light, -1…1. */
const facing = (p: P) => {
    const l = Math.hypot(p[0], p[1]) || 1;
    return (p[0] * LIGHT[0] + p[1] * LIGHT[1]) / l;
};

function brilliant(at: (t: number) => P): Facet[] {
    const out: Facet[] = [];
    const girdle = Array.from({ length: 16 }, (_, k) => at(k / 16));
    const heart: P = [0, 0];
    const table = Array.from({ length: 8 }, (_, j) => lerp(heart, girdle[j * 2], 0.54));
    const star = Array.from({ length: 8 }, (_, j) => lerp(heart, girdle[j * 2 + 1], 0.77));
    const add = (pts: P[], base: number, swing: number) => out.push({ pts, shade: clamp(base + swing * facing(centroid(pts))) });
    for (let j = 0; j < 8; j++) {
        const next = (j + 1) % 8;
        const prev = (j + 7) % 8;
        add([star[j], girdle[j * 2], girdle[j * 2 + 1]], 0.4, 0.4);
        add([star[j], girdle[j * 2 + 1], girdle[(j * 2 + 2) % 16]], 0.24, 0.3);
        add([table[j], star[prev], girdle[j * 2], star[j]], 0.46, 0.34);
        add([table[j], table[next], star[j]], 0.62, 0.36);
        // under the table: the pavilion's reflections, lit from the far side
        add([heart, table[j], table[next]], j % 2 ? 0.52 : 0.3, -0.26);
    }
    return out;
}

/** Emerald and Asscher cuts: rows of straight steps around a long table. */
function step(w: number, h: number, cut: number): Facet[] {
    const ring = (k: number): P[] => {
        const x = w * k;
        const y = h - w * (1 - k); // rows are as wide on every side
        const c = cut * (0.45 + 0.55 * k);
        return [[-x + c, -y], [x - c, -y], [x, -y + c], [x, y - c], [x - c, y], [-x + c, y], [-x, y - c], [-x, -y + c]];
    };
    const rows = [1, 0.8, 0.6, 0.42];
    const out: Facet[] = [];
    for (let r = 0; r < rows.length - 1; r++) {
        const a = ring(rows[r]);
        const b = ring(rows[r + 1]);
        for (let i = 0; i < 8; i++) {
            const n = (i + 1) % 8;
            const pts = [a[i], a[n], b[n], b[i]];
            const f = facing(centroid(pts));
            out.push({ pts, shade: clamp((r === 1 ? 0.5 : 0.38) + (r === 1 ? -0.3 : 0.42) * f + (i % 2 ? 0.08 : 0)) });
        }
    }
    const t = ring(rows[rows.length - 1]);
    const [tl, tr, r1, r2, br, bl, l2, l1] = t;
    // the table, split by the light that crosses it
    out.push({ pts: [tl, tr, r1, l2, l1], shade: 0.74 }, { pts: [r1, r2, br, bl, l2], shade: 0.36 });
    return out;
}

const facets = (shape: Shape): Facet[] => {
    if (shape === "Emerald") return step(9.6, 12.8, 4.4);
    if (shape === "Asscher") return step(11.8, 11.8, 5);
    return brilliant(OUTLINE[shape] ?? OUTLINE.Round!);
};

/** The outline itself, for the thin rim of light around the stone. */
function rim(shape: Shape): string {
    const pts = shape === "Emerald" || shape === "Asscher" ? null : Array.from({ length: 64 }, (_, i) => (OUTLINE[shape] ?? OUTLINE.Round!)(i / 64));
    if (!pts) return "";
    return `M${pts.map((p) => `${p[0].toFixed(2)} ${p[1].toFixed(2)}`).join("L")}Z`;
}

const LEVELS = 9;
const cache = new Map<string, { fill: string; d: string }[]>();

/** A stone's paths, one per shade (worked out once for each kind and cut). */
function draw(type: Stone["type"], shape: Shape) {
    const key = `${type}/${shape}`;
    const hit = cache.get(key);
    if (hit) return hit;
    const byShade = new Map<number, string>();
    for (const f of facets(shape)) {
        const level = Math.round(f.shade * LEVELS);
        const d = `M${f.pts.map((p) => `${p[0].toFixed(2)} ${p[1].toFixed(2)}`).join("L")}Z`;
        byShade.set(level, (byShade.get(level) ?? "") + d);
    }
    // the girdle of a curved cut bulges past its facets' straight edges: the body colour sits underneath
    const outline = rim(shape);
    const paths = [...(outline ? [{ fill: tint(type, 0.3), d: outline }] : []), ...[...byShade].sort((a, b) => a[0] - b[0]).map(([level, d]) => ({ fill: tint(type, level / LEVELS), d }))];
    cache.set(key, paths);
    return paths;
}

export const GemArt = memo(function GemArt({ type, shape, size = 22 }: Stone & { size?: number }) {
    return (
        <svg width={size} height={size} viewBox="-16 -16 32 32" aria-hidden="true">
            {draw(type, shape).map(({ fill, d }, i) => (
                <path key={i} d={d} fill={fill} stroke={fill} strokeWidth="0.25" strokeLinejoin="round" />
            ))}
        </svg>
    );
});
