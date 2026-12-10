import type { FeatureDocContent } from "../feature-doc/types";

/** Copy from CustomisationsPage.dc.html (verbatim). Videos are poster-only until their R2 links land in src/components/site/videos.ts. */
export const customisationsContent: FeatureDocContent = {
    key: "customisations",
    title: "Customise Carat Logic Around the Way Your Business Works",
    intro: "Set your own gem and diamond master data, barcode labels, document numbering, document and email templates, export columns and audit logging. Set it up once, and Carat Logic follows your rules every day.",
    video: "customisations",
    sections: [
        {
            id: "gems",
            toc: "Gem settings",
            title: "Set your gem master data",
            paragraphs: [
                "Gem Settings hold the master data your team picks from every day: stock ID prefixes, gem types, colours, clarity grades, shapes, certificate labs, treatments and origins. Add the values your business uses, so every gemstone record follows the same standard.",
            ],
        },
        {
            id: "diamonds",
            toc: "Diamond settings",
            title: "Define every diamond grading detail",
            paragraphs: [
                "Diamond Settings do the same for diamonds: stock ID prefixes for natural and lab-grown stones, shapes, colour and clarity scales, cut, polish and fluorescence.",
            ],
        },
        {
            id: "labels",
            toc: "Barcode labels",
            title: "Design your barcode labels",
            paragraphs: [
                "Choose which fields appear on your barcode labels, in what order and at what size, with options such as units and abbreviations. A live preview shows the label as you change it, and you can print in one click.",
            ],
        },
        {
            id: "numbering",
            toc: "Document numbering",
            title: "Number documents in your own format",
            paragraphs: [
                "Set the numbering format for invoices, credit notes, debit notes, quotations and memos. Use placeholders for the year, month and running number, and see a preview of the next number instantly.",
            ],
            callout: "For example, build invoice numbers from a prefix, the year, the month and a running number, so anyone can see when an invoice was issued at a glance.",
        },
        {
            id: "templates",
            toc: "Document templates",
            title: "Keep a document template per region or client",
            paragraphs: [
                "Template Configurations shape how your documents look. Keep a separate template for each region or client, choose what appears on it, and preview the result before you use it.",
                "For example, a Dutch invoice template can carry your bank details and a QR code, while other templates keep their own layout. The same applies to the rest of your document templates.",
            ],
        },
        {
            id: "exports",
            toc: "Excel export columns",
            title: "Export exactly what you choose",
            paragraphs: [
                "Excel Export Columns decide exactly which fields leave the system. Export a memo, and the spreadsheet contains only the columns you chose, so internal details such as cost prices can stay inside Carat Logic.",
            ],
        },
        {
            id: "emails",
            toc: "Email templates",
            title: "Write emails in your own voice",
            paragraphs: [
                "Edit the greeting, message, highlights and notes of the emails Carat Logic sends, with a live preview. The email your customer receives looks exactly like the preview.",
            ],
        },
        {
            id: "audit",
            toc: "Audit logging",
            title: "Control your audit trail",
            paragraphs: [
                "Log Management lets you turn logging on or off for each feature, from invoices and payments to inventory, memos and master data, so your audit trail records what your business needs to keep.",
            ],
        },
    ],
    example: { toc: "Example", title: "Set up once, run every day", text: "A dealer with offices in Antwerp and Dubai sets up its gem and diamond master data, a label layout for its printers and a numbering format for each document type. It keeps a separate invoice template for each region, chooses which columns go into exported memo sheets, and writes its own payment reminder email. From then on, every record, label, document and email follows the same rules." },
    faq: [
        [
            "What can I customise in Carat Logic?",
            "You can set gem and diamond master data, barcode label layouts, document numbering formats, document templates, Excel export columns, email templates and which features are recorded in the audit log.",
        ],
        [
            "Can I use my own grading values and stock ID prefixes?",
            "Yes. Gem Settings and Diamond Settings let you add the stock ID prefixes, types, shapes, colour and clarity grades, labs, treatments and origins your business uses, with separate prefixes for natural and lab-grown diamonds.",
        ],
        [
            "Can I set my own invoice and document numbers?",
            "Yes. Set a numbering format for invoices, credit notes, debit notes, quotations and memos, using placeholders for the year, month and running number.",
        ],
        [
            "Can I use different invoice templates for different countries?",
            "Yes. Keep a template per region or client, for example a Dutch invoice with your bank details and a QR code, and preview it before use.",
        ],
        [
            "Can I control what goes into an Excel export?",
            "Yes. Excel Export Columns decide which fields are included, so an exported memo contains only the columns you chose.",
        ],
    ],
};
