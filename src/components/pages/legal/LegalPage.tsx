import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import "./legal.css";

/**
 * Shared layout for /terms and /privacy-policy: header, sticky contents list, numbered sections, contact block.
 * The text is in messages/<locale>/legal.json: `legal.<doc>.sections.<id>` holds a title and a body, where each
 * body entry is a paragraph (string) or a bullet list (string[]). Inline markup in that text: <b>, <mail></mail>,
 * <tel>, internal links (<terms>, <privacy>, <pricing>, <guides>, <contact>), <dpa> (the Belgian DPA's website)
 * and the {entity} placeholder (the company behind Carat Logic).
 */

export type LegalDoc = "privacy" | "terms";
type Section = { title: string; body: (string | string[])[] };

const EMAIL = "hello@caratlogic.com";
const Mail = () => <a href={`mailto:${EMAIL}`}>{EMAIL}</a>;

const TAGS = {
    b: (c: ReactNode) => <strong>{c}</strong>,
    mail: () => <Mail />,
    tel: (c: ReactNode) => <a href="tel:+32499712725">{c}</a>,
    contact: (c: ReactNode) => <Link href="/contact-us">{c}</Link>,
    terms: (c: ReactNode) => <Link href="/terms">{c}</Link>,
    privacy: (c: ReactNode) => <Link href="/privacy-policy">{c}</Link>,
    pricing: (c: ReactNode) => <Link href="/pricing">{c}</Link>,
    guides: (c: ReactNode) => <Link href="/product-guides">{c}</Link>,
    dpa: (c: ReactNode) => (
        <a href="https://www.dataprotectionauthority.be" target="_blank" rel="noopener noreferrer">
            {c}
        </a>
    ),
};

export function LegalPage({ doc }: { doc: LegalDoc }) {
    const t = useTranslations("legal");
    // keys inside the sections are built at runtime, so they are not checked against the message types
    const sections = Object.entries(t.raw(`${doc}.sections` as Parameters<typeof t.raw>[0]) as Record<string, Section>);
    const values = { ...TAGS, entity: t("entity") };
    const rich = (key: string) => t.rich(key as Parameters<typeof t.rich>[0], values);

    return (
        <div className="pg-legal">
            <header className="lg-head">
                <span className="lg-kicker">{t("kicker")}</span>
                <h1 className="lg-h1">{t(`${doc}.title`)}</h1>
                <p className="lg-date">{t("updated", { date: t(`${doc}.updated`) })}</p>
                <p className="lg-lead">{t(`${doc}.lead`)}</p>
            </header>

            <div className="lg-layout">
                <nav className="lg-toc" aria-label={t("contents")}>
                    <span className="lg-toc-title">{t("contents")}</span>
                    <ol>
                        {sections.map(([id, s]) => (
                            <li key={id}>
                                <a href={`#${id}`}>{s.title}</a>
                            </li>
                        ))}
                    </ol>
                </nav>

                <article className="lg-body">
                    {sections.map(([id, s], i) => (
                        <section key={id} id={id} aria-labelledby={`${id}-h`}>
                            <h2 id={`${id}-h`}>
                                {i + 1}. {s.title}
                            </h2>
                            {s.body.map((block, j) => {
                                const key = `${doc}.sections.${id}.body.${j}`;
                                return Array.isArray(block) ? (
                                    <ul key={j}>
                                        {block.map((_, k) => (
                                            <li key={k}>{rich(`${key}.${k}`)}</li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p key={j}>{rich(key)}</p>
                                );
                            })}
                        </section>
                    ))}

                    <section className="lg-contact" aria-labelledby="contact-h">
                        <h2 id="contact-h">{t("contactTitle")}</h2>
                        <p>{t.rich("contact", { ...values, topic: t(`${doc}.contactTopic`) })}</p>
                    </section>
                </article>
            </div>
        </div>
    );
}
