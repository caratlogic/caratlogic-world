import type { Metadata } from "next";
import { Responsive } from "@/components/landing/Responsive";
import { ProductGuidesDesktop } from "@/components/pages/product-guides/ProductGuidesDesktop";
import { ProductGuidesMobile } from "@/components/pages/product-guides/ProductGuidesMobile";
import { pageMetadata } from "@/i18n/metadata";
import { PageMessages } from "@/i18n/PageMessages";
import { pageLocale, type LocaleParams } from "@/i18n/server";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
    const { locale } = await params;
    return pageMetadata(locale, "productGuides", "/product-guides");
}

export default async function Page({ params }: LocaleParams) {
    await pageLocale(params);
    return (
        <PageMessages ns="productGuides">
            <Responsive desktop={<ProductGuidesDesktop />} mobile={<ProductGuidesMobile />} />
        </PageMessages>
    );
}
