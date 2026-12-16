"use client";

import { Fragment, useEffect, useState, type ReactNode } from "react";
import { useFormatter, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { LinkKey } from "@/components/site/Header";
import { ROUTES } from "@/components/site/routes";
import { INTEGRATIONS, INTEGRATIONS_INDEX_HREF, REQUEST_INTEGRATION_HREF, useIntegrationText } from "@/components/site/integrations";
import type { ChatAction, ChatIntegration, ChatLayout, ChatQuote, ChatReply } from "@/lib/chat/contract";
import type { Notice } from "./chats";
import { Icon, Mark, type IconName } from "./icons";

/** What an answer is made of: the text, the price, package and integration cards, and the buttons under it. */

/** The contact page's question tab. */
export const QUERY_HREF = REQUEST_INTEGRATION_HREF;
const EMAIL = "hello@caratlogic.com";
const PHONE = "+32499712725";
const WORDS_PER_SECOND = 45;

/** **bold** → <strong>; the rest as text (no HTML from the AI is ever rendered). */
function Rich({ text }: { text: string }) {
    return text.split(/(\*\*[^*\n]+\*\*)/g).map((part, i) => (part.startsWith("**") && part.endsWith("**") && part.length > 4 ? <strong key={i}>{part.slice(2, -2)}</strong> : <Fragment key={i}>{part}</Fragment>));
}

/** "**Keyword**: a few words" → the keyword and the rest, for the keyword pills under an answer. */
function keyword(point: string): { key: string; rest: string } | null {
    const m = point.match(/^\*\*([^*\n]{1,40})\*\*\s*[:–—-]?\s*([\s\S]*)$/);
    return m ? { key: m[1].replace(/[:\s]+$/, ""), rest: m[2] } : null;
}

const wordsIn = (text: string): string[] => text.match(/\S+\s*/g) ?? [];
const sum = (numbers: number[]) => numbers.reduce((a, b) => a + b, 0);

/** The first n words, closing a bold part that is still being written. */
function firstWords(text: string, n: number): string {
    const words = wordsIn(text);
    if (n >= words.length) return text;
    const cut = words.slice(0, n).join("").trimEnd();
    return (cut.match(/\*\*/g)?.length ?? 0) % 2 ? `${cut}**` : cut;
}

/** How many words are written so far; all of them when not writing. */
function useWriting(total: number, writing: boolean, onStep: () => void, onDone: () => void): number {
    const [count, setCount] = useState(0);
    useEffect(() => {
        if (!writing) return;
        const start = performance.now();
        let frame = requestAnimationFrame(function step(now) {
            const n = Math.min(total, Math.max(1, Math.ceil(((now - start) / 1000) * WORDS_PER_SECOND)));
            setCount(n);
            if (n >= total) onDone();
            else frame = requestAnimationFrame(step);
        });
        return () => cancelAnimationFrame(frame);
    }, [total, writing, onDone]);
    // The thread follows the text as it grows, and once more when the cards appear.
    useEffect(() => onStep(), [count, writing, onStep]);
    return writing ? count : total;
}

/* ---------------------------------------------------------------- buttons */

type Tone = "green" | "dark" | "light";

const ACTION_LINKS: Record<ChatAction, { href: string; tone: Tone }> = {
    demo: { href: ROUTES.demo, tone: "green" },
    query: { href: QUERY_HREF, tone: "dark" },
    pricing: { href: ROUTES.pricing, tone: "dark" },
    email: { href: `mailto:${EMAIL}`, tone: "light" },
    phone: { href: `tel:${PHONE}`, tone: "light" },
};

/** Buttons that open a page (or the visitor's mail or phone app). */
function ActionLinks({ actions, onNavigate, links = false }: { actions: readonly ChatAction[]; onNavigate: () => void; links?: boolean }) {
    const t = useTranslations("chat");
    return actions.map((a) => {
        const { href, tone } = ACTION_LINKS[a];
        const className = links ? "clc-link" : `clc-btn clc-${tone}`;
        const label = (
            <>
                {t(`actions.${a}`)}
                {links && <Icon name="out" size={13} />}
            </>
        );
        return a === "email" || a === "phone" ? (
            <a key={a} className={className} href={href}>
                {label}
            </a>
        ) : (
            <Link key={a} className={className} href={href} onClick={onNavigate}>
                {label}
            </Link>
        );
    });
}

/* ---------------------------------------------------------------- cards */

function Card({ title, children }: { title: string; children: ReactNode }) {
    return (
        <section className="clc-card" aria-label={title}>
            <h3>{title}</h3>
            {children}
        </section>
    );
}

/** The buttons and small print under a price. */
function PriceFooter({ onNavigate }: { onNavigate: () => void }) {
    const t = useTranslations("chat");
    return (
        <>
            <div className="clc-actions clc-even">
                <ActionLinks actions={["demo", "pricing"]} onNavigate={onNavigate} />
            </div>
            <p className="clc-note">{t("quote.note")}</p>
        </>
    );
}

function useQuoteText() {
    const t = useTranslations("chat");
    const format = useFormatter();
    const planName = (q: ChatQuote) => q.plan.charAt(0).toUpperCase() + q.plan.slice(1);
    return {
        planName,
        euro: (n: number) => format.number(n, { style: "currency", currency: "EUR", maximumFractionDigits: 0 }),
        line: (q: ChatQuote, l: ChatQuote["lines"][number]) => (l.kind === "plan" ? t("quote.plan", { plan: planName(q) }) : l.kind === "kyc" ? t("quote.kyc") : t(`quote.${l.kind}`, { count: l.count })),
    };
}

/** One setup, priced line by line. */
function PriceCard({ quote, onNavigate }: { quote: ChatQuote; onNavigate: () => void }) {
    const t = useTranslations("chat");
    const text = useQuoteText();
    return (
        <Card title={t("quote.label")}>
            <dl className="clc-lines">
                {quote.lines.map((l) => (
                    <div key={l.kind}>
                        <dt>{text.line(quote, l)}</dt>
                        <dd>{text.euro(l.amount)}</dd>
                    </div>
                ))}
                <div className="clc-total">
                    <dt>{t("quote.total")}</dt>
                    <dd>{text.euro(quote.total)}</dd>
                </div>
            </dl>
            <PriceFooter onNavigate={onNavigate} />
        </Card>
    );
}

/** The packages side by side. With add-ons in the setup, the cheapest is marked; on a tie, the larger package. */
function CompareCard({ quotes, onNavigate }: { quotes: ChatQuote[]; onNavigate: () => void }) {
    const t = useTranslations("chat");
    const text = useQuoteText();
    const lowest = Math.min(...quotes.map((q) => q.total));
    const best = quotes.some((q) => q.lines.length > 1) ? quotes.filter((q) => q.total === lowest).pop() : undefined;
    return (
        <Card title={t("compare.label")}>
            <ul className="clc-compare">
                {quotes.map((q) => (
                    <li key={q.plan} className={q === best ? "clc-best" : undefined}>
                        <span className="clc-plan">
                            <strong>{text.planName(q)}</strong>
                            <span>{t("compare.users", { count: q.users })}</span>
                            {q.lines.slice(1).map((l) => (
                                <span key={l.kind}>+ {text.line(q, l)}</span>
                            ))}
                            {q === best && <em>{t("compare.best")}</em>}
                        </span>
                        <span className="clc-price">{t("compare.price", { price: text.euro(q.total) })}</span>
                    </li>
                ))}
            </ul>
            <PriceFooter onNavigate={onNavigate} />
        </Card>
    );
}

function IntegrationsCard({ slugs, onNavigate }: { slugs: readonly ChatIntegration[]; onNavigate: () => void }) {
    const t = useTranslations("chat");
    const text = useIntegrationText();
    return (
        <Card title={t("integrations.label")}>
            <ul className="clc-partners">
                {INTEGRATIONS.filter((i) => slugs.some((s) => s === i.slug)).map((i) => (
                    <li key={i.slug}>
                        <Link href={i.href} onClick={onNavigate}>
                            <span className="clc-mono">{i.mono}</span>
                            <span className="clc-partner">
                                <strong>{i.name}</strong>
                                <span>{text.category(i.slug)}</span>
                            </span>
                            <Icon name="out" size={15} />
                        </Link>
                    </li>
                ))}
            </ul>
            <Link className="clc-more" href={INTEGRATIONS_INDEX_HREF} onClick={onNavigate}>
                {t("integrations.all")}
                <Icon name="out" size={14} />
            </Link>
        </Card>
    );
}

/* ---------------------------------------------------------------- the answer */

/** The visible name of a site page, for the "Read more" link. */
function usePageName() {
    const t = useTranslations("chat");
    const links = useTranslations("common.links");
    return (url: string): string => {
        const route = (Object.entries(ROUTES) as [string, string][]).find(([, href]) => href === url)?.[0];
        if (route) return t("readMoreOn", { page: links(route as LinkKey) });
        const integration = INTEGRATIONS.find((i) => i.href === url);
        if (integration) return t("readMoreOn", { page: integration.name });
        return url.startsWith("/blogs/") ? t("readArticle") : t("readMore");
    };
}

type ReplyProps = {
    reply: ChatReply;
    /** Shown word by word; the cards and buttons come when the text is done. */
    writing: boolean;
    onStep: () => void;
    onWritten: () => void;
    onNavigate: () => void;
};

/** One point: its label and text, from "**Label**: text" (or all text when it has no label). */
function Point({ point }: { point: string }) {
    const k = keyword(point);
    return k ? (
        <>
            <strong>{k.key}</strong>
            <span className="clc-sep">: </span>
            <Rich text={k.rest} />
        </>
    ) : (
        <Rich text={point} />
    );
}

/** The answer's points in the layout the AI picked: highlights (ticks), steps (numbers) or options (a card). */
function Points({ points, layout }: { points: string[]; layout?: ChatLayout }) {
    if (layout === "options") {
        return (
            <dl className="clc-options">
                {points.map((p, i) => {
                    const k = keyword(p);
                    return (
                        <div key={i}>
                            <dt>{k ? k.key : <Rich text={p} />}</dt>
                            {k && (
                                <dd>
                                    <Rich text={k.rest} />
                                </dd>
                            )}
                        </div>
                    );
                })}
            </dl>
        );
    }
    if (layout === "steps") {
        return (
            <ol className="clc-steps">
                {points.map((p, i) => (
                    <li key={i}>
                        <span className="clc-step-no" aria-hidden="true">
                            {i + 1}
                        </span>
                        <p>
                            <Point point={p} />
                        </p>
                    </li>
                ))}
            </ol>
        );
    }
    return (
        <ul className="clc-highlights">
            {points.map((p, i) => (
                <li key={i}>
                    <span className="clc-tick" aria-hidden="true">
                        <Icon name="check" size={11} />
                    </span>
                    <p>
                        <Point point={p} />
                    </p>
                </li>
            ))}
        </ul>
    );
}

export function AssistantReply({ reply, writing, onStep, onWritten, onNavigate }: ReplyProps) {
    const pageName = usePageName();
    const texts = [reply.answer, ...reply.points, reply.closing];
    const lengths = texts.map((x) => wordsIn(x).length);
    const written = useWriting(sum(lengths), writing, onStep, onWritten);
    const shown = texts.map((x, i) => firstWords(x, Math.max(0, written - sum(lengths.slice(0, i)))));
    const answer = shown[0];
    const points = shown.slice(1, -1).filter(Boolean);
    const closing = shown[shown.length - 1];
    // The price cards have their own demo and pricing buttons.
    const actions = reply.quotes.length ? reply.actions.filter((a) => a !== "demo" && a !== "pricing") : reply.actions;

    // One clear next step: "Read more" only when there is no button under the answer.
    const link = actions.length === 0 ? reply.link : undefined;

    return (
        <div className="clc-reply">
            <Mark size={28} tint />
            <div className="clc-reply-body">
                {answer && (
                    // One sentence per line (the proofreading stage puts each on its own line).
                    <div className="clc-answer">
                        {answer
                            .split("\n")
                            .filter((line) => line.trim())
                            .map((line, i) => (
                                <p key={i}>
                                    <Rich text={line} />
                                </p>
                            ))}
                    </div>
                )}
                {points.length > 0 && <Points points={points} layout={reply.layout} />}
                {!writing && (
                    <>
                        {reply.quotes.length === 1 && <PriceCard quote={reply.quotes[0]} onNavigate={onNavigate} />}
                        {reply.quotes.length > 1 && <CompareCard quotes={reply.quotes} onNavigate={onNavigate} />}
                        {reply.integrations.length > 0 && <IntegrationsCard slugs={reply.integrations} onNavigate={onNavigate} />}
                    </>
                )}
                {closing && (
                    <p className="clc-closing">
                        <Rich text={closing} />
                    </p>
                )}
                {!writing && (
                    <>
                        {(actions.length > 0 || link) && (
                            <div className="clc-links">
                                <ActionLinks actions={actions} onNavigate={onNavigate} links />
                                {link && (
                                    <Link className="clc-link clc-link-quiet" href={link.url} onClick={onNavigate}>
                                        {pageName(link.url)}
                                        <Icon name="out" size={13} />
                                    </Link>
                                )}
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}

const NOTICES: Record<Notice, { icon: IconName; actions: ChatAction[] }> = {
    unavailable: { icon: "offline", actions: ["query", "email", "phone"] },
    limit: { icon: "hourglass", actions: ["demo", "email"] },
    tooFast: { icon: "hourglass", actions: [] },
    error: { icon: "wifiOff", actions: [] },
};

/** Offline, the daily limit, or a message that didn't get through. */
export function NoticeCard({ notice, onRetry, onNavigate }: { notice: Notice; onRetry?: () => void; onNavigate: () => void }) {
    const t = useTranslations("chat");
    return (
        <div role="status" className={`clc-notice clc-${notice === "tooFast" ? "limit" : notice}`}>
            <span className="clc-notice-icon">
                <Icon name={NOTICES[notice].icon} />
            </span>
            <div>
                <strong>{t(`notice.${notice}Title`)}</strong>
                <p>{t(`notice.${notice}Text`)}</p>
                <div className="clc-actions">
                    {onRetry && (
                        <button type="button" className="clc-btn clc-light" onClick={onRetry}>
                            <Icon name="retry" size={14} />
                            {t("notice.retry")}
                        </button>
                    )}
                    <ActionLinks actions={NOTICES[notice].actions} onNavigate={onNavigate} />
                </div>
            </div>
        </div>
    );
}
