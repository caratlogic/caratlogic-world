"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type * as THREE_NS from "three";

/*
 * A real-time 3D brilliant-cut diamond for the hero.
 *
 * three.js is loaded on demand, only once the diamond is first on screen (the desktop hero is also in the
 * mobile page, hidden by CSS, and never starts there). It renders into a small transparent canvas, pauses
 * while off screen or in a background tab, and falls back to a flat SVG diamond without WebGL.
 *
 * The gem look comes from a small shader (GEM_FRAGMENT): every flat facet refracts and reflects a
 * high-contrast lightbox, with red, green and blue bent slightly differently for the spectral "fire".
 */

type Vec = [number, number, number];

/** Triangles of a round brilliant (8-fold symmetry): table, star, kite, upper/lower girdle and pavilion facets. */
function brilliantTriangles(): Vec[][] {
    const N = 8;
    const TABLE_R = 0.56;
    const CROWN_H = 0.34;
    const STAR_R = 0.8;
    const STAR_Y = 0.2;
    const GIRDLE = 0.025;
    const CULET_Y = -0.88;
    const LOWER_T = 0.42; // how far down the pavilion ridge the lower girdle facets reach

    const at = (r: number, a: number, y: number): Vec => [r * Math.cos(a), y, r * Math.sin(a)];
    const T = Array.from({ length: N }, (_, i) => at(TABLE_R, (i * 2 * Math.PI) / N, CROWN_H));
    const S = Array.from({ length: N }, (_, i) => at(STAR_R, ((i + 0.5) * 2 * Math.PI) / N, STAR_Y));
    const GU = Array.from({ length: 2 * N }, (_, k) => at(1, (k * Math.PI) / N, GIRDLE));
    const GL = Array.from({ length: 2 * N }, (_, k) => at(1, (k * Math.PI) / N, -GIRDLE));
    const C: Vec = [0, CULET_Y, 0];
    const lerp = (a: Vec, b: Vec, t: number): Vec => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
    const P = Array.from({ length: N }, (_, i) => lerp(GL[2 * i], C, LOWER_T));

    const tris: Vec[][] = [];
    const g = (k: number) => (k + 2 * N) % (2 * N);
    const n = (i: number) => (i + N) % N;
    // table (fan from its centre)
    const top: Vec = [0, CROWN_H, 0];
    for (let i = 0; i < N; i++) tris.push([top, T[i], T[n(i + 1)]]);
    for (let i = 0; i < N; i++) {
        // star facet
        tris.push([T[i], T[n(i + 1)], S[i]]);
        // kite (bezel) facet, split in two
        tris.push([T[i], S[n(i - 1)], GU[g(2 * i)]]);
        tris.push([T[i], GU[g(2 * i)], S[i]]);
        // upper girdle facets
        tris.push([S[i], GU[g(2 * i)], GU[g(2 * i + 1)]]);
        tris.push([S[i], GU[g(2 * i + 1)], GU[g(2 * i + 2)]]);
    }
    // girdle band
    for (let k = 0; k < 2 * N; k++) {
        tris.push([GU[k], GL[k], GL[g(k + 1)]]);
        tris.push([GU[k], GL[g(k + 1)], GU[g(k + 1)]]);
    }
    for (let i = 0; i < N; i++) {
        // lower girdle facets
        tris.push([GL[g(2 * i)], GL[g(2 * i + 1)], P[i]]);
        tris.push([GL[g(2 * i + 1)], GL[g(2 * i + 2)], P[n(i + 1)]]);
        tris.push([GL[g(2 * i + 1)], P[n(i + 1)], P[i]]);
        // pavilion main
        tris.push([P[i], P[n(i + 1)], C]);
    }
    return tris;
}

/** Flat-shaded geometry with every triangle facing outwards. */
function diamondGeometry(THREE: typeof THREE_NS) {
    const centre: Vec = [0, -0.2, 0];
    const pos: number[] = [];
    for (const [a, b, c] of brilliantTriangles()) {
        const ab = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
        const ac = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
        const nx = ab[1] * ac[2] - ab[2] * ac[1];
        const ny = ab[2] * ac[0] - ab[0] * ac[2];
        const nz = ab[0] * ac[1] - ab[1] * ac[0];
        const m = [(a[0] + b[0] + c[0]) / 3 - centre[0], (a[1] + b[1] + c[1]) / 3 - centre[1], (a[2] + b[2] + c[2]) / 3 - centre[2]];
        const outward = nx * m[0] + ny * m[1] + nz * m[2] > 0;
        pos.push(...a, ...(outward ? b : c), ...(outward ? c : b));
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    geo.computeVertexNormals();
    return geo;
}

/**
 * A jeweller's lightbox as a cube map: a soft grey room ringed with white softboxes and black flags (plus a
 * few coloured bounces), so neighbouring facets catch very different tones, the way a real diamond does.
 */
function lightboxCubeMap(THREE: typeof THREE_NS, renderer: THREE_NS.WebGLRenderer) {
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x7a837e);
    const disposables: { dispose: () => void }[] = [];
    const panel = (color: THREE_NS.ColorRepresentation, intensity: number, w: number, h: number, theta: number, phi: number) => {
        const geo = new THREE.PlaneGeometry(w, h);
        const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(intensity), side: THREE.DoubleSide });
        disposables.push(geo, mat);
        const m = new THREE.Mesh(geo, mat);
        const r = 6;
        m.position.set(r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
        m.lookAt(0, 0, 0);
        scene.add(m);
    };
    // Rings of alternating softboxes and flags at five heights (deterministic layout), small enough that
    // neighbouring facets land on different panels.
    const rows = [0.5, 0.95, Math.PI / 2, 2.2, 2.65];
    rows.forEach((phi, row) => {
        const count = row === 2 ? 20 : 14;
        for (let i = 0; i < count; i++) {
            const theta = (i / count) * Math.PI * 2 + row * 0.37;
            const lit = (i + row) % 2 === 0;
            panel(lit ? 0xffffff : 0x020303, lit ? 1.7 + (i % 3) * 0.4 : 1, 1.3, row === 2 ? 2.4 : 1.4, theta, phi);
        }
    });
    panel(0xffffff, 1.8, 3, 3, 0, 0.001); // overhead
    panel(0x050807, 1, 6, 6, 0, Math.PI - 0.001); // floor
    // coloured bounces that the dispersion spreads into fire
    panel(0x6fd096, 2.2, 0.9, 0.7, 0.5, Math.PI / 2.6);
    panel(0xffbf7a, 2.2, 0.9, 0.7, 2.3, Math.PI / 1.7);
    panel(0x8fa8ff, 2.2, 0.9, 0.7, 4.1, Math.PI / 2.9);
    panel(0xff95c0, 2, 0.8, 0.6, 5.4, Math.PI / 1.6);

    const target = new THREE.WebGLCubeRenderTarget(256, { type: THREE.HalfFloatType });
    const cam = new THREE.CubeCamera(0.1, 50, target);
    cam.update(renderer, scene);
    disposables.forEach((d) => d.dispose());
    return target;
}

const GEM_VERTEX = /* glsl */ `
    varying vec3 vWorldPos;
    varying vec3 vNormal;
    void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
    }
`;

/*
 * Each facet refracts the lightbox separately for red, green and blue (diamond's ior ~2.42 with its
 * dispersion exaggerated a little), bounces once off the far side, and blends with the mirror reflection
 * by Fresnel. Flat normals make every facet a distinct tile.
 */
const GEM_FRAGMENT = /* glsl */ `
    uniform samplerCube envMap;
    uniform float dispersion;
    varying vec3 vWorldPos;
    varying vec3 vNormal;

    vec3 sampleRefraction(vec3 V, vec3 N, float ior) {
        vec3 inside = refract(V, N, 1.0 / ior);
        // one internal bounce off a mirrored pavilion facet, then out
        vec3 bounced = reflect(inside, normalize(vec3(-N.x, -abs(N.y) - 0.6, -N.z)));
        return textureCube(envMap, bounced).rgb;
    }

    void main() {
        vec3 N = normalize(vNormal);
        vec3 V = normalize(vWorldPos - cameraPosition);
        vec3 refr = vec3(
            sampleRefraction(V, N, 2.42 - dispersion).r,
            sampleRefraction(V, N, 2.42).g,
            sampleRefraction(V, N, 2.42 + dispersion).b
        );
        vec3 refl = textureCube(envMap, reflect(V, N)).rgb;
        float fresnel = 0.17 + 0.83 * pow(1.0 - clamp(dot(-V, N), 0.0, 1.0), 5.0);
        vec3 col = mix(refr, refl, fresnel);
        col = pow(col, vec3(1.25)) * 1.1;
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
    }
`;

function FlatDiamond({ size }: { size: number }) {
    return (
        <svg width={size * 0.62} height={size * 0.57} viewBox="0 0 72 66" aria-hidden="true">
            <polygon points="16,2 56,2 70,22 2,22" fill="#7fc391" />
            <polygon points="16,2 26,22 2,22" fill="#a7d7b2" />
            <polygon points="56,2 70,22 46,22" fill="#5fae7a" />
            <polygon points="26,22 36,2 46,22" fill="#bfe0c9" />
            <polygon points="2,22 26,22 36,64" fill="#3f9463" />
            <polygon points="26,22 46,22 36,64" fill="#317a51" />
            <polygon points="46,22 70,22 36,64" fill="#245c3e" />
        </svg>
    );
}

export function HeroDiamond({ size = 200, still = false, style, className }: { size?: number; still?: boolean; style?: CSSProperties; className?: string }) {
    const hostRef = useRef<HTMLDivElement>(null);
    const [failed, setFailed] = useState(false);
    const [ready, setReady] = useState(false);

    useEffect(() => {
        const host = hostRef.current;
        if (!host) return;
        let disposed = false;
        let started = false;
        let stop = () => {};
        let onScreen = false;
        const control = { run: () => {}, pause: () => {} };

        const start = async () => {
            started = true;
            const THREE = await import("three");
            if (disposed) return;

            let renderer: THREE_NS.WebGLRenderer;
            try {
                renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
            } catch {
                setFailed(true);
                return;
            }
            renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
            renderer.setSize(size, size);
            renderer.toneMapping = THREE.ACESFilmicToneMapping;
            renderer.toneMappingExposure = 1.05;
            renderer.domElement.style.display = "block";
            renderer.domElement.setAttribute("aria-hidden", "true");
            host.appendChild(renderer.domElement);

            const scene = new THREE.Scene();
            const env = lightboxCubeMap(THREE, renderer);

            const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
            camera.position.set(0, 0, 4.6);

            const geo = diamondGeometry(THREE);
            const mat = new THREE.ShaderMaterial({
                uniforms: { envMap: { value: env.texture }, dispersion: { value: 0.065 } },
                vertexShader: GEM_VERTEX,
                fragmentShader: GEM_FRAGMENT,
            });
            const gem = new THREE.Group();
            gem.add(new THREE.Mesh(geo, mat));
            gem.position.y = 0.2;
            scene.add(gem);

            // Pointer (normalised to the window) and scroll give the stone a little life.
            let px = 0;
            let py = 0;
            let tiltX = 0;
            let tiltZ = 0;
            let spin = 0;
            let lastY = window.scrollY;
            const onPointer = (e: PointerEvent) => {
                px = e.clientX / window.innerWidth - 0.5;
                py = e.clientY / window.innerHeight - 0.5;
            };
            const onScroll = () => {
                spin = Math.min(spin + Math.abs(window.scrollY - lastY) * 0.004, 3);
                lastY = window.scrollY;
            };
            window.addEventListener("pointermove", onPointer, { passive: true });
            window.addEventListener("scroll", onScroll, { passive: true });

            let raf = 0;
            let angle = 0.6;
            let last = performance.now();
            const frame = (now: number) => {
                const dt = Math.min((now - last) / 1000, 0.05);
                last = now;
                spin *= Math.pow(0.08, dt);
                angle += dt * (0.42 + spin);
                tiltX += ((0.16 + py * 0.3) - tiltX) * Math.min(dt * 3, 1);
                tiltZ += ((-px * 0.25) - tiltZ) * Math.min(dt * 3, 1);
                gem.rotation.set(tiltX + Math.sin(now / 1700) * 0.05, angle, tiltZ);
                renderer.render(scene, camera);
                raf = requestAnimationFrame(frame);
            };
            const run = () => {
                if (raf || still || document.hidden || !onScreen) return;
                last = performance.now();
                raf = requestAnimationFrame(frame);
            };
            const pause = () => {
                cancelAnimationFrame(raf);
                raf = 0;
            };
            const onVisibility = () => (document.hidden ? pause() : run());
            document.addEventListener("visibilitychange", onVisibility);

            gem.rotation.set(0.16, angle, 0);
            renderer.render(scene, camera);
            setReady(true);
            run();

            stop = () => {
                pause();
                document.removeEventListener("visibilitychange", onVisibility);
                window.removeEventListener("pointermove", onPointer);
                window.removeEventListener("scroll", onScroll);
                geo.dispose();
                mat.dispose();
                env.dispose();
                renderer.dispose();
                renderer.forceContextLoss();
                renderer.domElement.remove();
            };
            control.run = run;
            control.pause = pause;
        };

        const io = new IntersectionObserver(([entry]) => {
            onScreen = entry.isIntersecting;
            if (onScreen && !started) void start();
            else if (onScreen) control.run();
            else control.pause();
        });
        io.observe(host);

        return () => {
            disposed = true;
            io.disconnect();
            stop();
        };
    }, [size, still]);

    return (
        <div
            ref={hostRef}
            className={className}
            aria-hidden="true"
            style={{ position: "relative", zIndex: 1, width: size, height: size, display: "flex", alignItems: "center", justifyContent: "center", opacity: ready || failed ? 1 : 0, transition: "opacity 0.8s ease", ...style }}
        >
            {failed && <FlatDiamond size={size} />}
        </div>
    );
}
