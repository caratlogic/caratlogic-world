import type { CSSProperties } from "react";
import { VIDEOS, videoSrc, type VideoKey } from "./videos";

/**
 * A 16:9 walkthrough video streamed from Cloudflare R2 (see `videos.ts`), shown over the design's poster frame.
 * A video with no delivered file shows just its poster in the same box, so the layout never shifts.
 *
 * `ambient` matches the design's hero videos (autoplay, muted, looping, with controls);
 * otherwise the video waits for the visitor to press play.
 */
export function VideoSlot({ video, ambient = false, label, style }: { video: VideoKey; ambient?: boolean; label?: string; style?: CSSProperties }) {
    const v = VIDEOS[video];
    const src = videoSrc(video);
    const name = label ?? v.label;
    const box: CSSProperties = { display: "block", width: "100%", height: "auto", aspectRatio: "16 / 9", objectFit: "cover", background: "#0c0f0e", ...style };

    if (src) {
        return (
            <video
                src={src}
                poster={v.poster}
                controls
                playsInline
                autoPlay={ambient}
                muted={ambient}
                loop={ambient}
                preload={ambient ? "metadata" : "none"}
                aria-label={name}
                style={box}
            />
        );
    }
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={v.poster} alt={name} loading="lazy" decoding="async" style={box} />;
}
