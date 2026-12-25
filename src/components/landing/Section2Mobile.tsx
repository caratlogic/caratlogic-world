"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { motion, useInView, useMotionTemplate, useReducedMotion, useScroll, useSpring, useTransform, type Variants } from "motion/react";
import { useTranslations } from "next-intl";
import { EASE, Reveal } from "./motion";
import { ScrubHeading } from "./section2-fx";
import "./section2-mobile.css";

const card: CSSProperties = {
    width: "100%",
    background: "#ffffff",
    border: "1px solid #e6ebe8",
    borderRadius: 14,
    boxShadow: "0 14px 30px rgba(28,72,48,0.12)",
    padding: 12,
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: 8,
    fontSize: 12,
};
const cardHead: CSSProperties = { display: "flex", justifyContent: "space-between", alignItems: "center" };
const cardTitle: CSSProperties = { fontWeight: 600, fontSize: 13, color: "#0c0c10" };
const muted: CSSProperties = { color: "#6b736f" };
const row: CSSProperties = { display: "flex", justifyContent: "space-between", padding: "6px 0", borderTop: "1px solid #f0f2f1" };
const rowC: CSSProperties = { ...row, alignItems: "center" };
const stack: CSSProperties = { display: "flex", flexDirection: "column" };
const strong: CSSProperties = { fontWeight: 600, color: "#2b302e" };
const sub: CSSProperties = { color: "#6b736f", fontSize: 11 };

function Pill({ bg, color, children }: { bg: string; color: string; children: ReactNode }) {
    return <span style={{ padding: "2px 8px", borderRadius: 999, background: bg, color, fontWeight: 600, fontSize: 11 }}>{children}</span>;
}

const cardTransition = { default: { type: "spring", stiffness: 220, damping: 22 }, opacity: { duration: 0.35 }, filter: { duration: 0.45 } } as const;

/** One step of the flow: its number lights up and its card swings in once the green line reaches it. */
function Step({ n, title, text, children }: { n: number; title: string; text: string; children: ReactNode }) {
    const reduce = useReducedMotion();
    const ref = useRef<HTMLDivElement>(null);
    // "Reached" once the step's top passes ~62% of the screen, about where the line's head is.
    const reached = useInView(ref, { once: true, margin: "0px 0px -38% 0px" });
    const on = !!reduce || reached;
    return (
        <div ref={ref} style={{ position: "relative", display: "flex", gap: 16 }}>
            <motion.span
                initial={false}
                animate={on ? { backgroundColor: "#317a51", color: "#ffffff", scale: [1, 1.25, 1] } : { backgroundColor: "#ffffff", color: "#245c3e", scale: 1 }}
                transition={{ duration: 0.45, ease: EASE }}
                style={{
                    position: "relative",
                    zIndex: 2,
                    flex: "none",
                    width: 32,
                    height: 32,
                    borderRadius: 999,
                    border: "2px solid #317a51",
                    fontSize: 13,
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxSizing: "border-box",
                    boxShadow: "0 0 0 5px #ffffff",
                }}
            >
                {n}
            </motion.span>
            <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 14, paddingBottom: 36 }}>
                <motion.div
                    style={{ display: "flex", flexDirection: "column", gap: 6, paddingTop: 4 }}
                    initial={false}
                    animate={{ opacity: on ? 1 : 0.4 }}
                    transition={{ duration: 0.5 }}
                >
                    <h3 style={{ margin: 0, fontSize: 18, fontWeight: 600, color: "#0c0c10", lineHeight: 1.3 }}>{title}</h3>
                    <p style={{ margin: 0, fontSize: 15, lineHeight: 1.5, color: "#5f6663" }}>{text}</p>
                </motion.div>
                <div style={{ perspective: 900 }}>
                    <motion.div
                        style={{ transformOrigin: "0% 50%" }}
                        initial={false}
                        animate={on ? { opacity: 1, x: 0, rotateY: 0, filter: "blur(0px)" } : { opacity: 0, x: 36, rotateY: -24, filter: "blur(6px)" }}
                        transition={cardTransition}
                    >
                        {children}
                    </motion.div>
                </div>
            </div>
        </div>
    );
}

/** KYC card; the documents bar fills once the card is in view (observed on the card, not the scaleX(0) bar). */
function KycCard() {
    const reduce = useReducedMotion();
    const t = useTranslations("home.section2");
    const tk = useTranslations("common.kycStatus");
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, amount: 0.5 });
    return (
        <div ref={ref} style={card}>
            <div style={cardHead}>
                <span style={cardTitle}>{t("cards.kycReview")}</span>
                <span style={muted}>{t("cards.open", { count: "3" })}</span>
            </div>
            <div style={rowC}>
                <span style={stack}>
                    <span style={strong}>Shah Diamonds</span>
                    <span style={sub}>{t("cards.customer")}</span>
                </span>
                <Pill bg="#e3f1e7" color="#245c3e">{tk("approved")}</Pill>
            </div>
            <div style={rowC}>
                <span style={stack}>
                    <span style={strong}>Gemline LLP</span>
                    <span style={sub}>{t("cards.supplier")}</span>
                </span>
                <Pill bg="#fdf0d8" color="#8a5300">{tk("inReview")}</Pill>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 5, paddingTop: 6, borderTop: "1px solid #f0f2f1" }}>
                <span style={{ display: "flex", justifyContent: "space-between", color: "#6b736f", fontSize: 11 }}>
                    <span>{t("cards.documents")}</span>
                    <span>4 / 5</span>
                </span>
                <span style={{ height: 5, borderRadius: 999, background: "#e7efe9", display: "flex" }}>
                    <motion.span
                        style={{ width: "80%", borderRadius: 999, background: "#317a51", transformOrigin: "0 50%" }}
                        initial={reduce ? false : { scaleX: 0 }}
                        animate={reduce || inView ? { scaleX: 1 } : { scaleX: 0 }}
                        transition={{ duration: 1, ease: EASE, delay: 0.3 }}
                    />
                </span>
            </div>
        </div>
    );
}

/** Receivables card; the split bar wipes in once the card is in view (observed on the card, not the clipped bar). */
function ReceivablesCard() {
    const reduce = useReducedMotion();
    const t = useTranslations("home.section2");
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, amount: 0.5 });
    return (
        <div ref={ref} style={{ ...card, boxShadow: "0 14px 30px rgba(28,72,48,0.14), 0 0 0 4px rgba(49,122,81,0.12)", gap: 10 }}>
            <div style={cardHead}>
                <span style={cardTitle}>{t("cards.receivables")}</span>
                <span style={{ width: 22, height: 22, borderRadius: 999, background: "#317a51", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m5 12 5 5L20 7" />
                    </svg>
                </span>
            </div>
            <span style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em", color: "#0c0c10", lineHeight: 1 }}>$2.8M</span>
            <motion.span
                style={{ display: "flex", height: 8, borderRadius: 999, overflow: "hidden", gap: 2 }}
                initial={reduce ? false : { clipPath: "inset(0 100% 0 0)" }}
                animate={reduce || inView ? { clipPath: "inset(0 0% 0 0)" } : { clipPath: "inset(0 100% 0 0)" }}
                transition={{ duration: 1.1, ease: EASE, delay: 0.3 }}
            >
                <span style={{ width: "58%", background: "#317a51" }} />
                <span style={{ width: "30%", background: "#e0a53a" }} />
                <span style={{ width: "12%", background: "#c9d3ce" }} />
            </motion.span>
            <span style={{ display: "flex", gap: 10, flexWrap: "wrap", color: "#4a514e", fontSize: 11 }}>
                <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <span style={{ width: 7, height: 7, borderRadius: 2, background: "#317a51" }} />
                    {t("cards.paid")}
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <span style={{ width: 7, height: 7, borderRadius: 2, background: "#e0a53a" }} />
                    {t("cards.outstanding")}
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <span style={{ width: 7, height: 7, borderRadius: 2, background: "#c9d3ce" }} />
                    {t("cards.overdue")}
                </span>
            </span>
        </div>
    );
}

const benefitCard: CSSProperties = {
    position: "relative",
    overflow: "hidden",
    borderRadius: 22,
    padding: "26px 22px 34px",
    boxSizing: "border-box",
    background: "#ffffff",
    border: "1px solid #e3ebe6",
    boxShadow: "0 18px 40px rgba(16,40,28,0.07)",
    color: "#111114",
    display: "flex",
    flexDirection: "column",
    gap: 14,
};

/** Benefit card icons; titles and texts are home.section2.benefits (same order). */
const BENEFIT_ICONS: ReactNode[] = [
    <>
        <circle cx="11" cy="11" r="7" />
        <path d="m21 21-4.3-4.3" />
    </>,
    <>
        <path d="m22 2-7 20-4-9-9-4z" />
        <path d="M22 2 11 13" />
    </>,
    <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 10h18" />
        <path d="M7 15h4" />
    </>,
];

type Copy = { title: string; text: string };

const benefitGroup: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } };
const benefitIn: Variants = {
    hidden: { opacity: 0, y: 32, rotateX: 14, filter: "blur(6px)", transformPerspective: 900 },
    show: { opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)", transformPerspective: 900, transition: { duration: 0.7, ease: EASE } },
};

export function Section2Mobile() {
    const reduce = useReducedMotion();
    const t = useTranslations("home.section2");
    const steps = t.raw("steps") as Copy[];
    const benefits = t.raw("benefits") as Copy[];
    const flowRef = useRef<HTMLDivElement>(null);
    // The tube fills downwards with the reader's scroll (clip on the tube; its glowing head rides the edge).
    const { scrollYProgress } = useScroll({ target: flowRef, offset: ["start 0.62", "end 0.62"] });
    const fill = useSpring(scrollYProgress, { stiffness: 160, damping: 30, restDelta: 0.001 });
    const clipBottom = useTransform(fill, [0, 1], [100, -2]);
    const tubeClip = useMotionTemplate`inset(-12px -12px ${clipBottom}% -12px)`;
    const headTop = useTransform(fill, [0, 1], ["0%", "100%"]);
    const headOpacity = useTransform(fill, [0, 0.03, 0.97, 1], [0, 1, 1, 0]);

    return (
        <section className="lp-section2-m" style={{ boxSizing: "border-box", overflowX: "clip", color: "#111114", background: "#ffffff", padding: "44px 20px 56px" }}>
            {/* heading */}
            <div style={{ textAlign: "center", display: "flex", flexDirection: "column", gap: 14 }}>
                <ScrubHeading
                    text={t("title")}
                    accent={t("titleAccent")}
                    offset={["start 0.95", "start 0.55"]}
                    style={{ margin: 0, fontSize: 32, lineHeight: 1.1, fontWeight: 600, letterSpacing: "-0.035em", color: "#0c0c10" }}
                />
                <Reveal delay={0.1}>
                    <p style={{ margin: 0, fontSize: 16, lineHeight: 1.55, color: "#5f6663" }}>{t("lead")}</p>
                </Reveal>
            </div>

            {/* vertical connected flow */}
            <div ref={flowRef} style={{ position: "relative", marginTop: 48 }}>
                {/* the faint track the tube fills */}
                <span aria-hidden="true" style={{ position: "absolute", left: 13, top: 16, bottom: 60, width: 6, borderRadius: 999, background: "#eef4f0" }} />
                <motion.div
                    aria-hidden="true"
                    style={{
                        position: "absolute",
                        left: 13,
                        top: 16,
                        bottom: 60,
                        width: 6,
                        borderRadius: 999,
                        background: "linear-gradient(180deg, #dcefe0 0%, #a7d7b2 35%, #5fae7a 70%, #2c6f4b 100%)",
                        clipPath: reduce ? "none" : tubeClip,
                    }}
                >
                    <span className="cl-pulse" style={{ position: "absolute", left: -1, width: 8, height: 8, borderRadius: 999, background: "#ffffff", boxShadow: "0 0 0 2px rgba(49,122,81,0.35)" }} />
                    <span className="cl-pulse2" style={{ position: "absolute", left: -1, width: 8, height: 8, borderRadius: 999, background: "#ffffff", boxShadow: "0 0 0 2px rgba(49,122,81,0.35)" }} />
                </motion.div>
                {/* the glowing head of the filling tube */}
                {!reduce && (
                    <div aria-hidden="true" style={{ position: "absolute", left: 13, top: 16, bottom: 60, width: 6, pointerEvents: "none" }}>
                        <motion.span className="s2m-head" style={{ position: "absolute", left: "50%", top: headTop, opacity: headOpacity }} />
                    </div>
                )}

                {/* 1 Inventory */}
                <Step n={1} title={steps[0].title} text={steps[0].text}>
                    <div style={card}>
                        <div style={cardHead}>
                            <span style={cardTitle}>{t("cards.inventory")}</span>
                            <Pill bg="#e3f1e7" color="#245c3e">{t("cards.available")}</Pill>
                        </div>
                        <div style={row}>
                            <span style={{ color: "#2b302e" }}>RD 1.02ct · F · VS1</span>
                            <span style={{ fontWeight: 600 }}>$6,840</span>
                        </div>
                        <div style={row}>
                            <span style={{ color: "#2b302e" }}>OV 0.90ct · G · VVS2</span>
                            <span style={{ fontWeight: 600 }}>$4,120</span>
                        </div>
                        <div style={row}>
                            <span style={{ color: "#2b302e" }}>PR 1.51ct · E · SI1</span>
                            <span style={{ fontWeight: 600 }}>$9,310</span>
                        </div>
                    </div>
                </Step>

                {/* 2 KYC */}
                <Step n={2} title={steps[1].title} text={steps[1].text}>
                    <KycCard />
                </Step>

                {/* 3 Memos */}
                <Step n={3} title={steps[2].title} text={steps[2].text}>
                    <div style={card}>
                        <div style={cardHead}>
                            <span style={cardTitle}>{t("cards.memos")}</span>
                            <span style={muted}>{t("cards.outOnMemo")}</span>
                        </div>
                        <div style={rowC}>
                            <span style={stack}>
                                <span style={strong}>#M-1042</span>
                                <span style={sub}>{t("cards.stones", { count: "8", carats: "12.40" })}</span>
                            </span>
                            <Pill bg="#e6eefc" color="#1f4fa8">{t("cards.out")}</Pill>
                        </div>
                        <div style={rowC}>
                            <span style={stack}>
                                <span style={strong}>#M-1039</span>
                                <span style={sub}>{t("cards.stones", { count: "3", carats: "4.15" })}</span>
                            </span>
                            <Pill bg="#fdf0d8" color="#8a5300">{t("cards.dueSoon")}</Pill>
                        </div>
                    </div>
                </Step>

                {/* 4 Orders */}
                <Step n={4} title={steps[3].title} text={steps[3].text}>
                    <div style={card}>
                        <div style={cardHead}>
                            <span style={cardTitle}>{t("cards.orders")}</span>
                            <span style={muted}>{t("cards.thisWeek")}</span>
                        </div>
                        <div style={rowC}>
                            <span style={{ color: "#2b302e", fontWeight: 600 }}>#SO-2320</span>
                            <Pill bg="#e3f1e7" color="#245c3e">{t("cards.shipped")}</Pill>
                        </div>
                        <div style={rowC}>
                            <span style={{ color: "#2b302e", fontWeight: 600 }}>#SO-2321</span>
                            <Pill bg="#e6eefc" color="#1f4fa8">{t("cards.packed")}</Pill>
                        </div>
                        <div style={rowC}>
                            <span style={{ color: "#2b302e", fontWeight: 600 }}>#SO-2322</span>
                            <Pill bg="#f0f2f1" color="#4a514e">{t("cards.confirmed")}</Pill>
                        </div>
                    </div>
                </Step>

                {/* 5 Financial overview */}
                <Step n={5} title={steps[4].title} text={steps[4].text}>
                    <ReceivablesCard />
                </Step>
            </div>

            {/* benefit cards */}
            <motion.div
                style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 56 }}
                variants={benefitGroup}
                initial={reduce ? false : "hidden"}
                whileInView="show"
                viewport={{ once: true, amount: 0.15 }}
            >
                {benefits.map((b, i) => (
                    <motion.div key={i} style={benefitCard} variants={benefitIn}>
                        <span className="s2-icon" style={{ width: 44, height: 44, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                {BENEFIT_ICONS[i]}
                            </svg>
                        </span>
                        <h3 style={{ margin: "8px 0 0", fontSize: 21, lineHeight: 1.2, fontWeight: 600, letterSpacing: "-0.02em", color: "#0c0c10" }}>{b.title}</h3>
                        <p style={{ margin: 0, fontSize: 15, lineHeight: 1.55, color: "#5f6663" }}>{b.text}</p>
                        <span aria-hidden="true" className="s2-dash" style={{ position: "absolute", left: 22, right: 22, bottom: 16, height: 2 }} />
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
}
