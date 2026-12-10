import type { Metadata } from "next";
import { Responsive } from "@/components/landing/Responsive";
import { FeatureDocDesktop } from "@/components/pages/feature-doc/FeatureDocDesktop";
import { FeatureDocMobile } from "@/components/pages/feature-doc/FeatureDocMobile";
import { layoutsContent } from "@/components/pages/layouts/content";

export const metadata: Metadata = {
    title: "Layout Management for Jewellery, Diamond and Gem Collections | Carat Logic",
    description: layoutsContent.intro,
};

export default function Page() {
    return <Responsive desktop={<FeatureDocDesktop content={layoutsContent} />} mobile={<FeatureDocMobile content={layoutsContent} />} />;
}
