"use client";

import { useTranslations } from "next-intl";
import type { FeatureDocContent } from "./types";

/*
 * The feature pages whose copy has its own shape (Diamond / Gem Inventory, the four KYC feature pages) map it onto
 * the shared doc content here, so they render with the same design as every other feature page. Their message files
 * are unchanged; each page's route still provides its namespace through <PageMessages>.
 */

/** A translator for one of these namespaces (they differ in shape, so keys are read loosely). */
type Loose = { (key: string): string; raw: (key: string) => unknown };
const useLoose = (ns: string) => (useTranslations as unknown as (ns: string) => Loose)(ns);

/** Diamond / Gem Inventory: hero.title / hero.lead, sections { title, body[], note? }, toc.items, example, faq.items. */
function useInventoryDoc(ns: string, key: string, sectionIds: readonly string[], tocIds: readonly string[]): FeatureDocContent {
    const t = useLoose(ns);
    const sections = t.raw("sections") as { title: string; body: string[]; note?: string }[];
    const labels = t.raw("toc.items") as string[];
    return {
        key,
        title: t("hero.title"),
        intro: t("hero.lead"),
        sections: sectionIds.map((id, i) => ({ id, title: sections[i].title, paragraphs: sections[i].body, callout: sections[i].note })),
        example: { title: t("example.title"), text: t.raw("example.body") as string[] },
        faq: t.raw("faq.items") as [string, string][],
        tocItems: tocIds.map((id, i) => [id, labels[i]]),
    };
}

/** The KYC feature pages: title / intro, sections { toc, title, body, note?, example? }, faq, ctaTitle. */
function useKycDoc(ns: string, key: string, sectionIds: readonly string[]): FeatureDocContent {
    const t = useLoose(ns);
    const sections = t.raw("sections") as { toc: string; title: string; body: string; note?: string; example?: { label: string; text: string } }[];
    return {
        key,
        title: t("title"),
        intro: t("intro"),
        sections: sectionIds.map((id, i) => ({ id, toc: sections[i].toc, title: sections[i].title, paragraphs: [sections[i].body], callout: sections[i].note, example: sections[i].example })),
        faq: t.raw("faq") as [string, string][],
        cta: { title: t("ctaTitle") },
    };
}

const DIAMOND = ["records", "personalise", "import", "rapnet", "locations", "parcels", "rough", "purchasing"] as const;
const GEM = ["records", "personalise", "types", "certificates", "pricing", "locations", "layouts", "rough", "purchasing"] as const;

export const useDiamondInventoryDoc = () => useInventoryDoc("diamondInventory", "pgdia", DIAMOND, [...DIAMOND, "faqs"]);
/** Gem Inventory's contents list names the "types" section twice (gemstone types and colour / treatment types). */
export const useGemInventoryDoc = () =>
    useInventoryDoc("gemInventory", "pggem", GEM, ["records", "personalise", "types", "certificates", "pricing", "locations", "types", "layouts", "rough", "purchasing", "faqs"]);
export const useKycFormsDoc = () => useKycDoc("kycForms", "kycforms", ["start", "fields", "settings", "pages", "versions"]);
export const useKycOnboardingDoc = () => useKycDoc("kycOnboarding", "kyconb", ["find", "details", "classify", "assign", "review"]);
export const useKycReviewDoc = () => useKycDoc("kycReview", "kycrev", ["status", "review", "missing", "emails", "decision"]);
export const useKycDocumentsDoc = () => useKycDoc("kycDocuments", "kycdocs", ["request", "submission", "expiry", "followup", "review"]);
