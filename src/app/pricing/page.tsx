import type { Metadata } from "next";
import { Responsive } from "@/components/landing/Responsive";
import { PricingPageDesktop } from "@/components/pages/pricing/PricingPageDesktop";
import { PricingPageMobile } from "@/components/pages/pricing/PricingPageMobile";

export const metadata: Metadata = {
    title: "Pricing | Carat Logic",
    description:
        "Compare Carat Logic packages for diamond and gemstone businesses: Standard (€200), Premium (€250) and Enterprise (€300) per month, with optional KYC (€50), inventory modules, API keys and extra users.",
};

export default function Page() {
    return <Responsive desktop={<PricingPageDesktop />} mobile={<PricingPageMobile />} />;
}
