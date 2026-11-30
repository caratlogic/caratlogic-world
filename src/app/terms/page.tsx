import type { Metadata } from "next";
import { LegalPage } from "@/components/pages/legal/LegalPage";
import { TERMS } from "@/components/pages/legal/terms";

export const metadata: Metadata = {
    title: "Terms and Conditions | Carat Logic",
    description: "The terms that apply to every Carat Logic subscription: plans and billing, support, data protection, integrations, liability and cancellation.",
};

export default function Page() {
    return (
        <LegalPage
            title="Terms and Conditions of Carat Logic"
            updated="November 30, 2026"
            lead="These terms apply to every subscription to Carat Logic, the inventory management and KYC software for diamond and gemstone businesses. By creating an account or using the software, you agree to these terms. If you do not agree, please do not use the service."
            sections={TERMS}
            contactTopic="these terms"
        />
    );
}
