import type { Metadata } from "next";
import { Responsive } from "@/components/landing/Responsive";
import { BlogsDesktop } from "@/components/pages/blogs/BlogsDesktop";
import { BlogsMobile } from "@/components/pages/blogs/BlogsMobile";
import { toCards } from "@/components/pages/blogs/posts";
import { postsFor } from "@/content/blogs";
import { pageMetadata } from "@/i18n/metadata";
import { PageMessages } from "@/i18n/PageMessages";
import { pageLocale, type LocaleParams } from "@/i18n/server";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
    const { locale } = await params;
    return pageMetadata(locale, "blogs", "/blogs");
}

export default async function Page({ params }: LocaleParams) {
    const locale = await pageLocale(params);
    const posts = toCards(postsFor(locale));
    return (
        <PageMessages ns="blogs">
            <Responsive desktop={<BlogsDesktop posts={posts} />} mobile={<BlogsMobile posts={posts} />} />
        </PageMessages>
    );
}
