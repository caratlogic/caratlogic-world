import type { BlogCategory, BlogMeta } from "@/content/blogs";

/**
 * Blog listing cards (BlogPage.dc.html / BlogPageMobile.dc.html). The page builds them on the server from
 * the posts of its own language (`toCards`) and hands them to the client listing, so the browser never loads
 * the whole six-language library. Every card shows the same branded cover (public/blog-cover.webp, 16:10);
 * the articles themselves are text only.
 * `d` is the ISO publish date and `r` the reading time in minutes; both are formatted in the page's language.
 */
export type BlogPost = { t: string; e: string; d: string; r: number; img: string; href: string; c: BlogCategory };

/** The categories, in filter order; their labels are common.links.<category>. */
export const BLOG_CATEGORIES: BlogCategory[] = ["inventoryGuides", "kycCompliance", "industryInsights"];

/** Posts shown before "Show more" (and added per click). */
export const PAGE_SIZE = 12;

/** Shared cover for every card: CaratLogic logo + "Blog" on the site's pale green (no text to translate). */
const COVER = "/blog-cover.webp";

export function toCards(posts: BlogMeta[]): BlogPost[] {
    return posts.map((b) => ({ t: b.title, e: b.description, d: b.date, r: b.readMinutes, img: COVER, href: `/blogs/${b.slug}`, c: b.category }));
}

/** Card dates: "Dec 12, 2026" in English, formatted in the page's language. */
export const BLOG_DATE_FORMAT = { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" } as const;

/** ISO yyyy-mm-dd → Date at UTC midnight (format it with BLOG_DATE_FORMAT). */
export function blogDate(iso: string): Date {
    return new Date(`${iso}T00:00:00Z`);
}

/** Case- and accent-insensitive match on title or excerpt. */
export function filterPosts(posts: BlogPost[], query: string): BlogPost[] {
    const fold = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
    const q = fold(query.trim());
    if (!q) return posts;
    return posts.filter((p) => fold(p.t).includes(q) || fold(p.e).includes(q));
}
