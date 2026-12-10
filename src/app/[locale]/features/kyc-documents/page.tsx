import type { Metadata } from "next";
import { Responsive } from "@/components/landing/Responsive";
import { KycDocumentsDesktop } from "@/components/pages/kyc-documents/KycDocumentsDesktop";
import { KycDocumentsMobile } from "@/components/pages/kyc-documents/KycDocumentsMobile";
import { pageMetadata } from "@/i18n/metadata";
import { PageMessages } from "@/i18n/PageMessages";
import { pageLocale, type LocaleParams } from "@/i18n/server";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
    const { locale } = await params;
    return pageMetadata(locale, "kycDocuments", "/features/kyc-documents");
}

export default async function Page({ params }: LocaleParams) {
    await pageLocale(params);
    return (
        <PageMessages ns="kycDocuments">
            <Responsive desktop={<KycDocumentsDesktop />} mobile={<KycDocumentsMobile />} />
        </PageMessages>
    );
}
