import { defineRouting } from "next-intl/routing";

/**
 * Site languages (the set the designer delivered videos for). English is the default and keeps the
 * existing URLs (/inventory); the others are prefixed (/nl/inventory, /fr/inventory …).
 */
export const routing = defineRouting({
    locales: ["en", "nl", "fr", "de", "it", "es"],
    defaultLocale: "en",
    localePrefix: "as-needed",
});

export type Locale = (typeof routing.locales)[number];

/** Native names shown in the language menus. */
export const LOCALE_LABELS: Record<Locale, string> = {
    en: "English",
    nl: "Nederlands",
    fr: "Français",
    de: "Deutsch",
    it: "Italiano",
    es: "Español",
};
