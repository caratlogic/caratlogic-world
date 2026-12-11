import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { routing, type Locale } from "./routing";

export type LocaleParams = { params: Promise<{ locale: string }> };

/**
 * Call first in every page / layout under app/[locale]: reads the locale from the route params and
 * enables static rendering for it (next-intl `setRequestLocale`).
 */
export async function pageLocale(params: LocaleParams["params"]): Promise<Locale> {
    const { locale } = await params;
    const l: Locale = hasLocale(routing.locales, locale) ? locale : routing.defaultLocale;
    setRequestLocale(l);
    return l;
}
