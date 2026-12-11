# Translations

The site is built with [next-intl](https://next-intl.dev). English is the source language; the other
languages are `nl`, `fr`, `de`, `it`, `es` (the languages the walkthrough videos were delivered in).

- English keeps the existing URLs (`/inventory`); other languages are prefixed (`/nl/inventory`).
- Copy lives in `messages/<locale>/<namespace>.json`, one namespace per page (or page family).
  The namespace list is `src/i18n/namespaces.ts`.
- `messages/en` is the source of truth. Every other locale must have exactly the same keys;
  anything missing falls back to English at runtime (see `src/i18n/request.ts`), so a gap shows
  English rather than breaking the page.
- Blog posts (`src/content/blogs/*.md`) are English-only for now.

## Conventions for code

**Client components** (`"use client"`):

```tsx
import { useTranslations } from "next-intl";
const t = useTranslations("inventory");      // or a sub-path: useTranslations("inventory.hero")
<h1>{t("hero.title")}</h1>
```

- Text with inline markup (a coloured span, a bold word, a link) uses `t.rich`:
  `"title": "Diamond and Gem Inventory <muted>Software</muted>"` →
  `t.rich("title", { muted: (c) => <span style={{ color: "#6b6b75" }}>{c}</span> })`.
- Lists of items (cards, FAQs, bullets, table rows) go in JSON arrays and are read with
  `t.raw("faq") as [string, string][]` (or typed objects). Keep non-text data (icons, colours,
  hrefs, image paths) in code and zip it with the translated array by index or by an `id` key.
- Shared strings (buttons, nav, footer, 404, video labels) are in `common`
  (`useTranslations("common")`, e.g. `common.cta.bookDemo`). Do not duplicate them per page.
- Brand and product names stay in English: Carat Logic, Carat Logic Inventory/KYC (as a product name),
  RapNet, VDB, Nivoda, IDEX, Peppol, KSeF, GST, WhatsApp, Excel, PDF, QR, RFID, CSV, API.
- Demo data inside product mock-ups (company names like "Shah Diamonds", stock IDs like "DM-1042",
  prices, carats) stays as is; their UI labels ("Approved", "In review", column headers) are translated.

**Links**: import `Link` from `@/i18n/navigation` (never `next/link`) and use it for every internal
link (also replace `<a href="/…">`); animated links use `MotionLink` from `@/i18n/MotionLink` instead
of `motion.a`. `href` stays the English path (`"/contact-us?tab=demo"`); the language prefix is added
automatically. `#anchor`, `mailto:` and `tel:` links stay plain `<a>`.

**Pages** (`src/app/[locale]/…/page.tsx`, server components):

```tsx
import type { Metadata } from "next";
import { pageMetadata } from "@/i18n/metadata";
import { PageMessages } from "@/i18n/PageMessages";
import { pageLocale, type LocaleParams } from "@/i18n/server";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
    const { locale } = await params;
    return pageMetadata(locale, "inventory", "/inventory"); // reads inventory.meta.title / .description
}

export default async function Page({ params }: LocaleParams) {
    await pageLocale(params);
    return (
        <PageMessages ns="inventory">
            <Responsive desktop={<InventoryDesktop />} mobile={<InventoryMobile />} />
        </PageMessages>
    );
}
```

`PageMessages` sends only that page's namespace (plus `common`) to the browser.

## Checking

`node scripts/check-messages.mjs` reports keys that are missing or extra in each locale compared with English.
