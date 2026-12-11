import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BLOGS, blogHref } from "@/content/blogs";
import { getBlogMeta, getBlogPost } from "@/lib/blog";
import { BlogArticle } from "@/components/pages/blog-article/BlogArticle";
import { localeAlternates } from "@/i18n/metadata";
import { PageMessages } from "@/i18n/PageMessages";
import { routing } from "@/i18n/routing";
import { pageLocale } from "@/i18n/server";

type Params = { params: Promise<{ locale: string; slug: string }> };

/** Every post is pre-rendered at build time in every language (the post itself stays English); unknown slugs show the 404 page. */
export const dynamicParams = false;

export function generateStaticParams() {
    return routing.locales.flatMap((locale) => BLOGS.map((b) => ({ locale, slug: b.slug })));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
    const { slug } = await params;
    const locale = await pageLocale(params);
    const meta = getBlogMeta(slug);
    if (!meta) return {};
    return {
        title: `${meta.metaTitle} | Carat Logic`,
        description: meta.description,
        alternates: localeAlternates(blogHref(slug), locale),
        openGraph: { type: "article", title: meta.metaTitle, description: meta.description, publishedTime: meta.date },
    };
}

export default async function Page({ params }: Params) {
    const { slug } = await params;
    await pageLocale(params);
    const post = await getBlogPost(slug);
    if (!post) notFound();
    const { blocks, ...meta } = post;
    return (
        <PageMessages ns="blogs">
            <BlogArticle post={meta} blocks={blocks} />
        </PageMessages>
    );
}
