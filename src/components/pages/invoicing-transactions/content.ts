import type { FeatureDocContent } from "../feature-doc/types";

/** Copy from FinancialOpsPage.dc.html (verbatim). Videos are poster-only until their R2 links land in src/components/site/videos.ts. */
export const invoicingContent: FeatureDocContent = {
    key: "invoicing",
    title: "Invoicing and Transaction Software for Diamond and Gem Businesses",
    intro: "Create invoices, quotations, proforma invoices, credit notes and debit notes for diamond and gemstone sales. Carat Logic calculates totals as you go, keeps every document linked to its invoice, and shows what has been paid and what is still due.",
    video: "invoicing",
    sections: [
        {
            id: "invoices",
            toc: "Create invoices",
            title: "Create invoices without spreadsheets",
            paragraphs: [
                "Start a new invoice and choose the customer, or add a new customer from the same screen. Set the invoice currency and exchange rate, so sales in different currencies are invoiced at the rate you agreed.",
                "Invoices sit in one transactions list alongside quotations, proforma invoices, credit notes and debit notes, so the team can find any sales document in one place.",
            ],
        },
        {
            id: "items",
            toc: "Add stones your way",
            title: "Add stones to the invoice your way",
            paragraphs: [
                "Add items by uploading a stock list, pulling in stones that are already out on memo, or scanning stone barcodes. Diamonds, gemstones and other products can go on the same invoice.",
            ],
            callout: "For example, when a buyer approves stones they took on memo, pull those memo items straight into the invoice instead of entering each stone again.",
        },
        {
            id: "parcels",
            toc: "Sell part of a parcel",
            title: "Sell part of a parcel",
            paragraphs: [
                "When a buyer takes only part of a parcel, enter the portion being sold and Carat Logic calculates the price for you.",
            ],
        },
        {
            id: "totals",
            toc: "Live totals, tax and discounts",
            title: "Totals calculated live",
            paragraphs: [
                "Add tax and discounts, and the invoice summary updates as you go. The subtotal, discount, tax and total are worked out for you, so there is no manual maths and no calculation errors.",
            ],
        },
        {
            id: "review",
            toc: "Review and confirm",
            title: "Review, then confirm",
            paragraphs: [
                "Before the invoice is created, review everything on one page: the customer, items, totals and the bank account details that will appear on the invoice. Edit any section from the review screen, then confirm.",
            ],
        },
        {
            id: "track",
            toc: "Track every invoice",
            title: "Track every invoice",
            paragraphs: [
                "Open an invoice to see its balance due and status, the customer, the line items and the payments recorded against it.",
            ],
        },
        {
            id: "pdf",
            toc: "Branded PDFs",
            title: "Send a professional, branded PDF",
            paragraphs: [
                "Download the invoice as a PDF with your business name, address, logo and tax details, ready to send to the customer. Customers can also view and download invoices through an online link.",
            ],
        },
        {
            id: "transactions",
            toc: "Quotations, proforma, credit and debit notes",
            title: "Before and after the invoice, in one place",
            paragraphs: [
                "Quotations and proforma invoices come before the sale. Credit notes and debit notes come after it. All of them sit in the same transactions list and stay linked to the invoice they belong to.",
            ],
            video: "transactions",
        },
        {
            id: "quotations",
            title: "Send quotations before the sale",
            paragraphs: [
                "Create a quotation that sets out the stones you are proposing and what they will cost, then send it to the customer by email. When the customer accepts, convert it into a memo or invoice without entering the details again.",
            ],
        },
        {
            id: "proforma",
            title: "Confirm the deal with a proforma invoice",
            paragraphs: [
                "Once the client agrees, send a proforma invoice as a preliminary bill. Add the items, your bank details and a PDF template. When the sale goes ahead, convert the proforma into the final invoice.",
            ],
        },
        {
            id: "credit",
            title: "Credit returned stones with credit notes",
            paragraphs: [
                "If a client returns a stone, create a credit note against the original invoice. Choose the items and the quantity being credited, and the amounts are recalculated for you. Review it, create it, and share it as a PDF.",
            ],
        },
        {
            id: "debit",
            title: "Pay broker commission with debit notes",
            paragraphs: [
                "When a broker brings you a deal, create a debit note for their commission. Select the invoice and the broker linked to it comes with it; set the commission rate and the amount is calculated.",
                "Every commission stays tied to the invoice it was earned on, so the team can trace what was paid to which broker, and why.",
            ],
        },
        {
            id: "payments",
            toc: "Payments and allocation",
            title: "Record payments and allocate them to invoices",
            paragraphs: [
                "Record incoming customer payments and outgoing supplier payments, including bank transfers, cash, cards, cheques and other payment methods. If one customer payment covers several invoices, allocate it across the relevant outstanding balances.",
                "Generate branded payment receipts and keep the allocation connected to the invoices it settles. This gives sales and accounts teams a clearer view of what has been paid and what remains due.",
            ],
        },
        {
            id: "wallets",
            toc: "Customer wallets",
            title: "Manage customer deposits and wallet balances",
            paragraphs: [
                "Customer wallets keep deposits, credits and refunds associated with a customer account. Apply available wallet balances to invoices, and review the debit and credit history when checking how the balance changed.",
            ],
            callout: "For example, a customer deposit can be recorded before an order is finalised, then applied to the invoice when the sale is completed.",
        },
        {
            id: "purchases",
            toc: "Purchase management",
            title: "Connect purchases with incoming inventory",
            paragraphs: [
                "Create purchase orders for diamonds, gemstones or rough parcels. When the goods are received, create their inventory records from the purchase rather than entering the stock details again.",
                "Include landed costs such as customs, freight and insurance in the purchase cost. This gives the business a fuller cost basis for the goods it has acquired.",
            ],
        },
        {
            id: "expenses",
            toc: "Expense management",
            title: "Allocate expenses to stones and parcels",
            paragraphs: [
                "Assign direct expenses to the relevant stone or parcel, including certification, recutting or polishing, and shipping costs. Carat Logic adds these costs to the item’s cost basis, helping the team review its investment and calculate gross profit when the item is sold.",
            ],
        },
    ],
    example: { toc: "Example workflow", title: "From quotation to payment", text: "A buyer asks for a selection of stones, so the sales team sends a quotation. The buyer agrees and receives a proforma invoice with the bank details, which is then converted into the final invoice. The buyer’s payment is recorded against it. Later the buyer returns one stone, so the team issues a credit note against the same invoice, and a debit note records the commission owed to the broker who introduced the deal." },
    faq: [
        [
            "What can I create with Carat Logic invoicing?",
            "You can create invoices, quotations, proforma invoices, credit notes and debit notes for diamond and gemstone sales, and download each one as a branded PDF.",
        ],
        [
            "Can I invoice in different currencies?",
            "Yes. Set the currency and exchange rate when you create an invoice.",
        ],
        [
            "Can I add memo items to an invoice?",
            "Yes. Stones already out on memo can be pulled straight into an invoice, alongside items from an uploaded list or scanned barcodes.",
        ],
        [
            "Can I sell part of a parcel?",
            "Yes. Enter the portion of the parcel being sold and Carat Logic calculates the price.",
        ],
        [
            "How are returns and broker commissions handled?",
            "Returns are credited with a credit note against the original invoice. Broker commission is recorded with a debit note that stays linked to the invoice the commission was earned on.",
        ],
        [
            "Can one payment be allocated across several invoices?",
            "Yes. A customer payment can be split across multiple outstanding invoices and recorded against the balances it settles.",
        ],
    ],
};
