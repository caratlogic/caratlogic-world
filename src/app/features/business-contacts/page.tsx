import type { Metadata } from "next";
import { Responsive } from "@/components/landing/Responsive";
import { FeatureDocDesktop } from "@/components/pages/feature-doc/FeatureDocDesktop";
import { FeatureDocMobile } from "@/components/pages/feature-doc/FeatureDocMobile";
import { businessContactsContent } from "@/components/pages/business-contacts/content";

export const metadata: Metadata = {
    title: "Business Contacts, Partners and Shared Stock | Carat Logic",
    description: businessContactsContent.intro,
};

export default function Page() {
    return <Responsive desktop={<FeatureDocDesktop content={businessContactsContent} />} mobile={<FeatureDocMobile content={businessContactsContent} />} />;
}
