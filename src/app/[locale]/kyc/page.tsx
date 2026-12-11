import type { Metadata } from "next";
import { Responsive } from "@/components/landing/Responsive";
import { KycDesktop } from "@/components/pages/kyc/KycDesktop";
import { KycMobile } from "@/components/pages/kyc/KycMobile";
import { pageMetadata } from "@/i18n/metadata";
import { PageMessages } from "@/i18n/PageMessages";
import { pageLocale, type LocaleParams } from "@/i18n/server";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
    const { locale } = await params;
    return pageMetadata(locale, "kyc", "/kyc");
}

export default async function Page({ params }: LocaleParams) {
    await pageLocale(params);
    return (
        <PageMessages ns="kyc">
            <Responsive desktop={<KycDesktop />} mobile={<KycMobile />} />
        </PageMessages>
    );
}
