import type { MetadataRoute } from "next";
import { BLOG_ENTRIES, blogHref } from "@/content/blogs";
import { getPathname } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { ROUTES } from "@/components/site/routes";
import { INTEGRATIONS } from "@/components/site/integrations";
import { SITE_URL } from "@/lib/site";

/**
 * /sitemap.xml: every page in every language, plus every blog post in the languages it exists in.
 * Each URL lists its translations (hreflang alternates) so search engines connect the language versions.
 */
const PAGES = [
    "/",
    ...new Set([
        ...Object.values(ROUTES).filter((href) => href.startsWith("/") && !href.includes("?") && !href.includes("#")),
        ...INTEGRATIONS.map((i) => i.href),
    ]),
].filter((href, i, all) => all.indexOf(href) === i);

const abs = (locale: Locale, href: string) => SITE_URL + getPathname({ locale, href });

export default function sitemap(): MetadataRoute.Sitemap {
    const pages = PAGES.flatMap((href) => {
        const languages = Object.fromEntries(routing.locales.map((l) => [l, abs(l, href)]));
        return routing.locales.map((locale) => ({
            url: abs(locale, href),
            changeFrequency: "monthly" as const,
            priority: href === "/" ? 1 : 0.7,
            alternates: { languages },
        }));
    });
    const posts = BLOG_ENTRIES.flatMap((entry) => {
        const locales = routing.locales.filter((l) => entry.locales[l]);
        const languages = Object.fromEntries(locales.map((l) => [l, abs(l, blogHref(entry.locales[l]!.slug))]));
        return locales.map((locale) => ({
            url: abs(locale, blogHref(entry.locales[locale]!.slug)),
            lastModified: entry.date,
            changeFrequency: "yearly" as const,
            priority: 0.5,
            alternates: { languages },
        }));
    });
    return [...pages, ...posts];
}
