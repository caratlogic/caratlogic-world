"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import type * as THREE_NS from "three";

/*
 * The Integrations hub: the CaratLogic mark in glossy green, outlined in dark green, standing on a round mint
 * pedestal that mirrors it faintly. Drawn with three.js (loaded only when the hub comes near the screen)
 * through an orthographic camera, so it sits flat in the road map around it. `pingRef` receives a function
 * that makes the hub answer a data packet arriving (a ring runs out over the pedestal and the mark hops).
 */

/** The mark traced from public/logo.png (1428 × 1351): the "C" and the "L" that together make the diamond. */
const MARK_W = 1428;
const MARK_H = 1351;
/** The mark's base point (between the C and the L at the bottom): it stands on the pedestal's centre. */
const MARK_BASE_X = (866 + 903) / 2;
const MARK_PARTS: [number, number][][] = [
    [[0, 350], [388, 0], [1115, 0], [890, 237], [483, 237], [363, 351], [868, 955], [866, 1350]],
    [[903, 272], [1176, 0], [1171, 692], [1428, 371], [1428, 760], [903, 1350]],
];

/** World units across the camera's view; the canvas is square. */
const VIEW = 4;
/** The pedestal spans PEDESTAL_SPAN of the canvas width, so the roads meet its rim. */
export const PEDESTAL_SPAN = 0.6;
const PEDESTAL_R = (PEDESTAL_SPAN * VIEW) / 2;
const PEDESTAL_H = 0.34;
const MARK_HEIGHT = 1.5;
/** Camera elevation: lower than isometric, so the mark is seen nearly face on. */
const ELEVATION = 0.42;

/** A soft round shadow / glow as a texture. */
function radialTexture(THREE: typeof THREE_NS, stops: [number, string][]) {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const g = c.getContext("2d")!;
    const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    stops.forEach(([at, col]) => grad.addColorStop(at, col));
    g.fillStyle = grad;
    g.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
}

/** The glass streak painted on the mark's faces: a broad soft band and a thin sharp one, on the diagonal. */
function streakTexture(THREE: typeof THREE_NS) {
    const c = document.createElement("canvas");
    c.width = c.height = 512;
    const g = c.getContext("2d")!;
    g.fillStyle = "#000";
    g.fillRect(0, 0, 512, 512);
    g.translate(256, 256);
    g.rotate(-0.95);
    const band = (x: number, w: number, a: number) => {
        const grad = g.createLinearGradient(x - w / 2, 0, x + w / 2, 0);
        grad.addColorStop(0, "rgba(255,255,255,0)");
        grad.addColorStop(0.5, `rgba(255,255,255,${a})`);
        grad.addColorStop(1, "rgba(255,255,255,0)");
        g.fillStyle = grad;
        g.fillRect(x - w / 2, -400, w, 800);
    };
    band(-40, 150, 0.55);
    band(70, 26, 0.85);
    band(-170, 60, 0.25);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
    return tex;
}

/**
 * A small studio for reflections: a deep green-grey room (so the glossy faces stay saturated), a long
 * diagonal light strip behind the camera that the front face catches as a white streak, a soft overhead
 * box for the top edges and a mint bounce from below.
 */
function studioEnvironment(THREE: typeof THREE_NS, renderer: THREE_NS.WebGLRenderer, camDir: THREE_NS.Vector3) {
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x1c2a22);
    const disposables: { dispose: () => void }[] = [];
    const panel = (color: number, intensity: number, w: number, h: number, dir: THREE_NS.Vector3, roll = 0) => {
        const geo = new THREE.PlaneGeometry(w, h);
        const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(intensity), side: THREE.DoubleSide });
        disposables.push(geo, mat);
        const m = new THREE.Mesh(geo, mat);
        m.position.copy(dir.clone().normalize().multiplyScalar(6));
        m.lookAt(0, 0, 0);
        m.rotateZ(roll);
        scene.add(m);
    };
    const side = new THREE.Vector3(-camDir.z, 0, camDir.x).normalize();
    // the streak: a narrow, tall, tilted strip just off the camera's line of sight
    panel(0xffffff, 3, 0.55, 9, camDir.clone().add(side.clone().multiplyScalar(0.28)), 0.5);
    panel(0xffffff, 1.4, 0.3, 9, camDir.clone().add(side.clone().multiplyScalar(-0.45)), 0.5);
    panel(0xffffff, 2.2, 7, 4, new THREE.Vector3(0.2, 1, 0.1)); // overhead
    panel(0x9fe3b8, 1.2, 8, 3, new THREE.Vector3(0, -1, 0.4)); // mint bounce
    panel(0xffffff, 1.1, 3, 5, side.clone().multiplyScalar(-1).add(new THREE.Vector3(0, 0.3, 0))); // rim, back left

    const target = new THREE.WebGLCubeRenderTarget(256, { type: THREE.HalfFloatType });
    const cam = new THREE.CubeCamera(0.1, 50, target);
    cam.update(renderer, scene);
    disposables.forEach((d) => d.dispose());
    return target;
}

export function IntegrationHub3D({ pingRef, still = false }: { pingRef?: RefObject<() => void>; still?: boolean }) {
    const hostRef = useRef<HTMLDivElement>(null);
    const [failed, setFailed] = useState(false);
    const [ready, setReady] = useState(false);

    useEffect(() => {
        const host = hostRef.current;
        if (!host) return;
        let disposed = false;
        let started = false;
        let onScreen = false;
        let stop = () => {};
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
            // supersampled: the canvas is small, so render it at 1.25× the screen's density for crisp edges
            renderer.setPixelRatio(Math.min((window.devicePixelRatio || 1) * 1.25, 2.5));
            renderer.toneMapping = THREE.ACESFilmicToneMapping;
            renderer.toneMappingExposure = 1.05;
            renderer.localClippingEnabled = true;
            renderer.domElement.style.display = "block";
            renderer.domElement.style.width = "100%";
            renderer.domElement.style.height = "100%";
            renderer.domElement.setAttribute("aria-hidden", "true");
            host.appendChild(renderer.domElement);

            const camDir = new THREE.Vector3(Math.cos(ELEVATION) * Math.SQRT1_2, Math.sin(ELEVATION), Math.cos(ELEVATION) * Math.SQRT1_2);
            const camera = new THREE.OrthographicCamera(-VIEW / 2, VIEW / 2, VIEW / 2, -VIEW / 2, 0.1, 100);
            camera.position.copy(camDir.clone().multiplyScalar(14));
            camera.lookAt(0, 0, 0);

            const scene = new THREE.Scene();
            const env = studioEnvironment(THREE, renderer, camDir);
            scene.environment = env.texture;
            scene.add(new THREE.HemisphereLight(0xffffff, 0xcfe3d6, 0.9));
            const key = new THREE.DirectionalLight(0xffffff, 2.1);
            key.position.copy(camDir.clone().multiplyScalar(8).add(new THREE.Vector3(-3, 4, 1)));
            scene.add(key);
            const fill = new THREE.DirectionalLight(0xdff5e7, 0.5);
            fill.position.set(6, 2, -2);
            scene.add(fill);

            const disposables: { dispose: () => void }[] = [];
            const keep = <T extends { dispose: () => void }>(d: T) => {
                disposables.push(d);
                return d;
            };

            // --- the pedestal: mint glass sides, a translucent top that lets the mark's reflection through
            const sideGeo = keep(new THREE.CylinderGeometry(PEDESTAL_R, PEDESTAL_R * 0.97, PEDESTAL_H, 128, 1, true));
            sideGeo.translate(0, -PEDESTAL_H / 2, 0);
            const sideMat = keep(new THREE.MeshPhysicalMaterial({ color: 0xd3eadb, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.1, envMapIntensity: 0.55 }));
            scene.add(new THREE.Mesh(sideGeo, sideMat));
            const bottomGeo = keep(new THREE.CircleGeometry(PEDESTAL_R * 0.97, 96));
            bottomGeo.rotateX(Math.PI / 2);
            bottomGeo.translate(0, -PEDESTAL_H, 0);
            scene.add(new THREE.Mesh(bottomGeo, sideMat));
            const topGeo = keep(new THREE.CircleGeometry(PEDESTAL_R, 128));
            topGeo.rotateX(-Math.PI / 2);
            const topTex = keep(radialTexture(THREE, [[0, "#ffffff"], [0.7, "#f4f9f6"], [1, "#e3efe7"]]));
            const topMat = keep(new THREE.MeshPhysicalMaterial({ map: topTex, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 0.3, transparent: true, opacity: 0.74, depthWrite: false }));
            const top = new THREE.Mesh(topGeo, topMat);
            top.renderOrder = 2;
            scene.add(top);
            // the inset ring and the rim highlight
            const lineMat = keep(new THREE.MeshBasicMaterial({ color: 0x9ccaa9, transparent: true, opacity: 0.9, depthWrite: false }));
            const insetGeo = keep(new THREE.RingGeometry(PEDESTAL_R * 0.8, PEDESTAL_R * 0.8 + 0.018, 128));
            insetGeo.rotateX(-Math.PI / 2);
            const inset = new THREE.Mesh(insetGeo, lineMat);
            inset.position.y = 0.003;
            inset.renderOrder = 3;
            scene.add(inset);
            const rimMat = keep(new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95, depthWrite: false }));
            const rimGeo = keep(new THREE.RingGeometry(PEDESTAL_R - 0.02, PEDESTAL_R, 128));
            rimGeo.rotateX(-Math.PI / 2);
            const rim = new THREE.Mesh(rimGeo, rimMat);
            rim.position.y = 0.002;
            rim.renderOrder = 3;
            scene.add(rim);

            // contact shadow and green glow under the mark
            const shadowTex = keep(radialTexture(THREE, [[0, "rgba(10,60,32,0.5)"], [0.35, "rgba(30,120,70,0.22)"], [1, "rgba(30,120,70,0)"]]));
            const shadowMat = keep(new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }));
            const shadowGeo = keep(new THREE.PlaneGeometry(1.5, 1.5));
            shadowGeo.rotateX(-Math.PI / 2);
            const shadow = new THREE.Mesh(shadowGeo, shadowMat);
            shadow.position.y = 0.004;
            shadow.renderOrder = 4;
            scene.add(shadow);

            // the ping ring
            const ringMat = keep(new THREE.MeshBasicMaterial({ color: 0x2f9a5c, transparent: true, opacity: 0, depthWrite: false }));
            const ringGeo = keep(new THREE.RingGeometry(0.47, 0.5, 96));
            ringGeo.rotateX(-Math.PI / 2);
            const ring = new THREE.Mesh(ringGeo, ringMat);
            ring.position.y = 0.005;
            ring.renderOrder = 5;
            scene.add(ring);

            // --- the mark: extruded, glossy green, outlined in dark green
            const scale = MARK_HEIGHT / MARK_H;
            const shapes = MARK_PARTS.map((pts) => {
                const s = new THREE.Shape();
                pts.forEach(([x, y], i) => {
                    const px = (x - MARK_BASE_X) * scale;
                    const py = (MARK_H - y) * scale;
                    if (i === 0) s.moveTo(px, py);
                    else s.lineTo(px, py);
                });
                s.closePath();
                return s;
            });
            const depth = 0.3;
            const markGeo = keep(new THREE.ExtrudeGeometry(shapes, { depth, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.018, bevelSegments: 2 }));
            markGeo.translate(0, 0.02, -depth / 2);
            // Extrusions carry two material groups: the faces (front and back) and the sides. The faces are a
            // lighter glossy green with the streak glowing through (their UVs are the shape's own x / y, so
            // the texture is fitted to the mark); the sides are a deeper green.
            const streak = keep(streakTexture(THREE));
            streak.repeat.set(1 / (MARK_W * scale), 1 / MARK_HEIGHT);
            const STREAK_X = MARK_BASE_X / MARK_W;
            streak.offset.set(STREAK_X, 0);
            const faceMat = keep(
                new THREE.MeshPhysicalMaterial({
                    color: 0x1b9a4e,
                    roughness: 0.16,
                    clearcoat: 1,
                    clearcoatRoughness: 0.02,
                    envMapIntensity: 1.1,
                    emissive: new THREE.Color(0xffffff),
                    emissiveMap: streak,
                    emissiveIntensity: 0.55,
                }),
            );
            const sideMatMark = keep(new THREE.MeshPhysicalMaterial({ color: 0x0c6a33, roughness: 0.28, clearcoat: 0.8, clearcoatRoughness: 0.1, envMapIntensity: 0.9 }));
            const edgeGeo = keep(new THREE.EdgesGeometry(markGeo, 28));
            const edgeMat = keep(new THREE.LineBasicMaterial({ color: 0x062312 }));
            const markBody = new THREE.Group();
            markBody.add(new THREE.Mesh(markGeo, [faceMat, sideMatMark]));
            markBody.add(new THREE.LineSegments(edgeGeo, edgeMat));
            const mark = new THREE.Group();
            mark.add(markBody);
            scene.add(mark);

            // its reflection in the pedestal top: a mirrored copy in the mark's own materials (so the gloss and
            // the streak show in it too), faint, inside the pedestal and cut off at its base
            const clip = [new THREE.Plane(new THREE.Vector3(0, 1, 0), PEDESTAL_H - 0.02)];
            const mirrorFace = keep(faceMat.clone());
            const mirrorSide = keep(sideMatMark.clone());
            for (const m of [mirrorFace, mirrorSide]) {
                m.transparent = true;
                m.opacity = 0.42;
                m.depthWrite = false;
                m.side = THREE.DoubleSide;
                m.clippingPlanes = clip;
            }
            const mirror = new THREE.Group();
            mirror.add(new THREE.Mesh(markGeo, [mirrorFace, mirrorSide]));
            mirror.scale.y = -1;
            mirror.renderOrder = 1;
            scene.add(mirror);

            const size = () => {
                const w = host.clientWidth;
                if (w > 0) renderer.setSize(w, w, false);
            };
            size();
            const ro = new ResizeObserver(size);
            ro.observe(host);

            // Face the viewer, turned a little to show the right-hand side; follow the pointer gently.
            const FACE = Math.PI / 4 - 0.38;
            let px = 0;
            let yaw = FACE;
            let ping = -10;
            const onPointer = (e: PointerEvent) => {
                px = e.clientX / window.innerWidth - 0.5;
            };
            window.addEventListener("pointermove", onPointer, { passive: true });
            if (pingRef) pingRef.current = () => (ping = performance.now() / 1000);

            const pose = (t: number, dt: number) => {
                yaw += (FACE + px * 0.45 + Math.sin(t * 0.55) * 0.12 - yaw) * Math.min(dt * 2.5, 1);
                const since = t - ping;
                const hop = since >= 0 && since < 0.6 ? Math.sin((since / 0.6) * Math.PI) * 0.08 : 0;
                const lift = 0.04 + Math.sin(t * 1.5) * 0.03 + hop;
                mark.rotation.y = yaw;
                streak.offset.x = STREAK_X + (yaw - FACE) * 0.6; // the streak slides as the mark turns
                mark.position.y = lift;
                mirror.rotation.y = yaw;
                mirror.position.y = -lift;
                shadow.scale.setScalar(1 - lift * 1.5);
                const k = since >= 0 && since < 1 ? since : 1;
                ring.scale.setScalar(0.5 + k * 1.75);
                ringMat.opacity = since >= 0 && since < 1 ? 0.65 * (1 - k) : 0;
            };

            let raf = 0;
            let last = performance.now();
            const frame = (now: number) => {
                const dt = Math.min((now - last) / 1000, 0.05);
                last = now;
                pose(now / 1000, dt);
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

            pose(0, 1);
            // compile the shaders without blocking the page, then draw the first frame
            await renderer.compileAsync(scene, camera);
            if (disposed) return;
            renderer.render(scene, camera);
            setReady(true);
            run();

            stop = () => {
                pause();
                ro.disconnect();
                document.removeEventListener("visibilitychange", onVisibility);
                window.removeEventListener("pointermove", onPointer);
                disposables.forEach((d) => d.dispose());
                env.dispose();
                renderer.dispose();
                renderer.forceContextLoss();
                renderer.domElement.remove();
            };
            control.run = run;
            control.pause = pause;
        };

        const io = new IntersectionObserver(
            ([entry]) => {
                onScreen = entry.isIntersecting;
                if (onScreen && !started) void start();
                else if (onScreen) control.run();
                else control.pause();
            },
            { rootMargin: "200px 0px" },
        );
        io.observe(host);
        // Build the scene ahead of time while the browser is idle, so scrolling down to it never stalls.
        const idle = window.requestIdleCallback
            ? window.requestIdleCallback(() => !started && void start(), { timeout: 4000 })
            : window.setTimeout(() => !started && void start(), 2500);

        return () => {
            disposed = true;
            io.disconnect();
            if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
            else window.clearTimeout(idle);
            stop();
        };
    }, [still, pingRef]);

    return (
        <div ref={hostRef} aria-hidden="true" style={{ position: "relative", width: "100%", aspectRatio: "1", opacity: ready || failed ? 1 : 0, transition: "opacity 0.6s ease" }}>
            {failed && (
                // no WebGL: the flat mark over a plain pedestal
                <>
                    <div style={{ position: "absolute", left: "20%", right: "20%", top: "44%", height: "20%", borderRadius: "50%", background: "linear-gradient(180deg, #ffffff, #e3efe7)", boxShadow: "0 18px 40px rgba(16,24,20,0.14)" }} />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/logo.png" alt="" style={{ position: "absolute", left: "36%", width: "28%", top: "22%" }} />
                </>
            )}
        </div>
    );
}
