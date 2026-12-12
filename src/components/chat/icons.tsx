import type { ReactNode } from "react";

/** The chat's thin line icons (24-unit grid, drawn in the current text colour). */
const PATHS = {
    up: <path d="M12 19V5m-7 7 7-7 7 7" />,
    back: <path d="M19 12H5m7 7-7-7 7-7" />,
    out: <path d="M7 17 17 7M8 7h9v9" />,
    next: <path d="m9 6 6 6-6 6" />,
    down: <path d="m6 9 6 6 6-6" />,
    close: <path d="M6 6l12 12M18 6 6 18" />,
    plus: <path d="M12 5v14M5 12h14" />,
    check: <path d="m5 12 5 5L20 7" />,
    more: <path d="M12 5h.01M12 12h.01M12 19h.01" strokeWidth="2.6" />,
    search: <path d="M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM20 20l-4.2-4.2" />,
    trash: <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5" />,
    retry: <path d="M20 12a8 8 0 1 1-2.5-5.8M20 3v5h-5" />,
    home: <path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" />,
    chats: <path d="M4 5h16v12H9l-5 4z" />,
    explore: (
        <>
            <circle cx="12" cy="12" r="8.5" />
            <path d="m15.5 8.5-2 5-5 2 2-5z" />
        </>
    ),
    package: (
        <>
            <rect x="4" y="4" width="16" height="16" rx="3" />
            <path d="M8 9h3M14 9h2M8 15h2M14 15h2M12 4v16" />
        </>
    ),
    demo: (
        <>
            <rect x="4" y="6" width="16" height="14" rx="2" />
            <path d="M4 11h16M8 3v5M16 3v5" />
        </>
    ),
    gem: <path d="M6 4h12l4 6-10 11L2 10zM2 10h20M12 21 8 10l4-6 4 6z" />,
    shield: <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5" />,
    integrations: (
        <>
            <circle cx="12" cy="12" r="3" />
            <circle cx="5" cy="5" r="1.8" />
            <circle cx="19" cy="5" r="1.8" />
            <circle cx="5" cy="19" r="1.8" />
            <circle cx="19" cy="19" r="1.8" />
            <path d="m6.3 6.3 3.5 3.5M17.7 6.3l-3.5 3.5M6.3 17.7l3.5-3.5M17.7 17.7l-3.5-3.5" />
        </>
    ),
    mail: (
        <>
            <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
            <path d="m4 7 8 6 8-6" />
        </>
    ),
    pricing: (
        <>
            <rect x="3" y="6" width="18" height="12" rx="2" />
            <circle cx="12" cy="12" r="2.5" />
            <path d="M6.5 12h.01M17.5 12h.01" />
        </>
    ),
    start: <path d="M6 21V4M6 5h12l-3 4 3 4H6" />,
    offline: <path d="M7 18a4.5 4.5 0 0 1-.5-9M9.5 6.5A6 6 0 0 1 18 11a3.5 3.5 0 0 1 1.5 6.3M4 4l16 16M7 18h10" />,
    hourglass: <path d="M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9" />,
    wifiOff: <path d="M4 4l16 16M5 12.5a10 10 0 0 1 4-2.4M14 10a10 10 0 0 1 5 2.5M8.5 16a5 5 0 0 1 6-.5M12 19.5h.01M2 9a15 15 0 0 1 4-2.6M10.5 5A15 15 0 0 1 22 9" />,
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof PATHS;

export function Icon({ name, size = 18, filled = false }: { name: IconName; size?: number; filled?: boolean }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", display: "block" }}>
            {PATHS[name]}
        </svg>
    );
}

/** The Carat Logic mark in a circle: the launcher, the header and beside each answer. */
export function Mark({ size, tint = false }: { size: number; tint?: boolean }) {
    return (
        <span className={`clc-mark${tint ? " clc-tint" : ""}`} style={{ width: size, height: size }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- a 5 KB mark that needs no resizing */}
            <img src="/design/logo-mark-96.png" alt="" width={Math.round(size * 0.56)} height={Math.round(size * 0.53)} />
        </span>
    );
}
