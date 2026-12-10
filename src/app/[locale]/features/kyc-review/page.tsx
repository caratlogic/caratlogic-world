import type { Metadata } from "next";
import { Responsive } from "@/components/landing/Responsive";
import { KycReviewDesktop } from "@/components/pages/kyc-review/KycReviewDesktop";
import { KycReviewMobile } from "@/components/pages/kyc-review/KycReviewMobile";
import { pageMetadata } from "@/i18n/metadata";
import { PageMessages } from "@/i18n/PageMessages";
import { pageLocale, type LocaleParams } from "@/i18n/server";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
    const { locale } = await params;
    return pageMetadata(locale, "kycReview", "/features/kyc-review");
}

export default async function Page({ params }: LocaleParams) {
    await pageLocale(params);
    return (
        <PageMessages ns="kycReview">
            <Responsive desktop={<KycReviewDesktop />} mobile={<KycReviewMobile />} />
        </PageMessages>
    );
}
