import type { Metadata } from "next";
import { Responsive } from "@/components/landing/Responsive";
import { PricingPageDesktop } from "@/components/pages/pricing/PricingPageDesktop";
import { PricingPageMobile } from "@/components/pages/pricing/PricingPageMobile";
import { pageMetadata } from "@/i18n/metadata";
import { PageMessages } from "@/i18n/PageMessages";
import { pageLocale, type LocaleParams } from "@/i18n/server";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
    const { locale } = await params;
    return pageMetadata(locale, "pricing", "/pricing");
}

export default async function Page({ params }: LocaleParams) {
    await pageLocale(params);
    // "home" carries the Build your plan calculator and package cards, shared with the home page
    return (
        <PageMessages ns={["pricing", "home"]}>
            <Responsive desktop={<PricingPageDesktop />} mobile={<PricingPageMobile />} />
        </PageMessages>
    );
}
