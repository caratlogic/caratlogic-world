import type { Metadata } from "next";
import { LegalPage } from "@/components/pages/legal/LegalPage";
import { PRIVACY } from "@/components/pages/legal/privacy";

export const metadata: Metadata = {
    title: "Privacy Policy | Carat Logic",
    description: "How Carat Logic collects, uses and protects personal data when you visit our website, contact us or use the software, and the rights you have over it.",
};

export default function Page() {
    return (
        <LegalPage
            title="Privacy Policy of Carat Logic"
            updated="November 30, 2026"
            lead="This policy explains how Carat Logic collects and uses personal data when you visit our website, contact us or use the Carat Logic software, and what rights you have over that data."
            sections={PRIVACY}
            contactTopic="this policy or your personal data"
        />
    );
}
