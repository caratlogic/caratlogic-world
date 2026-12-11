import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import type { Namespace } from "./namespaces";

/**
 * Sends a page's own message namespaces (plus the shared `common` strings) to its client components,
 * so each page ships only the copy it renders rather than the whole site's translations.
 */
export async function PageMessages({ ns, children }: { ns: Namespace | Namespace[]; children: React.ReactNode }) {
    const all = await getMessages();
    const keys: Namespace[] = ["common", ...(Array.isArray(ns) ? ns : [ns])];
    const messages = Object.fromEntries(keys.map((k) => [k, all[k]]));
    return <NextIntlClientProvider messages={messages}>{children}</NextIntlClientProvider>;
}
