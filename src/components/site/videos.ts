/**
 * Walkthrough videos used across the site, hosted on Cloudflare R2 (list delivered in video-urls.xlsx).
 *
 * Each video lives at `${VIDEO_BASE}/<folder>/<language>.mp4`. A video without a folder (none delivered yet)
 * shows only its poster frame in the same 16:9 box.
 */
export const VIDEO_BASE = "https://pub-6bcb9afd86444d759ed42e479753d25d.r2.dev";

export type VideoLang = "english" | "dutch" | "french" | "german" | "italian" | "spanish";

/** Site locale → the language name used in the R2 file names. */
export const LOCALE_VIDEO_LANG: Record<string, VideoLang> = { en: "english", nl: "dutch", fr: "french", de: "german", it: "italian", es: "spanish" };

const ALL_LANGS: VideoLang[] = ["english", "dutch", "french", "german", "italian", "spanish"];

export type SiteVideo = {
    /** R2 folder of the video, or null while no file has been delivered. */
    folder: string | null;
    /** Languages delivered for this video (English is the fallback). */
    langs: VideoLang[];
    /** Poster frame from the design. */
    poster: string;
    /** File names (without .mp4) that differ from the language name, e.g. a capitalised "Dutch". */
    files?: Partial<Record<VideoLang, string>>;
};

export const VIDEOS = {
    inventory: { folder: "gem-and-diamond-inventory", langs: ALL_LANGS, poster: "/design/df8f32cd4a6126b5216944d4b9bed67b.jpg" },
    // No French file was delivered for this one.
    memo: { folder: "memo-in-out-and-hold", langs: ["english", "dutch", "german", "italian", "spanish"], poster: "/design/15eaa33653210a1873c9d8545a2512a8.jpg" },
    layouts: { folder: "layout", langs: ALL_LANGS, poster: "/design/a30869996687d0ab0819a6ffe3d86093.jpg" },
    splitMerge: { folder: "split-and-merge-and-partnership", langs: ALL_LANGS, poster: "/design/cdf4e1a06bba750206cda9537ec1b915.jpg" },
    invoicing: { folder: "invoicing", langs: ALL_LANGS, poster: "/design/0a67826e12b6b784e9ae5b83c8651cd1.jpg" },
    transactions: { folder: "transaction", langs: ALL_LANGS, poster: "/design/98c03d5629b5429c0b3af89105238247.jpg" },
    customisations: { folder: "settings", langs: ALL_LANGS, poster: "/design/f855b7bc0f96e49d6aeefb69935aa2cd.jpg" },
    // Delivered separately; the Dutch file name is capitalised on R2.
    kyc: { folder: "KYC", langs: ALL_LANGS, files: { dutch: "Dutch" }, poster: "/design/b7acc1da72223aad86c57e683bba1438.jpg" },
} satisfies Record<string, SiteVideo>;

export type VideoKey = keyof typeof VIDEOS;

/** URL of a video in the given language, falling back to English; "" when the video has no file yet. */
export function videoSrc(key: VideoKey, lang: VideoLang = "english"): string {
    const v: SiteVideo = VIDEOS[key];
    if (!v.folder) return "";
    const use = v.langs.includes(lang) ? lang : "english";
    return `${VIDEO_BASE}/${v.folder}/${v.files?.[use] ?? use}.mp4`;
}
