import type { Metadata } from "next";
import { getMessages } from "next-intl/server";
import { getPathname } from "./navigation";
import { routing, type Locale } from "./routing";

/** Canonical + hreflang links for a path (as written for English, e.g. "/inventory"). */
export function localeAlternates(path: string, locale: Locale): Metadata["alternates"] {
    const languages = Object.fromEntries(routing.locales.map((l) => [l, getPathname({ locale: l, href: path })]));
    return { canonical: getPathname({ locale, href: path }), languages: { ...languages, "x-default": path } };
}

/** Reads a nested message object by dotted path, e.g. "integrations.vdb". */
export async function getMessageObject<T = unknown>(locale: string, key: string): Promise<T> {
    const all = (await getMessages({ locale: locale as Locale })) as Record<string, unknown>;
    return key.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown>)?.[k], all) as T;
}

/**
 * Page metadata from `<key>.meta.title` / `<key>.meta.description` (key = a namespace such as "layouts",
 * or a nested object such as "integrations.vdb"), with canonical and hreflang links.
 */
export async function pageMetadata(locale: string, key: string, path: string): Promise<Metadata> {
    const meta = (await getMessageObject<{ meta?: { title?: string; description?: string } }>(locale, key))?.meta ?? {};
    return {
        title: meta.title,
        description: meta.description,
        alternates: localeAlternates(path, locale as Locale),
    };
}
