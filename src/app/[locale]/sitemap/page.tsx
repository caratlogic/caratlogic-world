import type { Metadata } from "next";
import { Responsive } from "@/components/landing/Responsive";
import { SitemapView } from "@/components/pages/sitemap/SitemapView";
import { pageMetadata } from "@/i18n/metadata";
import { PageMessages } from "@/i18n/PageMessages";
import { pageLocale, type LocaleParams } from "@/i18n/server";

/** Human-readable sitemap (/sitemap). The XML sitemap for search engines is src/app/sitemap.ts (/sitemap.xml). */
export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
    const { locale } = await params;
    return pageMetadata(locale, "sitemap", "/sitemap");
}

export default async function Page({ params }: LocaleParams) {
    await pageLocale(params);
    return (
        <PageMessages ns="sitemap">
            <Responsive desktop={<SitemapView />} mobile={<SitemapView compact />} />
        </PageMessages>
    );
}
