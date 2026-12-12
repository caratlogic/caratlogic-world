import { INVENTORY_FEATURE_LINKS, KYC_FEATURE_LINKS, ROUTES, type LinkItem } from "./Header";
import type { Messages } from "@/i18n/messages-en";

export type FooterColumn = {
    /** Key of the column title in common.footer.cols. */
    title: keyof Messages["common"]["footer"]["cols"];
    links: LinkItem[];
    /** Shows the "© 2026 Carat Logic" line under this column (desktop design). */
    copy?: boolean;
};

/** Footer link columns from the design; labels come from common.links. */
export const FOOTER_COLUMNS: FooterColumn[] = [
    {
        title: "products",
        links: [
            { k: "inventory", href: ROUTES.inventory },
            { k: "kyc", href: ROUTES.kyc },
            { k: "pricing", href: ROUTES.pricing },
        ],
    },
    { title: "inventoryFeatures", links: INVENTORY_FEATURE_LINKS },
    { title: "kycFeatures", copy: true, links: KYC_FEATURE_LINKS },
    {
        title: "resources",
        links: [
            { k: "blogs", href: ROUTES.blogs },
            { k: "guides", href: ROUTES.guides },
            { k: "walkthrough", href: ROUTES.walkthrough },
        ],
    },
    {
        title: "company",
        links: [
            { k: "contact", href: ROUTES.contact },
            { k: "demo", href: ROUTES.demo },
            { k: "terms", href: ROUTES.terms },
            { k: "privacy", href: ROUTES.privacy },
            { k: "sitemap", href: ROUTES.sitemap },
        ],
    },
];
