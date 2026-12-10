import type { Metadata } from "next";
import { Responsive } from "@/components/landing/Responsive";
import { FeatureDocDesktop } from "@/components/pages/feature-doc/FeatureDocDesktop";
import { FeatureDocMobile } from "@/components/pages/feature-doc/FeatureDocMobile";
import { invoicingContent } from "@/components/pages/invoicing-transactions/content";

export const metadata: Metadata = {
    title: "Invoicing and Transaction Software | Carat Logic",
    description: invoicingContent.intro,
};

export default function Page() {
    return <Responsive desktop={<FeatureDocDesktop content={invoicingContent} />} mobile={<FeatureDocMobile content={invoicingContent} />} />;
}
