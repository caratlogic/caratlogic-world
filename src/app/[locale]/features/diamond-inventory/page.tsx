import type { Metadata } from "next";
import { Responsive } from "@/components/landing/Responsive";
import { DiamondInventoryDesktop } from "@/components/pages/diamond-inventory/DiamondInventoryDesktop";
import { DiamondInventoryMobile } from "@/components/pages/diamond-inventory/DiamondInventoryMobile";
import { pageMetadata } from "@/i18n/metadata";
import { PageMessages } from "@/i18n/PageMessages";
import { pageLocale, type LocaleParams } from "@/i18n/server";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
    const { locale } = await params;
    return pageMetadata(locale, "diamondInventory", "/features/diamond-inventory");
}

export default async function Page({ params }: LocaleParams) {
    await pageLocale(params);
    return (
        <PageMessages ns="diamondInventory">
            <Responsive desktop={<DiamondInventoryDesktop />} mobile={<DiamondInventoryMobile />} />
        </PageMessages>
    );
}
