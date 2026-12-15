# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary (confirmed): owners and managers of diamond and gemstone businesses: wholesalers, dealers and trading houses, jewellery manufacturers and RapNet sellers. They are comparing software, often to move off spreadsheets, Excel stock lists, static PDF lists and manual memo tracking. They are judging whether CaratLogic understands their trade well enough to run their stock, sales and onboarding on it.

The people who use it daily (sales, memo and back-office staff, KYC reviewers) are a secondary audience. The site speaks to the owner who decides.

## Product Purpose

CaratLogic is cloud-based inventory, sales and KYC software for the diamond and gemstone trade. It is sold as two products:

- **CaratLogic Inventory:** stone records, pricing, availability, memos, quotations, orders, invoices and payments.
- **CaratLogic KYC:** customer and supplier onboarding forms, document collection, review, approval and renewals.

The marketing site exists to earn a product demo. Success means a qualified trade business books a demo (or contacts the team). The "Get started" buttons also lead to the contact page.

## Positioning

Built for the trade, not adapted to it (confirmed). It handles what generic ERP and spreadsheets don't:
- stone attributes and certificates
- parcels and single stones
- memo tracking and due dates
- connections to the trade's own marketplaces (Rapaport Trade / RapNet, VDB, Nivoda, IDEX)
- e-invoicing (Peppol, KSeF, Indian GST)
- customer and supplier KYC

All of it runs in one cloud platform.

## Operating Context

Buyers judge it against their current mix of tools:
- Excel sheets and PDF stock lists
- WhatsApp sharing with buyers
- separate accounting
- marketplace uploads
- paper or emailed KYC documents

Daily work covers:
- searching stock by shape, size, colour, clarity, lab and certificate
- sending stones on memo and chasing returns
- quoting and invoicing
- tracking receivables
- sharing live stock with buyers (WhatsApp, client portal)
- onboarding counterparties with KYC documents

Businesses are international, so the site ships in six languages: English, Dutch, French, German, Italian and Spanish.

## Capabilities and Constraints

- **Inventory modules (one included per package):** Gem, Natural Diamond, Lab Grown Diamond.
- **17 platform features**, each with its own page:
  - Diamond Inventory, Gem Inventory, Memo Management, Invoicing & Transactions, Business Contacts & Partners, Manufacturing, Layouts, Customisations
  - KYC Forms, KYC Onboarding, KYC Documents, KYC Review
- **Pricing:** per month, billed annually.
  - Standard: €150, 1 active user, 2 images and 1 video per stone
  - Premium: €200, up to 3 users, 5 images and 2 videos per stone
  - Enterprise: €250, up to 5 users, 10 images and 5 videos per stone
  - KYC add-on: €79/month
  - Extra inventory module: €50/month
  - Extra user or API key: €25/month each
  - Every package includes 1 API key and unlimited stones and documents.
- **Integrations:** Rapaport Trade / RapNet, VDB, Nivoda, IDEX, Peppol, KSeF, GST E-Invoicing.
- **Site stack (existing):** Next.js App Router with next-intl. All copy lives in `messages/<locale>/*.json` and must stay in sync across the six locales.
- **Terminology:** memo, parcel, carat (ct), certificate/lab (GIA etc.), RapNet, receivables, business contacts, KYC.

## Brand Commitments

- **Name:** always "CaratLogic", one word, in every language.
- **Logo:** existing assets in `public/logo.png` and `public/logo-full.png`.
- **Identity colour:** brand green (#245c3e / #317a51). The owner has repeatedly rejected dark navy UI on buttons, nav and the pricing builder.
- **Signature heading treatment:** a serif accent word (Instrument Serif) in headings. Keep it.
- **Voice:** plain, factual and trade-literate. Short sentences, real trade terms, no hype.
- **Owner's working preferences:**
  - Prefers refinement of what exists (roughly a 30–40% improvement) over heavy redesigns.
  - Prefers calm, light, premium and fast motion.
  - Rejected graph-style status visuals; system status was removed from the home page.

## Evidence on Hand

- **Trustpilot:** 4.0 from 4 real reviews (`src/components/landing/trustpilot.ts`). Quote only these, unchanged.
- **Client logos:** 9 trade businesses (`public/clients/`).
- **Product screenshots and UI captures:** `public/design/`.
- **Walkthrough:** 8 short videos on the product walkthrough page.
- **Long-form copy:** `about.md`.
- **Do not fabricate:**
  - customer counts
  - stones-under-management or revenue figures
  - case studies or benchmarks
  - uptime or security certifications
  - any review beyond the four on Trustpilot

None of these exist today.

## Product Principles

1. Speak the trade's language: stones, memos, certificates and counterparties, not generic "assets" or "records".
2. Prove it with the real product: actual screens, real workflows, real reviews. No invented proof.
3. Every page leads to one action: book a demo.
4. Clarity over spectacle: a trade owner should understand what a page offers in seconds.
5. One product story across Inventory and KYC: stock, sales and onboarding in one place.
