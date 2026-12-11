"use client";

import type { CSSProperties } from "react";
import { useLocale, useTranslations } from "next-intl";
import { LOCALE_VIDEO_LANG, VIDEOS, videoSrc, type VideoKey } from "./videos";

/**
 * A 16:9 walkthrough video streamed from Cloudflare R2 (see `videos.ts`) in the page's language, shown
 * over the design's poster frame. A video with no delivered file shows just its poster in the same box.
 *
 * `ambient` matches the design's hero videos (autoplay, muted, looping, with controls);
 * otherwise the video waits for the visitor to press play.
 */
export function VideoSlot({ video, ambient = false, style }: { video: VideoKey; ambient?: boolean; style?: CSSProperties }) {
    const t = useTranslations("common.videos");
    const locale = useLocale();
    const v = VIDEOS[video];
    const src = videoSrc(video, LOCALE_VIDEO_LANG[locale]);
    const name = t(video);
    const box: CSSProperties = { display: "block", width: "100%", height: "auto", aspectRatio: "16 / 9", objectFit: "cover", background: "#0c0f0e", ...style };

    if (src) {
        return (
            <video
                // a new element per language so the browser reloads the right file after switching
                key={src}
                src={src}
                poster={v.poster}
                controls
                playsInline
                autoPlay={ambient}
                muted={ambient}
                loop={ambient}
                preload={ambient ? "metadata" : "none"}
                aria-label={name}
                lang={locale}
                style={box}
            />
        );
    }
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={v.poster} alt={name} loading="lazy" decoding="async" style={box} />;
}
