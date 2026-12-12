import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { blogHref, findAnyLocale, findPost, postsFor, type BlogEntry } from "@/content/blogs";
import { getBlogPost } from "@/lib/blog";
import { BlogArticle } from "@/components/pages/blog-article/BlogArticle";
import { getPathname } from "@/i18n/navigation";
import { PageMessages } from "@/i18n/PageMessages";
import { routing, type Locale } from "@/i18n/routing";
import { pageLocale } from "@/i18n/server";
import { socialMetadata } from "@/i18n/metadata";

type Params = { params: Promise<{ locale: string; slug: string }> };

/**
 * Posts are not pre-rendered at build time: 546 article pages (90 posts x 6 languages) pushed the build output past
 * AWS Amplify's size limit. Each post renders on its first request and is then cached and served statically.
 * Any slug is resolved on request: a slug of the same post in another language (what the language switcher links
 * to) redirects to this language's slug, or to the English post if the post exists only in English; unknown slugs
 * show the 404 page.
 */
export function generateStaticParams(): { locale: string; slug: string }[] {
    return [];
}

/** Canonical + hreflang links pointing at each translation's own slug. */
function alternates(entry: BlogEntry, locale: Locale): Metadata["alternates"] {
    const href = (l: Locale) => getPathname({ locale: l, href: blogHref(entry.locales[l]!.slug) });
    const langs = routing.locales.filter((l) => entry.locales[l]);
    return {
        canonical: href(locale),
        languages: { ...Object.fromEntries(langs.map((l) => [l, href(l)])), "x-default": href(entry.locales.en ? "en" : langs[0]) },
    };
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
    const { slug } = await params;
    const locale = await pageLocale(params);
    const found = findPost(locale, slug);
    if (!found) return {};
    const { entry, meta } = found;
    const alt = alternates(entry, locale);
    // the writers' meta titles are sized for search results; add the brand only while it still fits (~60 chars)
    const branded = `${meta.metaTitle} | Carat Logic`;
    return {
        title: branded.length <= 60 ? branded : meta.metaTitle,
        description: meta.description,
        alternates: alt,
        ...socialMetadata({
            locale,
            title: meta.metaTitle,
            description: meta.description,
            url: String(alt?.canonical),
            type: "article",
            publishedTime: meta.date,
            locales: routing.locales.filter((l) => entry.locales[l]),
        }),
    };
}

export default async function Page({ params }: Params) {
    const { slug } = await params;
    const locale = await pageLocale(params);
    const post = await getBlogPost(locale, slug);
    if (!post) {
        const other = findAnyLocale(slug);
        if (!other) notFound();
        const target: Locale = other.locales[locale] ? locale : "en";
        const targetSlug = other.locales[target]?.slug;
        if (!targetSlug) notFound();
        permanentRedirect(getPathname({ locale: target, href: blogHref(targetSlug) }));
    }
    const { meta, blocks } = post;
    // related posts: same category first
    const more = postsFor(locale)
        .filter((p) => p.id !== meta.id)
        .sort((a, b) => Number(b.category === meta.category) - Number(a.category === meta.category))
        .slice(0, 3);
    return (
        <PageMessages ns="blogs">
            <BlogArticle post={meta} blocks={blocks} more={more} />
        </PageMessages>
    );
}
