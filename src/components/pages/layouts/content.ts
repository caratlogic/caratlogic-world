import type { FeatureDocContent } from "../feature-doc/types";

/** Copy from LayoutsPage.dc.html (verbatim). Videos are poster-only until their R2 links land in src/components/site/videos.ts. */
export const layoutsContent: FeatureDocContent = {
    key: "layouts",
    title: "Layout Management for Jewellery, Diamond and Gem Collections",
    intro: "Arrange stones from your inventory into a necklace, a bracelet, a pair of earrings or a client’s selection. Carat Logic shows each layout with its image, stones and total value, and lets you share it with anyone in one click.",
    video: "layouts",
    sections: [
        {
            id: "collections",
            toc: "Your collections at a glance",
            title: "See every collection at a glance",
            paragraphs: [
                "Every layout appears as a card with its image, name and key details, such as the number of stones, total carat weight and value. Switch to a list view in one click when you want to scan many layouts quickly.",
            ],
        },
        {
            id: "build",
            toc: "Build a layout",
            title: "Build a layout from your inventory",
            paragraphs: [
                "Name the layout, describe it and add an image of the piece. Then add diamonds and gemstones straight from your inventory, without re-entering any stone details.",
                "The layout summary adds up the stones, carat weight and value as you build, so you know what the piece is worth before you show it to anyone.",
            ],
        },
        {
            id: "reuse",
            toc: "One stone, many layouts",
            title: "One stone, many layouts",
            paragraphs: [
                "Layouts never lock your inventory. The same stone can sit in a necklace layout, a bracelet layout and a pair of earrings at the same time, so you can show a client several ideas built from the stones you already have.",
            ],
            callout: "For example, one emerald from stock can appear in a necklace layout, a bracelet layout and an earrings layout, and it stays in stock the whole time.",
        },
        {
            id: "details",
            toc: "The piece and every stone inside",
            title: "See the piece and every stone inside",
            paragraphs: [
                "Open a layout to see the piece itself, with its specifications and total value. Below it, every stone in the layout is listed with its own details, so the team can answer a client’s questions on the spot.",
            ],
        },
        {
            id: "qr",
            toc: "Printable QR codes",
            title: "Print a QR code for each layout",
            paragraphs: [
                "Scroll down any layout to find its printable QR code. Scanning the code opens the layout.",
            ],
        },
        {
            id: "share",
            toc: "Share in one click",
            title: "Share a layout in one click",
            paragraphs: [
                "Share a layout by link, on WhatsApp or through other apps on your device, straight from the layout screen.",
            ],
        },
        {
            id: "public",
            toc: "A public view for clients",
            title: "A public view for anyone you share with",
            paragraphs: [
                "The people you share a layout with see a clean public view with the image of the piece and every stone inside it. They do not need a Carat Logic account to view it.",
            ],
        },
    ],
    example: { toc: "Example workflow", title: "From inventory to client presentation", text: "A client asks to see emerald jewellery ideas. The team builds a necklace layout and a bracelet layout from emeralds already in stock, using some of the same stones in both. Each layout shows its total carat weight and value. The team shares both layouts with the client on WhatsApp, and the client opens the public view to see each piece and every stone inside it." },
    faq: [
        [
            "What is a layout in Carat Logic?",
            "A layout is a group of stones from your inventory arranged as a piece or a selection, such as a necklace, a bracelet, a pair of earrings or a set chosen for a client.",
        ],
        [
            "Does adding a stone to a layout lock it in inventory?",
            "No. Layouts never lock your inventory, so the same stone can be used in several layouts at once.",
        ],
        [
            "What does a layout show?",
            "Each layout shows its image, specifications and total value, and lists every stone inside it with its details.",
        ],
        [
            "How can I share a layout with a client?",
            "Share it by link, on WhatsApp or through other apps on your device. The client sees a public view with the image and every stone in the layout.",
        ],
        [
            "Can I print a layout?",
            "Each layout has a printable QR code that opens the layout when scanned.",
        ],
    ],
};
