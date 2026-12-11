import type { Metadata } from "next";
import { Responsive } from "@/components/landing/Responsive";
import { KycFormsDesktop } from "@/components/pages/kyc-forms/KycFormsDesktop";
import { KycFormsMobile } from "@/components/pages/kyc-forms/KycFormsMobile";
import { pageMetadata } from "@/i18n/metadata";
import { PageMessages } from "@/i18n/PageMessages";
import { pageLocale, type LocaleParams } from "@/i18n/server";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
    const { locale } = await params;
    return pageMetadata(locale, "kycForms", "/features/kyc-forms");
}

export default async function Page({ params }: LocaleParams) {
    await pageLocale(params);
    return (
        <PageMessages ns="kycForms">
            <Responsive desktop={<KycFormsDesktop />} mobile={<KycFormsMobile />} />
        </PageMessages>
    );
}
