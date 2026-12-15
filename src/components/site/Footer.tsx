"use client";

import { AccentText } from "@/components/landing/accent";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { motion } from "motion/react";
import { Stagger, itemVariants } from "@/components/landing/motion";
import { FOOTER_COLUMNS } from "./footerLinks";
import { useLinkText } from "./Header";
import { ROUTES } from "./routes";
import { FooterWordmark } from "./FooterWordmark";
import { FooterGem } from "./FooterGem";
import { FooterDots } from "./FooterDots";
import "./footer.css";

const LOGO = "/design/a0624d387c799bef34880b03ced88e69.webp";

function Arrow({ up = false }: { up?: boolean }) {
    return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {up ? <path d="M12 19V5M6 11l6-6 6 6" /> : <path d="M5 12h14M13 6l6 6-6 6" />}
        </svg>
    );
}

/*
 * Desktop footer, top to bottom: a contact band (big line, email and phone cards, the two calls to action),
 * the brand beside five link columns, a thin bar with the copyright and "back to top", and the giant
 * CaratLogic wordmark spanning the full width at the very bottom.
 */
export function Footer() {
    const t = useTranslations("common");
    const lt = useLinkText();
    return (
        <footer className="site-footer" style={{ position: "relative", overflow: "hidden", background: "#000000", color: "#ffffff", paddingTop: 76, boxSizing: "border-box" }}>
            <div aria-hidden="true" className="ft-glow" />
            {/* background layers: the dotted field behind the contact band, and the diamond; they take no space */}
            <FooterDots />
            <FooterGem />
            <div className="ft-inner">
                {/* contact band */}
                <Stagger className="ft-top" stagger={0.08}>
                    <motion.div variants={itemVariants} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                        <h2 className="ft-big">
                            <AccentText text={t("footer.questions")} accent={t("footer.questionsAccent")} light />
                        </h2>
                        <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: "rgba(255,255,255,0.62)" }}>{t("footer.replyTime")}</p>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 14 }}>
                            <Link href={ROUTES.demo} className="ft-btn ft-btn-light">
                                {t("cta.bookDemoTitle")}
                                <span className="ft-btn-ic">
                                    <Arrow />
                                </span>
                            </Link>
                            <Link href={ROUTES.contact} className="ft-btn ft-btn-ghost">
                                {t("cta.getStartedTitle")}
                                <Arrow />
                            </Link>
                        </div>
                    </motion.div>
                    <motion.div variants={itemVariants} className="ft-contacts">
                        <a href="mailto:hello@caratlogic.com" className="ft-contact">
                            <span className="ft-contact-ic">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <rect x="3" y="5" width="18" height="14" rx="2" />
                                    <path d="m3 7 9 6 9-6" />
                                </svg>
                            </span>
                            <span style={{ display: "flex", flexDirection: "column", gap: 3, minWidth: 0 }}>
                                <span className="ft-contact-k">{t("footer.emailUs")}</span>
                                <span className="ft-contact-v">hello@caratlogic.com</span>
                            </span>
                            <span className="ft-contact-go" aria-hidden="true">
                                <Arrow />
                            </span>
                        </a>
                        <a href="tel:+32499712725" className="ft-contact">
                            <span className="ft-contact-ic">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
                                </svg>
                            </span>
                            <span style={{ display: "flex", flexDirection: "column", gap: 3, minWidth: 0 }}>
                                <span className="ft-contact-k">{t("footer.callUs")}</span>
                                <span className="ft-contact-v">+32 499 71 27 25</span>
                            </span>
                            <span className="ft-contact-go" aria-hidden="true">
                                <Arrow />
                            </span>
                        </a>
                    </motion.div>
                </Stagger>

                <div aria-hidden="true" className="ft-rule" />

                {/* brand and links */}
                <Stagger className="cl-foot" stagger={0.06}>
                    <motion.div className="cl-brand" variants={itemVariants} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                        <Link href="/" aria-label={t("brand.home")} className="ft-logo">
                            {/* the logo twice: the mark in its own green, the wordmark turned white for the black footer */}
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={LOGO} alt="CaratLogic" className="ft-logo-mark" />
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={LOGO} alt="" aria-hidden="true" className="ft-logo-word" />
                        </Link>
                        <p style={{ margin: 0, maxWidth: 280, fontSize: 14, lineHeight: 1.65, color: "rgba(255,255,255,0.62)" }}>{t("footer.tagline")}</p>
                    </motion.div>

                    {FOOTER_COLUMNS.map((col) => (
                        <motion.nav key={col.title} aria-label={t(`footer.cols.${col.title}`)} variants={itemVariants} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                            <span className="ft-col-title">{t(`footer.cols.${col.title}`)}</span>
                            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 11 }}>
                                {col.links.map((l) => (
                                    <li key={l.href}>
                                        <Link href={l.href} className="ft-link" style={{ fontSize: 14.5, lineHeight: 1.4, color: "rgba(255,255,255,0.78)" }}>
                                            {lt.label(l)}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </motion.nav>
                    ))}
                </Stagger>

                {/* bottom bar */}
                {/* bottom bar: copyright · "powered by" with the Keval AI logo, centred · back to top */}
                <div className="ft-bar">
                    <span className="ft-legal">{t("footer.copyright")}</span>
                    <span className="ft-powered">
                        {t.rich("footer.poweredBy", {
                            link: () => (
                                <a className="ft-keval" href="https://www.kevalai.com/" target="_blank" rel="noopener noreferrer">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src="/keval-ai-logo-white.png" alt="Keval AI" width={99} height={18} decoding="async" />
                                </a>
                            ),
                        })}
                    </span>
                    <button type="button" className="ft-top-btn" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
                        {t("footer.backToTop")}
                        <span className="ft-top-ic">
                            <Arrow up />
                        </span>
                    </button>
                </div>
            </div>

            {/* the name, edge to edge, sinking into the bottom */}
            <FooterWordmark />
        </footer>
    );
}
