/**
 * Message namespaces: one JSON file per namespace in messages/<locale>/<namespace>.json.
 * English (messages/en) is the source; every other locale must have the same keys.
 */
export const NAMESPACES = [
    "common",
    "home",
    "inventory",
    "kyc",
    "diamondInventory",
    "gemInventory",
    "invoicing",
    "businessContacts",
    "manufacturing",
    "layouts",
    "memoManagement",
    "customisations",
    "kycForms",
    "kycOnboarding",
    "kycDocuments",
    "kycReview",
    "integrations",
    "pricing",
    "contact",
    "productGuides",
    "blogs",
    "walkthrough",
    "sitemap",
    "legal",
    "chat",
] as const;

export type Namespace = (typeof NAMESPACES)[number];
