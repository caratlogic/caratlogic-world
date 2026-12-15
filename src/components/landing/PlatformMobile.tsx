"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { useTranslations } from "next-intl";
import { EASE, Reveal } from "./motion";
import { ScrubHeading } from "./section2-fx";
import { PlatformPill, usePlatformRows } from "./Platform";
import { AccessViz, ChartViz, MemoFlowViz, SearchViz, ShareViz, useOnScreen } from "./PlatformViz";
import "./platform-mobile.css";

/** Cards rise in one at a time, alternately leaning in from the left and the right. */
const cardIn: Variants = {
    hidden: (i: number) => ({ opacity: 0, y: 48, rotateY: i % 2 ? -14 : 14, scale: 0.94, filter: "blur(6px)", transformPerspective: 1000 }),
    show: { opacity: 1, y: 0, rotateY: 0, scale: 1, filter: "blur(0px)", transformPerspective: 1000, transition: { duration: 0.8, ease: EASE } },
};

function Viz({ i, active }: { i: number; active: boolean }) {
    if (i === 0) return <SearchViz active={active} />;
    if (i === 1) return <MemoFlowViz active={active} />;
    if (i === 2) return <ShareViz active={active} />;
    if (i === 3) return <ChartViz active={active} height={176} />;
    return <AccessViz active={active} compact />;
}

function Card({ i, title, desc }: { i: number; title: string; desc: string }) {
    const reduce = useReducedMotion();
    const [ref, on] = useOnScreen<HTMLElement>();
    return (
        <motion.article
            ref={ref}
            className="cl-fc pf-card"
            custom={i}
            variants={cardIn}
            initial={reduce ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, margin: "0px 0px -12% 0px" }}
        >
            <Viz i={i} active={on} />
            <div style={{ display: "flex", flexDirection: "column", gap: 8, padding: "0 8px" }}>
                <h3 style={{ margin: 0, fontSize: 20, lineHeight: 1.25, fontWeight: 600, letterSpacing: "-0.02em", color: "#0c0c10" }}>{title}</h3>
                <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "#5f6663" }}>{desc}</p>
            </div>
        </motion.article>
    );
}

export function PlatformMobile() {
    const t = useTranslations("home.platform");
    const ROWS = usePlatformRows();
    return (
        <section className="lp-platform-m" style={{ padding: "56px 20px 56px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
                {/* centred heading */}
                <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
                    <Reveal>
                        <PlatformPill>{t("pill")}</PlatformPill>
                    </Reveal>
                    <ScrubHeading
                        text={t("title")}
                        accent={t("titleAccent")}
                        offset={["start 0.95", "start 0.55"]}
                        style={{ margin: 0, fontSize: 32, lineHeight: 1.1, fontWeight: 600, letterSpacing: "-0.045em", color: "#0c0c10" }}
                    />
                    <Reveal delay={0.1}>
                        <p style={{ margin: 0, fontSize: 16, lineHeight: 1.55, color: "#5f6663" }}>{t("lead")}</p>
                    </Reveal>
                </div>

                {/* stacked cards */}
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                    {ROWS.map(([, title, desc], i) => (
                        <Card key={i} i={i} title={title} desc={desc} />
                    ))}
                </div>
            </div>
        </section>
    );
}
