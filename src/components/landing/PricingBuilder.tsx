"use client";

import { animate, AnimatePresence, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import "./pricing-builder.css";

/*
 * "Build your plan": the add-ons as options above the packages. KYC switches on and off; extra inventory
 * modules, users and API keys step up and down. Every package's price then shows its monthly total.
 */

/** Monthly package prices in euro (Standard, Premium, Enterprise). */
export const PLAN_BASE = [150, 200, 250];

/** Add-ons in the order of home.pricing.addons: extra module, extra API key, extra user, KYC. */
export const ADDON_UNIT = [50, 25, 25, 79];
const ADDON_MAX = [2, 10, 20, 1]; // three inventory modules exist, one is included
const KYC = 3;
/** The order the options are shown in: KYC first, then modules, users and API keys. */
const SHOWN = [KYC, 0, 2, 1];

export type AddonCounts = number[];

export function usePlanBuilder() {
    const [counts, setCounts] = useState<AddonCounts>([0, 0, 0, 0]);
    const extra = counts.reduce((sum, n, i) => sum + n * ADDON_UNIT[i], 0);
    return {
        counts,
        extra,
        extraUsers: counts[2],
        set: (i: number, n: number) => setCounts((c) => c.map((v, k) => (k === i ? Math.max(0, Math.min(ADDON_MAX[i], n)) : v))),
        reset: () => setCounts([0, 0, 0, 0]),
    };
}

export const euro = (n: number) => `€${n}`;

/**
 * A euro amount that counts up from 0 the first time `run` turns on (unless `intro` is off), then glides to
 * each new value.
 */
export function Euro({ value, run, intro = true }: { value: number; run: boolean; intro?: boolean }) {
    const reduce = useReducedMotion();
    const mv = useMotionValue(reduce || !intro ? value : 0);
    const text = useTransform(mv, (v) => euro(Math.round(v)));
    const started = useRef(!intro);
    useEffect(() => {
        if (reduce) {
            mv.set(value);
            return;
        }
        if (!run) return;
        const first = !started.current;
        started.current = true;
        const controls = animate(mv, value, first ? { duration: 1.2, delay: 0.25, ease: [0.16, 1, 0.3, 1] } : { duration: 0.45, ease: [0.22, 1, 0.36, 1] });
        return () => controls.stop();
    }, [value, run, reduce, mv]);
    return <motion.span>{text}</motion.span>;
}

/** The stepper's count: the old number rolls out and the new one rolls in, up or down with the change. */
function RollingDigit({ value }: { value: number }) {
    const reduce = useReducedMotion();
    // remember the last value to know which way to roll (React's "adjust state on prop change" pattern)
    const [last, setLast] = useState(value);
    const [dir, setDir] = useState(1);
    if (value !== last) {
        setDir(value > last ? 1 : -1);
        setLast(value);
    }
    return (
        <span className="pb-step-n" aria-live="polite">
            <AnimatePresence initial={false} mode="popLayout" custom={dir}>
                <motion.span
                    key={value}
                    custom={dir}
                    variants={{
                        enter: (d: number) => ({ y: `${d * 90}%`, opacity: 0, filter: "blur(2px)" }),
                        show: { y: "0%", opacity: 1, filter: "blur(0px)" },
                        leave: (d: number) => ({ y: `${d * -90}%`, opacity: 0, filter: "blur(2px)" }),
                    }}
                    initial="enter"
                    animate="show"
                    exit="leave"
                    transition={reduce ? { duration: 0 } : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                    {value}
                </motion.span>
            </AnimatePresence>
        </span>
    );
}

/** One small line icon per add-on, by add-on index: module, API key, user, KYC. */
const ICONS = [
    <>
        <path d="M12 3l9 5-9 5-9-5 9-5z" />
        <path d="M3 13l9 5 9-5" />
    </>,
    <>
        <path d="M11 16.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0z" />
        <path d="M10 14L20 4M16.5 7.5L19 10M13.5 10.5L16 13" />
    </>,
    <>
        <path d="M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0z" />
        <path d="M4.5 21a7.5 7.5 0 0 1 15 0" />
    </>,
    <>
        <path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z" />
        <path d="M9 12l2 2 4-4" />
    </>,
];

function Stepper({ value, max, name, onChange }: { value: number; max: number; name: string; onChange: (n: number) => void }) {
    const t = useTranslations("home.pricing");
    return (
        <span className="pb-step" role="group" aria-label={name}>
            <button type="button" className="pb-step-btn" aria-label={`${t("config.less")}: ${name}`} disabled={value === 0} onClick={() => onChange(value - 1)}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" aria-hidden="true">
                    <path d="M5 12h14" />
                </svg>
            </button>
            <RollingDigit value={value} />
            <button type="button" className="pb-step-btn" aria-label={`${t("config.more")}: ${name}`} disabled={value >= max} onClick={() => onChange(value + 1)}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" aria-hidden="true">
                    <path d="M12 5v14M5 12h14" />
                </svg>
            </button>
        </span>
    );
}

/**
 * One slim bar: a label, four option pills (name, price, control) and the running add-on total.
 * Full add-on names and descriptions live in each pill's tooltip and accessible name.
 */
/** The add-ons picked so far, as lines with their monthly price (KYC, modules, users, API keys). */
function useAddedRows(counts: AddonCounts) {
    const t = useTranslations("home.pricing");
    return [
        { key: "kyc", n: counts[KYC], label: t("config.added.kyc"), price: counts[KYC] * ADDON_UNIT[KYC] },
        { key: "modules", n: counts[0], label: t("config.added.modules", { count: counts[0] }), price: counts[0] * ADDON_UNIT[0] },
        { key: "users", n: counts[2], label: t("config.added.users", { count: counts[2] }), price: counts[2] * ADDON_UNIT[2] },
        { key: "apiKeys", n: counts[1], label: t("config.added.apiKeys", { count: counts[1] }), price: counts[1] * ADDON_UNIT[1] },
    ].filter((r) => r.n > 0);
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

type ShortKey = "kyc" | "module" | "user" | "apiKey";
const SHORT: ShortKey[] = ["module", "apiKey", "user", "kyc"]; // by add-on index

/**
 * Build your plan, as an add-on panel: the title with one line under it, then a tile per add-on (its icon, name,
 * price per month, a line on what it is, and its control: KYC is a switch, the others start as an "Add" button that
 * becomes a − n + stepper), then the running add-ons total. A picked tile turns soft green with a check.
 */
export function PlanBuilder({ builder, compact = false }: { builder: ReturnType<typeof usePlanBuilder>; compact?: boolean }) {
    const t = useTranslations("home.pricing");
    const reduce = useReducedMotion();
    const addons = t.raw("addons") as { name: string }[];
    const modules = t.raw("modules") as string[];
    const desc = [modules.join(" · "), t("config.apiKeys"), t("config.users"), t("config.kyc")];
    const { counts, extra, set, reset } = builder;

    return (
        <div className={compact ? "pb pb-compact" : "pb"} role="group" aria-label={t("config.title")} data-cursor="system">
            <div className="pb-head">
                <span className="pb-head-ic" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6" />
                    </svg>
                </span>
                <span className="pb-head-txt">
                    <b>{t("config.title")}</b>
                    <span>{t("config.lead")}</span>
                </span>
            </div>

            <div className="pb-tiles">
                {SHOWN.map((i) => {
                    const n = counts[i];
                    const on = n > 0;
                    const name = addons[i].name;
                    const short = t(`config.short.${SHORT[i]}`);
                    const body = (
                        <>
                            <span className="pb-tile-top">
                                <span className="pb-tile-ic" aria-hidden="true">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                                        {ICONS[i]}
                                    </svg>
                                </span>
                                <span className="pb-tile-price">
                                    +{euro(ADDON_UNIT[i])}
                                    <small>{t("perMonth")}</small>
                                </span>
                            </span>
                            <span className="pb-tile-name">
                                {short}
                                <span className="pb-tile-check" aria-hidden="true">
                                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="m5 12 5 5L20 7" />
                                    </svg>
                                </span>
                            </span>
                            <span className="pb-tile-desc">{desc[i]}</span>
                        </>
                    );
                    // KYC is on/off: the whole tile is the switch
                    if (i === KYC) {
                        return (
                            <button key={i} type="button" role="switch" aria-checked={on} aria-label={`${name}: ${desc[i]}`} className={on ? "pb-tile pb-tile-on" : "pb-tile"} onClick={() => set(KYC, on ? 0 : 1)}>
                                {body}
                                <span className="pb-tile-ctl">
                                    <span className="pb-switch" aria-hidden="true">
                                        <i />
                                    </span>
                                    <span className="pb-tile-state">{on ? t("config.on") : t("config.add")}</span>
                                </span>
                            </button>
                        );
                    }
                    // the others: an "Add" button until picked, then a stepper
                    return (
                        <div key={i} className={on ? "pb-tile pb-tile-on" : "pb-tile"} title={`${name}: ${desc[i]}`}>
                            {body}
                            <span className="pb-tile-ctl">
                                <AnimatePresence initial={false} mode="popLayout">
                                    {on ? (
                                        <motion.span key="step" initial={reduce ? false : { opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.18 }}>
                                            <Stepper value={n} max={ADDON_MAX[i]} name={name} onChange={(v) => set(i, v)} />
                                        </motion.span>
                                    ) : (
                                        <motion.button
                                            key="add"
                                            type="button"
                                            className="pb-add"
                                            aria-label={`${t("config.more")}: ${name}`}
                                            onClick={() => set(i, 1)}
                                            initial={reduce ? false : { opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.9 }}
                                            transition={{ duration: 0.18 }}
                                        >
                                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" aria-hidden="true">
                                                <path d="M12 5v14M5 12h14" />
                                            </svg>
                                            {t("config.add")}
                                        </motion.button>
                                    )}
                                </AnimatePresence>
                            </span>
                        </div>
                    );
                })}
            </div>

            <div className={extra > 0 ? "pb-sum pb-sum-on" : "pb-sum"} aria-live="polite">
                <span className="pb-sum-label">{t("config.total")}</span>
                <span className="pb-sum-n">
                    <span>
                        +<Euro value={extra} run intro={false} />
                    </span>
                    <small>{t("perMonth")}</small>
                </span>
                <AnimatePresence initial={false}>
                    {extra > 0 && (
                        <motion.button
                            key="reset"
                            type="button"
                            className="pb-reset"
                            onClick={reset}
                            initial={reduce ? false : { opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.2 }}
                        >
                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
                                <path d="M6 6l12 12M18 6 6 18" />
                            </svg>
                            {t("config.reset")}
                        </motion.button>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}

/**
 * Under a package's features: what Build your plan has added to it, line by line with its monthly price.
 * Lines slide in and out as the options change.
 */
export function AddedList({ counts, compact = false }: { counts: AddonCounts; compact?: boolean }) {
    const t = useTranslations("home.pricing");
    const reduce = useReducedMotion();
    const rows = useAddedRows(counts);
    return (
        <AnimatePresence initial={false}>
            {rows.length > 0 && (
                <motion.div
                    key="added"
                    className={compact ? "pb-added pb-added-compact" : "pb-added"}
                    initial={reduce ? false : { opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
                    transition={{ duration: 0.35, ease: EASE_OUT }}
                >
                    <div className="pb-added-in">
                        <span className="pb-added-title">{t("config.added.title")}</span>
                        <ul>
                            <AnimatePresence initial={false}>
                                {rows.map((r) => (
                                    <motion.li
                                        key={r.key}
                                        layout={!reduce}
                                        initial={reduce ? false : { opacity: 0, x: -8 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={reduce ? { opacity: 0 } : { opacity: 0, x: 8 }}
                                        transition={{ duration: 0.3, ease: EASE_OUT }}
                                    >
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                            <path d="M12 5v14M5 12h14" />
                                        </svg>
                                        <span className="pb-added-label">{r.label}</span>
                                        <span className="pb-added-price">+{euro(r.price)}</span>
                                    </motion.li>
                                ))}
                            </AnimatePresence>
                        </ul>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

/** "€150 package + €79 add-ons" under a plan's price; keeps its height when empty so cards never jump. */
export function PriceBreakdown({ base, extra }: { base: number; extra: number }) {
    const t = useTranslations("home.pricing");
    return (
        <span className={extra > 0 ? "pb-break pb-break-on" : "pb-break"} aria-hidden={extra === 0}>
            {t("config.breakdown", { base: euro(base), extra: euro(extra) })}
        </span>
    );
}
