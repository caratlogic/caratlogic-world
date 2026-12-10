import type { Metadata } from "next";
import { Responsive } from "@/components/landing/Responsive";
import { WalkthroughDesktop } from "@/components/pages/product-walkthrough/WalkthroughDesktop";
import { WalkthroughMobile } from "@/components/pages/product-walkthrough/WalkthroughMobile";

export const metadata: Metadata = {
    title: "Product Walkthrough | Carat Logic",
    description:
        "A short tour of everything Carat Logic does for diamond, gemstone and jewellery businesses, one feature at a time. Read a little about each feature, then watch it in action.",
};

export default function Page() {
    return <Responsive desktop={<WalkthroughDesktop />} mobile={<WalkthroughMobile />} />;
}
