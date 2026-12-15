import type { ReactNode } from "react";

/*
 * One italic serif accent per headline ("Stop *Chasing* Stock Updates…"). The accent is its own message key
 * (e.g. section2.titleAccent), so the headline text stays plain everywhere else it is used. Styles: .cl-accent
 * in globals.css (green gradient on light sections, .cl-accent-light on dark ones).
 */

/** Where the accent sits in `text` as [start, end) character offsets, or null when it isn't found. */
export function accentRange(text: string, accent?: string): [number, number] | null {
    if (!accent) return null;
    const at = text.indexOf(accent);
    return at < 0 ? null : [at, at + accent.length];
}

/**
 * Splits one word (starting at character `start` of the full text) into plain and accented pieces, so an accent
 * can cover part of a word too (French "l’*approbation.*").
 */
export function accentWord(word: string, start: number, range: [number, number] | null, light = false): ReactNode {
    if (!range) return word;
    const end = start + word.length;
    const a = Math.max(start, range[0]);
    const b = Math.min(end, range[1]);
    if (a >= b) return word;
    const cls = light ? "cl-accent cl-accent-light" : "cl-accent";
    return (
        <>
            {word.slice(0, a - start)}
            <em className={cls}>{word.slice(a - start, b - start)}</em>
            {word.slice(b - start)}
        </>
    );
}

/** A plain line with its accent set in the serif: "Have questions? Let’s *talk.*" */
export function AccentText({ text, accent, light = false }: { text: string; accent?: string; light?: boolean }) {
    const range = accentRange(text, accent);
    if (!range) return <>{text}</>;
    return <>{accentWord(text, 0, range, light)}</>;
}
