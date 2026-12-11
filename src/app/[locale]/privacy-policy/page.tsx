import type { Metadata } from "next";
import { LegalPage } from "@/components/pages/legal/LegalPage";
import { pageMetadata } from "@/i18n/metadata";
import { PageMessages } from "@/i18n/PageMessages";
import { pageLocale, type LocaleParams } from "@/i18n/server";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
    const { locale } = await params;
    return pageMetadata(locale, "legal.privacy", "/privacy-policy");
}

export default async function Page({ params }: LocaleParams) {
    await pageLocale(params);
    return (
        <PageMessages ns="legal">
            <LegalPage doc="privacy" />
        </PageMessages>
    );
}
