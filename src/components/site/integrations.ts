import { useTranslations } from "next-intl";
import type { Messages } from "@/i18n/messages-en";

/**
 * Every integration the site has a page for. Partner names are brands (untranslated); each one's category
 * and short description are translated in common.integrations.<slug> — read them with useIntegrationText().
 * Listed in the design's order (hub, Features menu, /integrations).
 */
export type Integration = {
    slug: string;
    href: string;
    name: string;
    /** Short monogram used on the hub nodes and cards. */
    mono: string;
    group: "marketplace" | "e-invoicing";
};

export const INTEGRATIONS: Integration[] = [
    { slug: "rapnet", href: "/integrations/rapaport-trade-rapnet", name: "Rapaport Trade / RapNet", mono: "RN", group: "marketplace" },
    { slug: "vdb", href: "/integrations/vdb", name: "VDB", mono: "VDB", group: "marketplace" },
    { slug: "nivoda", href: "/integrations/nivoda", name: "Nivoda", mono: "NV", group: "marketplace" },
    { slug: "idex", href: "/integrations/idex", name: "IDEX", mono: "IDX", group: "marketplace" },
    { slug: "peppol", href: "/integrations/peppol-e-invoicing", name: "Peppol", mono: "PP", group: "e-invoicing" },
    { slug: "ksef", href: "/integrations/ksef", name: "KSeF", mono: "KSeF", group: "e-invoicing" },
    { slug: "gst-e-invoicing", href: "/integrations/gst-e-invoicing", name: "GST E-Invoicing", mono: "GST", group: "e-invoicing" },
];

export const INTEGRATIONS_INDEX_HREF = "/integrations";
export const REQUEST_INTEGRATION_HREF = "/contact-us?tab=query";

/** Route for a hub node's slug; unknown slugs ("request") go to the enquiry form. */
export function integrationHref(slug: string): string {
    return INTEGRATIONS.find((i) => i.slug === slug)?.href ?? REQUEST_INTEGRATION_HREF;
}

/** Translated category + description of an integration (common.integrations.<slug>). */
export function useIntegrationText() {
    const t = useTranslations("common.integrations");
    return {
        category: (slug: Integration["slug"]) => t(`${slug as IntegrationSlug}.category`),
        desc: (slug: Integration["slug"]) => t(`${slug as IntegrationSlug}.desc`),
    };
}

type IntegrationSlug = keyof Messages["common"]["integrations"];
