"use client";

import { useTranslations } from "next-intl";
import { LogoMarquee, LogosTitle } from "./LogoMarquee";
import "./logos.css";

/** "Trusted by" strip, tucked under the hero's product frame (see LogoMarquee for the motion). */
export function Logos() {
    const t = useTranslations("home.logos");
    return (
        <section className="lp-logos" style={{ color: "#111114", background: "#ffffff", padding: "8px 0 24px", boxSizing: "border-box" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
                <LogosTitle text={t("title")} size="lg" />
                <LogoMarquee size="lg" />
            </div>
        </section>
    );
}
