import type { Metadata } from "next";
import { Responsive } from "@/components/landing/Responsive";
import { InventoryDesktop } from "@/components/pages/inventory/InventoryDesktop";
import { InventoryMobile } from "@/components/pages/inventory/InventoryMobile";
import { pageMetadata } from "@/i18n/metadata";
import { PageMessages } from "@/i18n/PageMessages";
import { pageLocale, type LocaleParams } from "@/i18n/server";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
    const { locale } = await params;
    return pageMetadata(locale, "inventory", "/inventory");
}

export default async function Page({ params }: LocaleParams) {
    await pageLocale(params);
    return (
        <PageMessages ns="inventory">
            <Responsive desktop={<InventoryDesktop />} mobile={<InventoryMobile />} />
        </PageMessages>
    );
}
