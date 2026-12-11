import type { Metadata } from "next";
import { Responsive } from "@/components/landing/Responsive";
import { WalkthroughDesktop } from "@/components/pages/product-walkthrough/WalkthroughDesktop";
import { WalkthroughMobile } from "@/components/pages/product-walkthrough/WalkthroughMobile";
import { pageMetadata } from "@/i18n/metadata";
import { PageMessages } from "@/i18n/PageMessages";
import { pageLocale, type LocaleParams } from "@/i18n/server";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
    const { locale } = await params;
    return pageMetadata(locale, "walkthrough", "/product-walkthrough");
}

export default async function Page({ params }: LocaleParams) {
    await pageLocale(params);
    return (
        <PageMessages ns="walkthrough">
            <Responsive desktop={<WalkthroughDesktop />} mobile={<WalkthroughMobile />} />
        </PageMessages>
    );
}
