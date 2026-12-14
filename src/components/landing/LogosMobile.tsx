"use client";

import { useTranslations } from "next-intl";
import { LogoMarquee, LogosTitle } from "./LogoMarquee";
import "./logos-mobile.css";

/** "Trusted by" strip on phones (see LogoMarquee for the motion). */
export function LogosMobile() {
    const t = useTranslations("home.logos");
    return (
        <section className="lp-logos-m" style={{ color: "#111114", background: "#ffffff", padding: "28px 0 20px", boxSizing: "border-box" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
                <LogosTitle text={t("title")} size="sm" />
                <LogoMarquee size="sm" />
            </div>
        </section>
    );
}
