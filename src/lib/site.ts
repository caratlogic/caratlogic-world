import type { Locale } from "@/i18n/routing";

/** Production address, used for absolute canonical / hreflang / Open Graph URLs, the sitemap and robots.txt. */
export const SITE_URL = (process.env.SITE_URL ?? "https://caratlogic.com").replace(/\/+$/, "");

export const SITE_NAME = "Carat Logic";

/** Open Graph locale codes (language_TERRITORY) per site language. */
export const OG_LOCALE: Record<Locale, string> = { en: "en_GB", nl: "nl_BE", fr: "fr_FR", de: "de_DE", it: "it_IT", es: "es_ES" };
