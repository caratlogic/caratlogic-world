import type { ReactNode } from "react";

/* Line icons for the pricing page's "Included in every package" tiles and add-on cards (same order as the copy). */

export function Ico({ children, size = 22 }: { children: ReactNode; size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {children}
        </svg>
    );
}

const grid = (
    <>
        <rect x="3.5" y="3.5" width="7" height="7" rx="1.6" />
        <rect x="13.5" y="3.5" width="7" height="7" rx="1.6" />
        <rect x="3.5" y="13.5" width="7" height="7" rx="1.6" />
        <rect x="13.5" y="13.5" width="7" height="7" rx="1.6" />
    </>
);
const infinity = <path d="M6 9a3 3 0 1 0 0 6c3 0 9-6 12-6a3 3 0 1 1 0 6c-3 0-9-6-12-6z" />;
const gem = (
    <>
        <path d="M6 3.5h12l3.5 5.5L12 20.5 2.5 9z" />
        <path d="M2.5 9h19M9 3.5 7.5 9 12 20.5 16.5 9 15 3.5" />
    </>
);
const key = (
    <>
        <circle cx="7.5" cy="15.5" r="4" />
        <path d="m10.5 12.5 9-9M16 7l2.5 2.5M18.5 4.5 21 7" />
    </>
);
const shield = (
    <>
        <path d="M12 21.5s7.5-3.6 7.5-9.5V5.5L12 2.5l-7.5 3V12c0 5.9 7.5 9.5 7.5 9.5z" />
        <path d="m9 12 2 2 4-4" />
    </>
);
const play = (
    <>
        <circle cx="12" cy="12" r="9.5" />
        <path d="m10 8.5 5.5 3.5-5.5 3.5z" />
    </>
);
const layers = (
    <>
        <path d="m12 2.5 9.5 4.75L12 12 2.5 7.25z" />
        <path d="m2.5 12 9.5 4.75L21.5 12M2.5 16.75 12 21.5l9.5-4.75" />
    </>
);
const userPlus = (
    <>
        <circle cx="9" cy="7.5" r="4" />
        <path d="M2.5 21v-1.5a6.5 6.5 0 0 1 13 0V21M19 8v6M22 11h-6" />
    </>
);

/** All 17 features, unlimited stones, one module, 1 free API key, roles and permissions, demo then trial. */
export const INCLUDED_ICONS: ReactNode[] = [grid, infinity, gem, key, shield, play];
/** Extra inventory module, extra API key, extra user, KYC application. */
export const ADDON_ICONS: ReactNode[] = [layers, key, userPlus, shield];
