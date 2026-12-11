import type { VideoKey } from "@/components/site/videos";

/**
 * Chapters of ProductWalkthroughPage.dc.html / ProductWalkthroughPageMobile.dc.html. The copy (nav name,
 * kicker, title, text, points, link label) is in messages/<locale>/walkthrough.json under `chapters.<id>`.
 */
export type ChapterId = "inventory" | "memo" | "layouts" | "split" | "invoicing" | "transactions" | "customisations" | "kyc";

export type Chapter = {
    id: ChapterId;
    video: VideoKey;
    href: string;
};

export const CHAPTERS: Chapter[] = [
    { id: "inventory", video: "inventory", href: "/inventory" },
    { id: "memo", video: "memo", href: "/features/memo-management" },
    { id: "layouts", video: "layouts", href: "/features/layouts" },
    { id: "split", video: "splitMerge", href: "/features/business-contacts" },
    { id: "invoicing", video: "invoicing", href: "/features/invoicing-transactions" },
    { id: "transactions", video: "transactions", href: "/features/invoicing-transactions" },
    { id: "customisations", video: "customisations", href: "/features/customisations" },
    { id: "kyc", video: "kyc", href: "/kyc" },
];
