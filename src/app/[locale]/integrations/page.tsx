import type { Metadata } from "next";
import { IntegrationsIndex } from "@/components/pages/integrations-index/IntegrationsIndex";
import { pageMetadata } from "@/i18n/metadata";
import { PageMessages } from "@/i18n/PageMessages";
import { pageLocale, type LocaleParams } from "@/i18n/server";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
    const { locale } = await params;
    return pageMetadata(locale, "integrations.index", "/integrations");
}

export default async function Page({ params }: LocaleParams) {
    await pageLocale(params);
    return (
        <PageMessages ns="integrations">
            <IntegrationsIndex />
        </PageMessages>
    );
}
