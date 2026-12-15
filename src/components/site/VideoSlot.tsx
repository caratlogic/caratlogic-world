"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useLocale, useTranslations } from "next-intl";
import { LOCALE_VIDEO_LANG, VIDEOS, videoSrc, type VideoKey } from "./videos";
import "./video-slot.css";

/** Fired when a video is unmuted, so every other video on the page mutes itself (one soundtrack at a time). */
const UNMUTE_EVENT = "cl-video-unmute";
/** Ask a video (by key) to play with sound as soon as it is on screen, e.g. after a chapter card is clicked. */
export const PLAY_SOUND_EVENT = "cl-video-play-sound";
export const playWithSound = (video: VideoKey) => window.dispatchEvent(new CustomEvent(PLAY_SOUND_EVENT, { detail: video }));

function SoundIcon({ muted }: { muted: boolean }) {
    return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M11 5 6 9H3v6h3l5 4V5z" />
            {muted ? <path d="m22 9-6 6M16 9l6 6" /> : <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />}
        </svg>
    );
}

/**
 * A 16:9 walkthrough video streamed from Cloudflare R2 (see `videos.ts`) in the page's language.
 *
 * Plays like a brand video: muted, looping, no player controls, just a sound on/off button in the
 * bottom-right corner. Browsers block autoplay with sound, so it always starts muted. Clicking anywhere on the
 * video turns the sound on (a second click leaves it on); only the button turns it off again. It only loads
 * and plays while it is on screen, so a page with several videos (the walkthrough) streams one or two
 * at a time instead of all of them. A video with no delivered file shows just its poster.
 */
export function VideoSlot({ video, style }: { video: VideoKey; style?: CSSProperties }) {
    const t = useTranslations("common.videos");
    const tv = useTranslations("common.video");
    const locale = useLocale();
    const v = VIDEOS[video];
    const src = videoSrc(video, LOCALE_VIDEO_LANG[locale]);
    const name = t(video);
    const ref = useRef<HTMLVideoElement>(null);
    const [muted, setMuted] = useState(true);
    // set by playWithSound(): unmute as soon as this video plays (the click that asked still counts as a gesture)
    const wantSound = useRef(false);

    const unmute = (el: HTMLVideoElement) => {
        el.muted = false;
        setMuted(false);
        window.dispatchEvent(new CustomEvent(UNMUTE_EVENT, { detail: el }));
        void el.play().catch(() => {
            // the browser refused sound without a gesture: keep playing muted
            el.muted = true;
            setMuted(true);
            void el.play().catch(() => {});
        });
    };

    // play while on screen, pause when scrolled away
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const io = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    el.preload = "auto";
                    if (wantSound.current) {
                        wantSound.current = false;
                        unmute(el);
                    } else {
                        void el.play().catch(() => {});
                    }
                } else {
                    el.pause();
                }
            },
            { threshold: 0.25 },
        );
        io.observe(el);
        return () => io.disconnect();
    }, [src]);

    // mute when another video starts playing with sound
    useEffect(() => {
        const onOther = (e: Event) => {
            const el = ref.current;
            if (!el || (e as CustomEvent<HTMLVideoElement>).detail === el) return;
            el.muted = true;
            setMuted(true);
        };
        window.addEventListener(UNMUTE_EVENT, onOther);
        return () => window.removeEventListener(UNMUTE_EVENT, onOther);
    }, []);

    // a chapter card asked for this video with sound: unmute now if it is already playing, else when it starts
    useEffect(() => {
        const onAsk = (e: Event) => {
            if ((e as CustomEvent<VideoKey>).detail !== video) return;
            const el = ref.current;
            if (!el) return;
            const r = el.getBoundingClientRect();
            if (r.bottom > 0 && r.top < window.innerHeight) unmute(el);
            else wantSound.current = true;
        };
        window.addEventListener(PLAY_SOUND_EVENT, onAsk);
        return () => window.removeEventListener(PLAY_SOUND_EVENT, onAsk);
    }, [video]);

    // clicking the picture turns the sound on; it never turns it off (that is the button's job)
    const onPictureClick = () => {
        const el = ref.current;
        if (el && el.muted) unmute(el);
    };

    const toggle = () => {
        const el = ref.current;
        if (!el) return;
        el.muted = !el.muted;
        setMuted(el.muted);
        if (!el.muted) window.dispatchEvent(new CustomEvent(UNMUTE_EVENT, { detail: el }));
        if (el.paused) void el.play().catch(() => {});
    };

    const box: CSSProperties = { position: "relative", width: "100%", aspectRatio: "16 / 9", overflow: "hidden", background: "#0c0f0e", ...style };
    const media: CSSProperties = { display: "block", width: "100%", height: "100%", objectFit: "cover" };

    if (!src) {
        return (
            <div style={box}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={v.poster} alt={name} loading="lazy" decoding="async" style={media} />
            </div>
        );
    }

    return (
        <div className={muted ? "cl-video cl-video-muted" : "cl-video"} style={box} onClick={onPictureClick}>
            <video
                // a new element per language so the browser loads the right file after switching
                key={src}
                ref={ref}
                src={src}
                poster={v.poster}
                muted
                loop
                playsInline
                preload="none"
                aria-label={name}
                lang={locale}
                style={media}
            />
            <button
                type="button"
                className="cl-video-sound"
                onClick={(e) => {
                    e.stopPropagation();
                    toggle();
                }} aria-pressed={!muted} aria-label={muted ? tv("unmute") : tv("mute")}>
                <SoundIcon muted={muted} />
            </button>
        </div>
    );
}
