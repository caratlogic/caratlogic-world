import type { VideoKey } from "@/components/site/videos";

/*
 * Content for the shared "feature doc" page: every feature page (Memo Management, Layouts, Diamond Inventory, the
 * KYC pages…) and every integration page. Most build it straight from messages/<locale>/<page>.json → doc; the
 * pages with their own message shape (Diamond / Gem Inventory, the KYC feature pages) map theirs onto it.
 */

/** Extra body content after a section's paragraphs (used by the integration pages). */
export type DocBlock =
    | { type: "h3"; text: string }
    | { type: "p"; text: string }
    /** Numbered step cards (`.cl-steps`): bold lead-in followed by optional plain text. */
    | { type: "steps"; items: { strong: string; text?: string }[] };

export type DocSection = {
    id: string;
    /** Label in the desktop "On this page" nav. Omit to leave the section out of the nav. */
    toc?: string;
    title: string;
    paragraphs: string[];
    /** Optional h3 / paragraph / step-list blocks rendered after the paragraphs. */
    blocks?: DocBlock[];
    /** Optional highlighted note rendered after the paragraphs. */
    callout?: string;
    /** Optional inline example ("For example:" + text) rendered after the paragraphs. */
    example?: { label: string; text: string };
    /** Optional walkthrough video rendered at the end of the section. */
    video?: VideoKey;
};

export type FeatureDocContent = {
    /** Unique key used for layoutIds / DOM ids. */
    key: string;
    title: string;
    intro: string;
    /** Full-width walkthrough video under the page header. */
    video?: VideoKey;
    sections: DocSection[];
    /** The "Example" card after the sections (one paragraph or several). `toc` adds it to the nav. */
    example?: { toc?: string; title: string; text: string | string[] };
    faq: [string, string][];
    /** Closing call-to-action card after the FAQs. */
    cta?: { title: string };
    /**
     * The "On this page" entries, when they aren't simply one per section ([section id, label]; several labels may
     * point at the same section). Default: each section with a `toc`, the example if it has one, then the FAQs.
     */
    tocItems?: [string, string][];
};
