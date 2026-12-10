import type { VideoKey } from "@/components/site/videos";

/** Chapters of ProductWalkthroughPage.dc.html / ProductWalkthroughPageMobile.dc.html (verbatim copy). */
export type Chapter = {
    id: string;
    /** Short name in the chapter list. */
    nav: string;
    kicker: string;
    title: string;
    text: string;
    video: VideoKey;
    videoLabel: string;
    points: string[];
    link: { label: string; href: string };
};

export const CHAPTERS: Chapter[] = [
    {
        id: "inventory",
        nav: "Inventory",
        kicker: "01 · Inventory",
        title: "Gem and Diamond Inventory",
        text: "Keep every diamond, gemstone and parcel in one inventory, with its specifications, certificates, pricing, images and stock location. Search and filter by the details buyers ask for, and see at a glance what is in stock, on memo or sold.",
        video: "inventory",
        videoLabel: "Gem and Diamond Inventory walkthrough video",
        points: [
            "Natural and lab-grown diamonds, coloured gemstones and parcels",
            "Certificates, pricing and images on every stone",
            "Stock locations, barcode labels and physical stock checks",
        ],
        link: { label: "Explore Carat Logic Inventory", href: "/inventory" },
    },
    {
        id: "memo",
        nav: "Memo",
        kicker: "02 · Memo",
        title: "Memo Out, Memo In and Hold",
        text: "Not every stone that leaves your safe is sold. Track stones sent to customers on consignment, stones received from suppliers on approval and stones held for a client, until they come back or become a sale.",
        video: "memo",
        videoLabel: "Memo Out, Memo In and Hold walkthrough video",
        points: [
            "Send stones out on memo, even part of a parcel",
            "Record full or partial returns, or convert a memo to an invoice",
            "Receive supplier goods on approval and hold stones for clients",
        ],
        link: { label: "See memo on the Inventory page", href: "/inventory" },
    },
    {
        id: "layouts",
        nav: "Layouts",
        kicker: "03 · Layouts",
        title: "Layouts for Pieces and Client Selections",
        text: "Arrange stones from your inventory into a necklace, a bracelet or a client’s selection. Each layout shows its image, every stone inside and the total value, and can be shared with anyone in one click.",
        video: "layouts",
        videoLabel: "Layouts for Pieces and Client Selections walkthrough video",
        points: [
            "Build layouts straight from inventory",
            "One stone can sit in many layouts",
            "Share a public view by link or WhatsApp, or print a QR code",
        ],
        link: { label: "Explore Layouts", href: "/features/layouts" },
    },
    {
        id: "split",
        nav: "Split, merge and partners",
        kicker: "04 · Split, merge and partners",
        title: "Split, Merge and Partner Stock",
        text: "Split a stone or parcel into portions with their own stock IDs and prices, or merge stones back into one, with every carat accounted for. For stones you co-own, record each partner’s share and capital contribution.",
        video: "splitMerge",
        videoLabel: "Split, Merge and Partner Stock walkthrough video",
        points: [
            "Split and merge with exact carats",
            "A full history of every split and merge",
            "Partner shares, contributions and analytics",
        ],
        link: { label: "Explore Business Contacts & Partners", href: "/features/business-contacts" },
    },
    {
        id: "invoicing",
        nav: "Invoicing",
        kicker: "05 · Invoicing",
        title: "Invoicing Without Spreadsheets",
        text: "Pick a customer, set the currency, add stones from a list, a memo or a barcode scan, and let Carat Logic calculate tax, discounts and totals. Then track every invoice and send a branded PDF.",
        video: "invoicing",
        videoLabel: "Invoicing Without Spreadsheets walkthrough video",
        points: [
            "Any currency and exchange rate",
            "Sell part of a parcel, priced for you",
            "Balance due and status on every invoice",
        ],
        link: { label: "Explore Invoicing & Transactions", href: "/features/invoicing-transactions" },
    },
    {
        id: "transactions",
        nav: "Transactions",
        kicker: "06 · Transactions",
        title: "Quotations, Proforma, Credit and Debit Notes",
        text: "Quotations and proforma invoices come before the sale. Credit notes and debit notes come after it. Every document stays linked to the invoice it belongs to.",
        video: "transactions",
        videoLabel: "Quotations, Proforma, Credit and Debit Notes walkthrough video",
        points: [
            "Quotations sent to customers by email",
            "Proforma invoices converted into final invoices",
            "Credit notes for returns, debit notes for broker commission",
        ],
        link: { label: "Explore Invoicing & Transactions", href: "/features/invoicing-transactions" },
    },
    {
        id: "customisations",
        nav: "Customisations",
        kicker: "07 · Customisations",
        title: "Settings That Fit Your Business",
        text: "Shape Carat Logic around the way you work: your own gem and diamond master data, label layouts, document numbering, templates per region, export columns, email templates and audit logging.",
        video: "customisations",
        videoLabel: "Settings That Fit Your Business walkthrough video",
        points: [
            "Gem and diamond master data",
            "Barcode labels, numbering and document templates",
            "Export columns, email templates and audit log",
        ],
        link: { label: "Explore Customisations", href: "/features/customisations" },
    },
    {
        id: "kyc",
        nav: "KYC",
        kicker: "08 · KYC",
        title: "Carat Logic KYC",
        text: "Build a KYC form, send it to a customer or supplier, collect their documents and review the submission until the business contact is verified.",
        video: "kyc",
        videoLabel: "Carat Logic KYC walkthrough video",
        points: [
            "Custom KYC forms",
            "Business contact onboarding and document collection",
            "Review and status tracking",
        ],
        link: { label: "Explore Carat Logic KYC", href: "/kyc" },
    },
];
