import { INVENTORY_FEATURE_LINKS, ROUTES } from "./Header";

export type FooterColumn = {
    title: string;
    links: { label: string; href: string }[];
    /** Shows the "© 2026 Carat Logic" line under this column (desktop design). */
    copy?: boolean;
};

/** Footer link columns from the design. */
export const FOOTER_COLUMNS: FooterColumn[] = [
    {
        title: "Products",
        links: [
            { label: "Carat Logic Inventory", href: ROUTES.inventory },
            { label: "Carat Logic KYC", href: ROUTES.kyc },
            { label: "Pricing", href: ROUTES.pricing },
        ],
    },
    {
        title: "Inventory Features",
        links: INVENTORY_FEATURE_LINKS.map(({ label, href }) => ({ label, href })),
    },
    {
        title: "KYC Features",
        copy: true,
        links: [
            { label: "Custom KYC Forms", href: ROUTES.kycForms },
            { label: "Business Contact Onboarding", href: ROUTES.kycOnboarding },
            { label: "Document Collection", href: ROUTES.kycDocuments },
            { label: "Review & Status Tracking", href: ROUTES.kycReview },
        ],
    },
    {
        title: "Resources",
        links: [
            { label: "Blogs", href: ROUTES.blogs },
            { label: "Product Guides", href: ROUTES.guides },
            { label: "Product Walkthrough", href: ROUTES.walkthrough },
        ],
    },
    {
        title: "Company",
        links: [
            { label: "Contact Us", href: ROUTES.contact },
            { label: "Book a Demo", href: ROUTES.demo },
            { label: "Terms and Conditions", href: ROUTES.terms },
            { label: "Privacy Policy", href: ROUTES.privacy },
        ],
    },
];
