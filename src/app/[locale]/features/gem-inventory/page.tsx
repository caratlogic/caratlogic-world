import type { Metadata } from "next";
import { Responsive } from "@/components/landing/Responsive";
import { GemInventoryDesktop } from "@/components/pages/gem-inventory/GemInventoryDesktop";
import { GemInventoryMobile } from "@/components/pages/gem-inventory/GemInventoryMobile";
import { pageMetadata } from "@/i18n/metadata";
import { PageMessages } from "@/i18n/PageMessages";
import { pageLocale, type LocaleParams } from "@/i18n/server";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
    const { locale } = await params;
    return pageMetadata(locale, "gemInventory", "/features/gem-inventory");
}

export default async function Page({ params }: LocaleParams) {
    await pageLocale(params);
    return (
        <PageMessages ns="gemInventory">
            <Responsive desktop={<GemInventoryDesktop />} mobile={<GemInventoryMobile />} />
        </PageMessages>
    );
}
