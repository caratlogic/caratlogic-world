import { useId } from "react";

/** The site's pointer, cut like a stone: two lit facets meeting on a bright ridge. Its tip is at 5,4 of 32. */
export function PointerArt({ size = 66 }: { size?: number }) {
    const id = useId();
    const a = `${id}a`;
    const b = `${id}b`;
    return (
        <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
            <defs>
                <linearGradient id={a} x1="0.2" y1="0" x2="0.6" y2="1">
                    <stop offset="0" stopColor="#8be0b1" />
                    <stop offset="1" stopColor="#38985f" />
                </linearGradient>
                <linearGradient id={b} x1="0" y1="0" x2="1" y2="0.8">
                    <stop offset="0" stopColor="#3a8f61" />
                    <stop offset="1" stopColor="#1a4930" />
                </linearGradient>
            </defs>
            <path d="M5 4 9.6 27.2 14.6 18.2 25.4 15.6Z" fill="#fff" stroke="#fff" strokeWidth="3.4" strokeLinejoin="round" />
            <path d="M5 4 9.6 27.2 14.6 18.2Z" fill={`url(#${a})`} stroke={`url(#${a})`} strokeWidth="0.7" strokeLinejoin="round" />
            <path d="M5 4 14.6 18.2 25.4 15.6Z" fill={`url(#${b})`} stroke={`url(#${b})`} strokeWidth="0.7" strokeLinejoin="round" />
            <path d="M5.2 4.4 14.5 18" stroke="#d9f6e5" strokeWidth="0.75" strokeLinecap="round" />
            <path d="M5.3 4.8 7.7 16.9 10.2 11.7Z" fill="#fff" fillOpacity="0.34" />
        </svg>
    );
}
