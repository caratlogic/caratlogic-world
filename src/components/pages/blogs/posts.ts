import type { BlogCategory, BlogMeta } from "@/content/blogs";

/**
 * Blog listing cards (BlogPage.dc.html / BlogPageMobile.dc.html). The page builds them on the server from
 * the posts of its own language (`toCards`) and hands them to the client listing, so the browser never loads
 * the whole six-language library. Card thumbnails reuse product screenshots that match the post's category;
 * the articles themselves are text only.
 * `d` is the ISO publish date and `r` the reading time in minutes; both are formatted in the page's language.
 */
export type BlogPost = { t: string; e: string; d: string; r: number; img: string; href: string };

/** Posts shown before "Show more" (and added per click). */
export const PAGE_SIZE = 12;

const IMGS: Record<BlogCategory, string[]> = {
    inventoryGuides: [
        "/design/4a2c20ea435fac9fccea05c52ec15e1e.png",
        "/design/53464c62fee255616ceb69ae6f876e16.png",
        "/design/03dc911a55a0c9b8553aed50a5086edb.png",
        "/design/425ef567e9a26565c6849ca38cf48c2d.png",
    ],
    kycCompliance: ["/design/760db38331262dcfe97c85a7a421720c.png", "/design/6f01e7b3f9bd3b67d3d2329f9f1e65b4.png", "/design/85e399bf8f74355ec121e67fe98f18d5.png", "/design/260a6220e9f0f4224579a7a82e987fd3.png"],
    industryInsights: ["/design/4a2c20ea435fac9fccea05c52ec15e1e.png", "/design/760db38331262dcfe97c85a7a421720c.png", "/design/53464c62fee255616ceb69ae6f876e16.png"],
};

export function toCards(posts: BlogMeta[]): BlogPost[] {
    const seen: Partial<Record<BlogCategory, number>> = {};
    return posts.map((b) => {
        const n = (seen[b.category] = (seen[b.category] ?? -1) + 1);
        const imgs = IMGS[b.category];
        return { t: b.title, e: b.description, d: b.date, r: b.readMinutes, img: imgs[n % imgs.length], href: `/blogs/${b.slug}` };
    });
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
