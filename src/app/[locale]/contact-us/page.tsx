import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactPage } from "@/components/pages/contact/ContactPage";
import { pageMetadata } from "@/i18n/metadata";
import { PageMessages } from "@/i18n/PageMessages";
import { pageLocale, type LocaleParams } from "@/i18n/server";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
    const { locale } = await params;
    return pageMetadata(locale, "contact", "/contact-us");
}

export default async function Page({ params }: LocaleParams) {
    await pageLocale(params);
    return (
        <PageMessages ns="contact">
            <Suspense fallback={null}>
                <ContactPage />
            </Suspense>
        </PageMessages>
    );
}
