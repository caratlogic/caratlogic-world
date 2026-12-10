import type { FeatureDocContent } from "../feature-doc/types";

/** Copy from ContactsPage.dc.html (verbatim). Videos are poster-only until their R2 links land in src/components/site/videos.ts. */
export const businessContactsContent: FeatureDocContent = {
    key: "contacts",
    title: "Manage Business Contacts, Partners and Shared Stock",
    intro: "Keep customer, supplier, broker and partner records together, split and merge stones without losing a carat, and track the stones you co-own with partners, including each partner’s share and capital contribution.",
    video: "splitMerge",
    sections: [
        {
            id: "records",
            toc: "Business records",
            title: "Keep business records together",
            paragraphs: [
                "Carat Logic gives your team a central place for business contacts. Organize records by contact type and keep company details alongside the name and contact information of the person you work with. Add relevant business details, KYC status and commercial information to help your team understand each relationship.",
            ],
        },
        {
            id: "split",
            toc: "Split stones",
            title: "Split any diamond or gemstone",
            paragraphs: [
                "Split a stone or parcel into as many portions as you need, for both diamonds and gemstones. Define each portion with its own stock ID, carat weight, cost and selling price.",
                "Every portion is checked against the original, so nothing goes missing. When you confirm, each portion appears in inventory as its own stock record.",
            ],
            callout: "For example, split a 12 ct parcel into a 5 ct portion for one buyer and a 7 ct portion for another, each with its own price, and the carats still add up to the original.",
        },
        {
            id: "merge",
            toc: "Merge stones",
            title: "Merge stones back into one",
            paragraphs: [
                "Merge works the other way. Select the stones or parcels to combine, set a new stock ID and the price per carat, and review the financial summary before you confirm.",
            ],
        },
        {
            id: "history",
            toc: "Split and merge history",
            title: "Every split and merge, logged",
            paragraphs: [
                "Each split and merge is recorded in the history, showing the source stone, the new pieces and the carats remaining, so the team can always trace where a stone came from.",
            ],
        },
        {
            id: "shared",
            toc: "Partner management",
            title: "Manage stones you share with partners",
            paragraphs: [
                "Partner Management is for stones you co-own. Add the partners to a stone and its total cost comes in automatically. Then set each partner’s share and capital contribution, and the breakdown updates live: what your partners put in, and what stays yours.",
                "Save, and the stone’s partner page shows the full picture: the total cost, every partner’s share and what each partner contributed.",
            ],
        },
        {
            id: "analytics",
            toc: "Partner analytics",
            title: "See the whole picture with partner analytics",
            paragraphs: [
                "The Partner Analytics dashboard shows your total partner inventory, how much capital the company and the partners have put in, and each partner’s exposure. It also shows where the value sits by variety, origin and concentration.",
            ],
        },
        {
            id: "locations",
            toc: "Partner stock locations",
            title: "Know where partner stock is held",
            paragraphs: [
                "Organize stock locations as vaults, partner vaults or exhibitions. Warehouse records can show the company, location, contact person and status, helping your team see where stock is held and who it is associated with. Keep co-owned stock in view alongside the relevant partner relationship.",
            ],
        },
        {
            id: "exhibitions",
            toc: "Exhibitions",
            title: "Prepare for exhibitions",
            paragraphs: [
                "Create exhibition records with a name, status, location, date range, categories and total stock. Customise the columns shown in the exhibition list to make the information your team needs easier to review.",
            ],
        },
    ],
    faq: [
        [
            "What business contacts can I manage in Carat Logic?",
            "You can organize records for customers, suppliers, brokers and partners, with company and contact-person details.",
        ],
        [
            "Can I split a stone or parcel into several pieces?",
            "Yes. Split any diamond or gemstone into as many portions as you need, each with its own stock ID, carat weight, cost and selling price. The portions are checked against the original so no carats go missing.",
        ],
        [
            "Can I merge stones into one record?",
            "Yes. Select the stones to combine, set a new stock ID and the price per carat, and review the financial summary before confirming.",
        ],
        [
            "Is there a history of splits and merges?",
            "Yes. Every split and merge is logged with the source stone, the new pieces and the carats remaining.",
        ],
        [
            "How does Carat Logic handle stones co-owned with partners?",
            "Add partners to a stone and set each partner’s share and capital contribution. The stone’s partner page shows the total cost and every partner’s share, and the Partner Analytics dashboard shows each partner’s exposure across your inventory.",
        ],
    ],
    cta: { title: "See how Carat Logic can support your business operations" },
};
