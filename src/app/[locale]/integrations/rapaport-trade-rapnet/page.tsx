import type { Metadata } from "next";
import { Responsive } from "@/components/landing/Responsive";
import { FeatureDocDesktop } from "@/components/pages/feature-doc/FeatureDocDesktop";
import { FeatureDocMobile } from "@/components/pages/feature-doc/FeatureDocMobile";
import type { FeatureDocContent } from "@/components/pages/feature-doc/types";
import { getMessageObject, pageMetadata } from "@/i18n/metadata";
import { pageLocale, type LocaleParams } from "@/i18n/server";

/** Copy: messages/<locale>/integrations.json → integrations.rapnet.doc */
const KEY = "integrations.rapnet";
const PATH = "/integrations/rapaport-trade-rapnet";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
    const { locale } = await params;
    return pageMetadata(locale, KEY, PATH);
}

export default async function Page({ params }: LocaleParams) {
    const locale = await pageLocale(params);
    const content = await getMessageObject<FeatureDocContent>(locale, `${KEY}.doc`);
    return <Responsive desktop={<FeatureDocDesktop content={content} />} mobile={<FeatureDocMobile content={content} />} />;
}
