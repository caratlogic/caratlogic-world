import type { Metadata } from "next";
import { Responsive } from "@/components/landing/Responsive";
import { FeatureDocDesktop } from "@/components/pages/feature-doc/FeatureDocDesktop";
import { FeatureDocMobile } from "@/components/pages/feature-doc/FeatureDocMobile";
import { customisationsContent } from "@/components/pages/customisations/content";

export const metadata: Metadata = {
    title: "Customisations | Carat Logic Inventory",
    description: customisationsContent.intro,
};

export default function Page() {
    return <Responsive desktop={<FeatureDocDesktop content={customisationsContent} />} mobile={<FeatureDocMobile content={customisationsContent} />} />;
}
