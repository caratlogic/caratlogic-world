import type { Metadata } from "next";
import { getMessages } from "next-intl/server";
import { getPathname } from "./navigation";
import { routing, type Locale } from "./routing";
import { OG_LOCALE, SITE_NAME } from "@/lib/site";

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
    const alternates = localeAlternates(path, locale as Locale);
    return {
        title: meta.title,
        description: meta.description,
        alternates,
        ...socialMetadata({ locale: locale as Locale, title: meta.title, description: meta.description, url: String(alternates?.canonical ?? path) }),
    };
}

/**
 * Open Graph + Twitter tags (link previews in LinkedIn, WhatsApp, Slack, X…), in the page's language.
 * `url` may be relative; the root layout's metadataBase makes it absolute.
 */
export function socialMetadata({
    locale,
    title,
    description,
    url,
    type = "website",
    publishedTime,
    locales = routing.locales,
}: {
    locale: Locale;
    title?: string;
    description?: string;
    url: string;
    type?: "website" | "article";
    publishedTime?: string;
    /** Languages the page exists in (for og:locale:alternate). */
    locales?: readonly Locale[];
}): Pick<Metadata, "openGraph" | "twitter"> {
    const openGraph = {
        title,
        description,
        url,
        siteName: SITE_NAME,
        locale: OG_LOCALE[locale],
        alternateLocale: locales.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
    };
    return {
        openGraph: type === "article" ? { ...openGraph, type: "article", publishedTime } : { ...openGraph, type: "website" },
        twitter: { card: "summary", title, description },
    };
}
