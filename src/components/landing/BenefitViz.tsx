"use client";

import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { EASE } from "./motion";
import { LiveNumber } from "./hero-fx";
import { GemArt, type Stone } from "./demo/DemoGems";
import "./benefit-viz.css";

/*
 * The moving pictures in the three benefit cards (Section 2, desktop and mobile): a buyer asks and the stone lifts
 * out of the tray; memos run along the days to their due dates; invoices are stamped paid and the total owed drops.
 * Each runs only while it is on screen (`active`) and holds a finished frame with reduced motion. Sample stock, the
 * same stones and papers as the hero's demo.
 */

/** Steps through `ms` for as long as `active`: [step, round]. */
function useTicks(active: boolean, ms: readonly number[]) {
    const [n, setN] = useState(0);
    useEffect(() => {
        if (!active) return;
        const id = window.setTimeout(() => setN((v) => v + 1), ms[n % ms.length]);
        return () => window.clearTimeout(id);
    }, [active, n, ms]);
    return [n % ms.length, Math.floor(n / ms.length)] as const;
}

const usd = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

const Check = ({ size = 11 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m5 12 5 5L20 7" />
    </svg>
);

/* 1 ─ An enquiry comes in: the stone it is about stays lit in the tray, and its details come up. */

const TRAY: Stone[] = [
    ["Tourmaline", "Oval"], ["Diamond", "Round"], ["Sapphire", "Cushion"], ["Garnet", "Round"], ["Emerald", "Emerald"], ["Spinel", "Pear"],
    ["Aquamarine", "Emerald"], ["Ruby", "Oval"], ["Diamond", "Pear"], ["Tanzanite", "Heart"], ["Emerald", "Asscher"], ["Sapphire", "Round"],
    ["Ruby", "Round"], ["Tanzanite", "Pear"], ["Diamond", "Cushion"], ["Aquamarine", "Oval"], ["Spinel", "Cushion"], ["Tourmaline", "Emerald"],
].map(([type, shape]) => ({ type, shape }) as Stone);
/** Which stone each enquiry is about (questions: home.section2.viz.ask, same order). */
const FOUND = [
    { at: 7, id: "GM-1009", spec: "Ruby · Oval", carat: "2.50 ct", price: "$3,100/ct" },
    { at: 2, id: "GM-1011", spec: "Sapphire · Cushion", carat: "3.12 ct", price: "$5,900/ct" },
    { at: 10, id: "GM-1001", spec: "Emerald · Asscher", carat: "1.00 ct", price: "$4,150/ct" },
];
const ASK_MS = [1300, 900, 3400, 600] as const;

export function AskViz({ active }: { active: boolean }) {
    const reduce = useReducedMotion();
    const t = useTranslations("home.section2");
    const [step, round] = useTicks(active && !reduce, ASK_MS);
    const phase = reduce ? 2 : step;
    const i = round % FOUND.length;
    const found = FOUND[i];
    const lit = phase === 1 || phase === 2;
    return (
        <div className="bv bv-ask" aria-hidden="true">
            <AnimatePresence mode="popLayout" initial={false}>
                {phase < 3 && (
                    <motion.div key={round} className="bv-bubble" initial={{ opacity: 0, y: 10, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, transition: { duration: 0.25 } }} transition={{ type: "spring", stiffness: 380, damping: 28 }}>
                        {(t.raw("viz.ask") as string[])[i]}
                    </motion.div>
                )}
            </AnimatePresence>
            <div className="bv-tray" data-lit={lit || undefined}>
                {TRAY.map((s, k) => (
                    <span key={k} className="bv-well" data-match={(lit && k === found.at) || undefined}>
                        <GemArt type={s.type} shape={s.shape} size={30} />
                    </span>
                ))}
            </div>
            <AnimatePresence>
                {phase === 2 && (
                    <motion.div className="bv-found" initial={{ opacity: 0, y: 34 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20, transition: { duration: 0.25 } }} transition={{ type: "spring", stiffness: 260, damping: 26 }}>
                        <span className="bv-found-gem">
                            <GemArt type={TRAY[found.at].type} shape={TRAY[found.at].shape} size={38} />
                        </span>
                        <span className="bv-two">
                            <b>{found.spec}</b>
                            <small>
                                {found.id} · {found.carat}
                            </small>
                        </span>
                        <span className="bv-two bv-end">
                            <b>{found.price}</b>
                            <span className="bv-pill">{t("cards.available")}</span>
                        </span>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

/* 2 ─ Memos on a calendar: today moves along, a memo nearing its due date turns amber, and comes back in time. */

const DAYS = 10;
const FIRST_DAY = 8;
const MEMOS: { no: string; from: number; to: number; stone: Stone }[] = [
    { no: "M-1039", from: 0, to: 5.4, stone: { type: "Tanzanite", shape: "Pear" } },
    { no: "M-1042", from: 1.4, to: 7.4, stone: { type: "Sapphire", shape: "Heart" } },
    { no: "M-1043", from: 3.2, to: 9.8, stone: { type: "Ruby", shape: "Oval" } },
];
const MEMO_MS = [1200, 900, 900, 1100, 900, 1100, 1800] as const;
const START_DAY = 3.6;

export function MemoDaysViz({ active }: { active: boolean }) {
    const reduce = useReducedMotion();
    const t = useTranslations("home.section2");
    const [step] = useTicks(active && !reduce, MEMO_MS);
    const day = reduce ? 6.6 : START_DAY + step;
    const at = (d: number) => `${(d / DAYS) * 100}%`;
    return (
        <div className="bv bv-memo" aria-hidden="true">
            <div className="bv-days">
                {Array.from({ length: DAYS }, (_, i) => (
                    <span key={i} data-past={i < Math.floor(day) || undefined} data-now={i === Math.floor(day) || undefined}>
                        {FIRST_DAY + i}
                    </span>
                ))}
            </div>
            <div className="bv-lanes">
                <span className="bv-today" style={{ transform: `translateX(${(day / DAYS) * 100}%)` }}>
                    <i>{t("viz.today")}</i>
                </span>
                {MEMOS.map((m) => {
                    const state = day >= m.to - 0.45 ? "back" : day >= m.to - 2 ? "due" : "out";
                    const done = Math.min(1, Math.max(0, (day - m.from) / (m.to - m.from)));
                    return (
                        <div key={m.no} className="bv-lane">
                            <span className="bv-bar" data-state={state} style={{ left: at(m.from), width: at(m.to - m.from) }}>
                                <span className="bv-bar-fill" style={{ transform: `scaleX(${state === "back" ? 1 : done})` }} />
                                <span className="bv-bar-gem">
                                    <GemArt type={m.stone.type} shape={m.stone.shape} size={20} />
                                </span>
                                <b>{m.no}</b>
                                <em>
                                    {state === "back" && <Check size={10} />}
                                    {state === "back" ? t("viz.returned") : state === "due" ? t("cards.dueSoon") : t("cards.out")}
                                </em>
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

/* 3 ─ Invoices: the front one is stamped paid and leaves the pile; what is still owed rolls down. */

const INVOICES = [
    { no: "INV-2314", who: "Orchid Jewels", amount: 21300 },
    { no: "INV-2319", who: "Shah Diamonds", amount: 8450 },
    { no: "INV-2321", who: "Gemline LLP", amount: 33400 },
];
const INVOICED = 200000;
const OWED = 84200;
const PAID_MS = [1500, 1700] as const;

export function PaidViz({ active }: { active: boolean }) {
    const reduce = useReducedMotion();
    const t = useTranslations("home.section2");
    const [step, round] = useTicks(active && !reduce, PAID_MS);
    const paid = reduce ? 1 : (round % INVOICES.length) + step;
    const owed = OWED - INVOICES.slice(0, paid).reduce((n, v) => n + v.amount, 0);
    const pile = [0, 1, 2].map((k) => round + k);
    return (
        <div className="bv bv-paid" aria-hidden="true">
            <div className="bv-owed">
                <span className="bv-two">
                    <small>{t("cards.outstanding")}</small>
                    <b>
                        <LiveNumber v={owed} format={usd} delay={0.2} />
                    </b>
                </span>
                <span className="bv-meter">
                    <span style={{ transform: `scaleX(${1 - owed / INVOICED})` }} />
                </span>
                <span className="bv-key">
                    <span>{t("cards.paid")}</span>
                    <span>{t("cards.outstanding")}</span>
                </span>
            </div>
            <div className="bv-pile">
                <AnimatePresence initial={false}>
                    {pile.map((n, k) => {
                        const v = INVOICES[n % INVOICES.length];
                        return (
                            <motion.div
                                key={n}
                                className="bv-slip"
                                style={{ zIndex: 3 - k }}
                                initial={{ opacity: 0, y: -34, scale: 0.8 }}
                                animate={{ opacity: k === 2 ? 0.7 : 1, y: k * -13, scale: 1 - k * 0.06 }}
                                exit={{ opacity: 0, y: 46, rotate: 2.5, transition: { duration: 0.45, ease: [0.4, 0, 0.7, 0.2] } }}
                                transition={{ duration: 0.6, ease: EASE }}
                            >
                                <span className="bv-two">
                                    <b>{v.who}</b>
                                    <small>{v.no}</small>
                                </span>
                                <span className="bv-two bv-end">
                                    <b>{usd(v.amount)}</b>
                                </span>
                                <AnimatePresence>
                                    {k === 0 && (step === 1 || reduce) && (
                                        <motion.span className="bv-stamp" initial={{ opacity: 0, scale: 1.9, rotate: -14 }} animate={{ opacity: 1, scale: 1, rotate: -7 }} exit={{ opacity: 0 }} transition={{ type: "spring", stiffness: 520, damping: 26 }}>
                                            <Check />
                                            {t("cards.paid")}
                                        </motion.span>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
            </div>
        </div>
    );
}

export const BENEFIT_VIZ: ((p: { active: boolean }) => ReactNode)[] = [AskViz, MemoDaysViz, PaidViz];
