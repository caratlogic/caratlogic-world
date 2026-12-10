import type { Metadata } from "next";
import { Responsive } from "@/components/landing/Responsive";
import { KycOnboardingDesktop } from "@/components/pages/kyc-onboarding/KycOnboardingDesktop";
import { KycOnboardingMobile } from "@/components/pages/kyc-onboarding/KycOnboardingMobile";
import { pageMetadata } from "@/i18n/metadata";
import { PageMessages } from "@/i18n/PageMessages";
import { pageLocale, type LocaleParams } from "@/i18n/server";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
    const { locale } = await params;
    return pageMetadata(locale, "kycOnboarding", "/features/kyc-onboarding");
}

export default async function Page({ params }: LocaleParams) {
    await pageLocale(params);
    return (
        <PageMessages ns="kycOnboarding">
            <Responsive desktop={<KycOnboardingDesktop />} mobile={<KycOnboardingMobile />} />
        </PageMessages>
    );
}
