import type { ReactNode } from "react";
import Link from "next/link";
import "./legal.css";

export type LegalSection = { id: string; title: string; body: ReactNode };

/** The company behind Carat Logic, as named in the terms and the privacy policy. */
export const ENTITY =
    "KevalAI BV, a private limited company (besloten vennootschap) registered with the Crossroads Bank for Enterprises under number 1044.720.781, with its registered office at Avenue des Anciens Combattants 85, box 43, 1140 Evere, Belgium";

const EMAIL = "hello@caratlogic.com";
export const Mail = () => <a href={`mailto:${EMAIL}`}>{EMAIL}</a>;

/** Shared layout for /terms and /privacy-policy: header, sticky contents list, numbered sections, contact block. */
export function LegalPage({ title, updated, lead, sections, contactTopic }: { title: string; updated: string; lead: string; sections: LegalSection[]; contactTopic: string }) {
    return (
        <div className="pg-legal">
            <header className="lg-head">
                <span className="lg-kicker">Legal</span>
                <h1 className="lg-h1">{title}</h1>
                <p className="lg-date">Last updated on {updated}.</p>
                <p className="lg-lead">{lead}</p>
            </header>

            <div className="lg-layout">
                <nav className="lg-toc" aria-label="Contents">
                    <span className="lg-toc-title">Contents</span>
                    <ol>
                        {sections.map((s) => (
                            <li key={s.id}>
                                <a href={`#${s.id}`}>{s.title}</a>
                            </li>
                        ))}
                    </ol>
                </nav>

                <article className="lg-body">
                    {sections.map((s, i) => (
                        <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`}>
                            <h2 id={`${s.id}-h`}>
                                {i + 1}. {s.title}
                            </h2>
                            {s.body}
                        </section>
                    ))}

                    <section className="lg-contact" aria-labelledby="contact-h">
                        <h2 id="contact-h">Contact us</h2>
                        <p>
                            For any question about {contactTopic}, email us at <Mail />, call us at <a href="tel:+32499712725">+32 499 71 27 25</a>, or reach out through our <Link href="/contact">contact page</Link>.
                        </p>
                    </section>
                </article>
            </div>
        </div>
    );
}
