"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { EASE } from "@/components/landing/motion";
import { VideoSlot, playWithSound } from "@/components/site/VideoSlot";
import { VIDEOS, type VideoKey } from "@/components/site/videos";
import { CHAPTERS } from "./chapters";

/*
 * Walkthrough pieces shared by desktop and phones:
 * - AmbientVideo: the video with "ambient light" around it: its own colours, sampled a few times a second into a
 *   tiny canvas and blown up behind it with a heavy blur, so the picture glows softly into the page (like a screen in
 *   a dark room). The canvas only shows the colours, it is never read back, so the cross-origin video is fine.
 * - ChapterCards: the eight chapters as cards with their video's thumbnail and a play button; a click goes to the
 *   chapter and starts its video with sound.
 */

export function AmbientVideo({ video, compact = false }: { video: VideoKey; compact?: boolean }) {
    const wrap = useRef<HTMLDivElement>(null);
    const glow = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const box = wrap.current;
        const cv = glow.current;
        const ctx = cv?.getContext("2d");
        if (!box || !cv || !ctx) return;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        // until the video has a frame, glow with its poster
        const poster = new Image();
        poster.onload = () => ctx.drawImage(poster, 0, 0, cv.width, cv.height);
        poster.src = VIDEOS[video].poster;

        let raf = 0;
        let last = 0;
        const draw = (t: number) => {
            raf = requestAnimationFrame(draw);
            if (t - last < 140) return;
            last = t;
            const v = box.querySelector("video");
            if (v && v.readyState >= 2 && !v.paused) ctx.drawImage(v, 0, 0, cv.width, cv.height);
        };
        const io = new IntersectionObserver(([e]) => {
            if (e.isIntersecting && !raf && !reduce) raf = requestAnimationFrame(draw);
            else if (!e.isIntersecting) {
                cancelAnimationFrame(raf);
                raf = 0;
            }
        });
        io.observe(box);
        return () => {
            io.disconnect();
            cancelAnimationFrame(raf);
        };
    }, [video]);

    return (
        <div ref={wrap} className={compact ? "wk-amb wk-amb-m" : "wk-amb"}>
            <canvas ref={glow} width={48} height={27} className="wk-amb-glow" aria-hidden="true" />
            <div className="wk-amb-frame">
                <VideoSlot video={video} />
            </div>
        </div>
    );
}

const gridIn: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
const cardIn: Variants = { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } };

/** The chapters as cards: thumbnail with a play button, number and name. A click plays that chapter with sound. */
export function ChapterCards({ compact = false }: { compact?: boolean }) {
    const t = useTranslations("walkthrough");
    const reduce = useReducedMotion();
    const prefix = compact ? "m-" : "";
    return (
        <motion.nav aria-label={t("chaptersNav")} className={compact ? "wk-cards wk-cards-m" : "wk-cards"} variants={gridIn} initial={reduce ? false : "hidden"} animate="show" data-lenis-prevent={compact ? "" : undefined}>
            {CHAPTERS.map((c, i) => (
                <motion.a key={c.id} href={`#${prefix}${c.id}`} className="wk-card" variants={cardIn} onClick={() => playWithSound(c.video)}>
                    <span className="wk-card-thumb">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={VIDEOS[c.video].poster} alt="" loading="lazy" decoding="async" />
                        <span className="wk-card-play" aria-hidden="true">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M8 5.5v13l10.5-6.5z" />
                            </svg>
                        </span>
                    </span>
                    <span className="wk-card-name">
                        <span className="wk-card-n">{String(i + 1).padStart(2, "0")}</span>
                        {t(`chapters.${c.id}.nav`)}
                    </span>
                </motion.a>
            ))}
        </motion.nav>
    );
}
