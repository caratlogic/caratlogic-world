import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { NAMESPACES } from "./namespaces";
import { routing } from "./routing";

type Tree = { [key: string]: unknown };

/** Fills anything a translation is missing with the English source, so a gap shows English instead of an error. */
function withFallback(source: unknown, translated: unknown): unknown {
    if (translated === undefined || translated === null) return source;
    if (Array.isArray(source)) return Array.isArray(translated) ? translated : source;
    if (typeof source === "object" && source !== null && typeof translated === "object") {
        const out: Tree = { ...(source as Tree) };
        for (const [k, v] of Object.entries(source as Tree)) out[k] = withFallback(v, (translated as Tree)[k]);
        return out;
    }
    return translated;
}

async function load(locale: string) {
    const entries = await Promise.all(
        NAMESPACES.map(async (ns) => [ns, (await import(`../../messages/${locale}/${ns}.json`)).default] as const),
    );
    return Object.fromEntries(entries) as Tree;
}

export default getRequestConfig(async ({ requestLocale }) => {
    const requested = await requestLocale;
    const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;

    const english = await load(routing.defaultLocale);
    const messages = locale === routing.defaultLocale ? english : (withFallback(english, await load(locale)) as Tree);

    return { locale, messages };
});
