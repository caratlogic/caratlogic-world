"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { useFormatter, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ROUTES } from "@/components/site/routes";
import { INTEGRATIONS_INDEX_HREF } from "@/components/site/integrations";
import { previewOf, titleOf, type Chat, type Msg } from "./chats";
import { Icon, Mark, type IconName } from "./icons";
import { AssistantReply, NoticeCard, QUERY_HREF } from "./reply";

/** The screens inside the panel: Home, Chats, Explore and the conversation. */

const MAX_CHARS = 500;

const TOPICS = ["inventory", "kyc", "pricing", "integrations", "start"] as const;
type Topic = (typeof TOPICS)[number];
const TOPIC_ICONS: Record<Topic, IconName> = { inventory: "gem", kyc: "shield", pricing: "pricing", integrations: "integrations", start: "start" };

/** The topic of the page the visitor is on, so the first questions they see are about it. */
function topicOf(pathname: string): Topic | undefined {
    if (pathname.startsWith("/pricing")) return "pricing";
    if (pathname.startsWith("/integrations")) return "integrations";
    if (pathname.startsWith("/kyc") || pathname.startsWith("/features/kyc")) return "kyc";
    if (pathname.startsWith("/inventory") || pathname.startsWith("/features")) return "inventory";
    return undefined;
}

/** "2m ago" for the last week, then the date. */
function useAgo() {
    const format = useFormatter();
    const [now] = useState(() => Date.now());
    return (time: number) => (now - time < 7 * 86_400_000 ? format.relativeTime(Math.min(time, now), { now, style: "narrow" }) : format.dateTime(time, { day: "numeric", month: "short" }));
}

/* ---------------------------------------------------------------- question box */

export function QuestionBox({ placeholder, busy, focus, onSend }: { placeholder: string; busy: boolean; focus: boolean; onSend: (question: string) => void }) {
    const t = useTranslations("chat");
    const id = useId();
    const [draft, setDraft] = useState("");
    const [tooLong, setTooLong] = useState(false);
    const input = useRef<HTMLTextAreaElement>(null);
    const blocked = busy || !draft.trim();

    // Not on touch screens, where it would open the keyboard over the chat.
    useEffect(() => {
        if (focus && window.matchMedia("(pointer: fine)").matches) input.current?.focus({ preventScroll: true });
    }, [focus]);

    const send = () => {
        if (blocked) return;
        if (draft.trim().length > MAX_CHARS) return setTooLong(true);
        onSend(draft.trim());
        setDraft("");
        if (input.current) input.current.style.height = "auto";
    };

    return (
        <form
            className="clc-box"
            onSubmit={(e: FormEvent) => {
                e.preventDefault();
                send();
            }}
        >
            <div className="clc-box-row">
                <label htmlFor={id} className="clc-sr-only">
                    {t("inputLabel")}
                </label>
                <textarea
                    id={id}
                    ref={input}
                    rows={1}
                    value={draft}
                    maxLength={MAX_CHARS + 50}
                    placeholder={placeholder}
                    onChange={(e) => {
                        setDraft(e.target.value);
                        if (tooLong && e.target.value.trim().length <= MAX_CHARS) setTooLong(false);
                        e.target.style.height = "auto";
                        e.target.style.height = `${Math.min(e.target.scrollHeight, 120)}px`;
                    }}
                    onKeyDown={(e: KeyboardEvent<HTMLTextAreaElement>) => {
                        if (e.key !== "Enter" || e.shiftKey || e.nativeEvent.isComposing) return;
                        e.preventDefault();
                        send();
                    }}
                />
                <button type="submit" className="clc-send" aria-label={t("send")} disabled={blocked}>
                    <Icon name="up" />
                </button>
            </div>
            {tooLong && (
                <span role="alert" className="clc-too-long">
                    {t("tooLong", { max: MAX_CHARS })}
                </span>
            )}
        </form>
    );
}

/** A list of questions; tapping one asks it. */
function Questions({ questions, onAsk }: { questions: string[]; onAsk: (question: string) => void }) {
    return (
        <ul className="clc-list">
            {questions.map((q) => (
                <li key={q}>
                    <button type="button" onClick={() => onAsk(q)}>
                        <span>{q}</span>
                        <Icon name="next" size={15} />
                    </button>
                </li>
            ))}
        </ul>
    );
}

/* ---------------------------------------------------------------- Home */

type HomeProps = { pathname: string; last?: Chat; onAsk: (question: string) => void; onOpenChat: (id: string) => void; onNavigate: () => void; onClose: () => void };

export function HomeView({ pathname, last, onAsk, onOpenChat, onNavigate, onClose }: HomeProps) {
    const t = useTranslations("chat");
    const ago = useAgo();
    const topic = topicOf(pathname);
    const questions = topic ? (t.raw(`explore.topics.${topic}.questions`) as string[]).slice(0, 3) : (t.raw("home.popular") as string[]);
    const links = [
        { key: "demo", icon: "demo", href: ROUTES.demo },
        { key: "inventory", icon: "gem", href: ROUTES.inventory },
        { key: "kyc", icon: "shield", href: ROUTES.kyc },
        { key: "integrations", icon: "integrations", href: INTEGRATIONS_INDEX_HREF },
        { key: "team", icon: "mail", href: QUERY_HREF },
    ] as const;
    return (
        <div className="clc-scroll clc-home">
            <div className="clc-hero">
                <div className="clc-hero-top">
                    <Mark size={40} />
                    <button type="button" className="clc-round clc-on-green" onClick={onClose} aria-label={t("close")}>
                        <Icon name="close" size={16} />
                    </button>
                </div>
                <h2>{t("home.hello")}</h2>
                <QuestionBox placeholder={t("home.placeholder")} busy={false} focus={false} onSend={onAsk} />
            </div>
            <div className="clc-pad">
                <div className="clc-quick">
                    <button type="button" onClick={() => onAsk(t("home.findPackageQuestion"))}>
                        <Icon name="package" />
                        {t("home.quick.findPackage")}
                    </button>
                    {links.map((l) => (
                        <Link key={l.key} href={l.href} onClick={onNavigate}>
                            <Icon name={l.icon} />
                            {t(`home.quick.${l.key}`)}
                        </Link>
                    ))}
                </div>
                {last && (
                    <section>
                        <h3 className="clc-label">{t("home.continueLabel")}</h3>
                        <button type="button" className="clc-continue" onClick={() => onOpenChat(last.id)}>
                            <span>
                                <strong>{titleOf(last)}</strong>
                                <span>{[ago(last.updated), previewOf(last)].filter(Boolean).join(" · ")}</span>
                            </span>
                            <Icon name="next" size={15} />
                        </button>
                    </section>
                )}
                <section>
                    <h3 className="clc-label">{t("home.popularLabel")}</h3>
                    <Questions questions={questions} onAsk={onAsk} />
                </section>
            </div>
        </div>
    );
}

/* ---------------------------------------------------------------- Chats */

function ViewHeader({ title, onClose, children }: { title: string; onClose: () => void; children?: ReactNode }) {
    const t = useTranslations("chat");
    return (
        <header className="clc-head">
            <h2>{title}</h2>
            {children}
            <button type="button" className="clc-round" onClick={onClose} aria-label={t("close")}>
                <Icon name="close" size={16} />
            </button>
        </header>
    );
}

type ChatsProps = { chats: Chat[]; confirming: string | null; onConfirm: (id: string | null) => void; onDelete: (id: string) => void; onOpenChat: (id: string) => void; onNew: () => void; onClose: () => void };

export function ChatsView({ chats, confirming, onConfirm, onDelete, onOpenChat, onNew, onClose }: ChatsProps) {
    const t = useTranslations("chat");
    const ago = useAgo();
    return (
        <>
            <ViewHeader title={t("chats.title")} onClose={onClose}>
                <button type="button" className="clc-btn clc-green" onClick={onNew}>
                    <Icon name="plus" size={14} />
                    {t("chats.new")}
                </button>
            </ViewHeader>
            <div className="clc-scroll clc-pad">
                {chats.length === 0 ? (
                    <div className="clc-empty">
                        <span className="clc-notice-icon">
                            <Icon name="chats" />
                        </span>
                        <strong>{t("chats.emptyTitle")}</strong>
                        <p>{t("chats.emptyText")}</p>
                        <button type="button" className="clc-btn clc-green" onClick={onNew}>
                            {t("chats.emptyButton")}
                        </button>
                    </div>
                ) : (
                    <ul className="clc-chats">
                        {chats.map((c) =>
                            c.id === confirming ? (
                                <li key={c.id} className="clc-confirm">
                                    <strong>{titleOf(c)}</strong>
                                    <p>{t("chats.deleteConfirm")}</p>
                                    <div className="clc-actions">
                                        <button type="button" className="clc-btn clc-light" onClick={() => onConfirm(null)} autoFocus>
                                            {t("chats.cancel")}
                                        </button>
                                        <button type="button" className="clc-btn clc-red" onClick={() => onDelete(c.id)}>
                                            {t("chats.delete")}
                                        </button>
                                    </div>
                                </li>
                            ) : (
                                <li key={c.id}>
                                    <button type="button" className="clc-chat" onClick={() => onOpenChat(c.id)}>
                                        <span>
                                            <strong>{titleOf(c)}</strong>
                                            <time dateTime={new Date(c.updated).toISOString()}>{ago(c.updated)}</time>
                                        </span>
                                        <span>{previewOf(c)}</span>
                                    </button>
                                    <button type="button" className="clc-round clc-bin" onClick={() => onConfirm(c.id)} aria-label={`${t("chats.delete")}: ${titleOf(c)}`}>
                                        <Icon name="trash" size={16} />
                                    </button>
                                </li>
                            ),
                        )}
                    </ul>
                )}
            </div>
        </>
    );
}

/* ---------------------------------------------------------------- Explore */

export function ExploreView({ pathname, onAsk, onClose }: { pathname: string; onAsk: (question: string) => void; onClose: () => void }) {
    const t = useTranslations("chat");
    const id = useId();
    const [open, setOpen] = useState<Topic | null>(() => topicOf(pathname) ?? "inventory");
    const [search, setSearch] = useState("");
    const questionsOf = (topic: Topic) => t.raw(`explore.topics.${topic}.questions`) as string[];
    const words = search.toLowerCase().split(/\s+/).filter(Boolean);
    // A topic's name finds all its questions ("pricing").
    const found = words.length ? [...new Set(TOPICS.flatMap((topic) => questionsOf(topic).filter((q) => words.every((w) => `${q} ${t(`explore.topics.${topic}.label`)}`.toLowerCase().includes(w)))))] : [];

    return (
        <>
            <ViewHeader title={t("explore.title")} onClose={onClose} />
            <div className="clc-search">
                <Icon name="search" size={16} />
                <input type="search" value={search} maxLength={MAX_CHARS} onChange={(e) => setSearch(e.target.value)} placeholder={t("explore.search")} aria-label={t("explore.search")} />
            </div>
            <div className="clc-scroll clc-pad clc-topics">
                {words.length === 0 ? (
                    TOPICS.map((topic) => (
                        <section key={topic} className={`clc-topic${open === topic ? " clc-open" : ""}`}>
                            <button type="button" aria-expanded={open === topic} aria-controls={`${id}-${topic}`} onClick={() => setOpen(open === topic ? null : topic)}>
                                <Icon name={TOPIC_ICONS[topic]} />
                                <span>{t(`explore.topics.${topic}.label`)}</span>
                                <Icon name="down" size={16} />
                            </button>
                            <div id={`${id}-${topic}`} hidden={open !== topic}>
                                <Questions questions={questionsOf(topic)} onAsk={onAsk} />
                            </div>
                        </section>
                    ))
                ) : found.length ? (
                    <Questions questions={found} onAsk={onAsk} />
                ) : (
                    <div className="clc-empty">
                        <span className="clc-notice-icon">
                            <Icon name="search" />
                        </span>
                        <strong>{t("explore.noResults")}</strong>
                        <button type="button" className="clc-btn clc-green" onClick={() => onAsk(search.trim())}>
                            {t("explore.askInstead")}
                        </button>
                    </div>
                )}
            </div>
        </>
    );
}

/* ---------------------------------------------------------------- conversation */

type ConversationProps = { messages: Msg[]; busy: boolean; writing: string | null; onWritten: () => void; onAsk: (question: string) => void; onRetry: (noticeId: string, question: string) => void; onNavigate: () => void };

export function Conversation({ messages, busy, writing, onWritten, onAsk, onRetry, onNavigate }: ConversationProps) {
    const t = useTranslations("chat");
    const thread = useRef<HTMLDivElement>(null);
    const question = useRef<HTMLDivElement>(null);
    const follow = useRef(true);

    // Follows the answer down until its question reaches the top, so a long answer is read from its start.
    const [place] = useState(() => () => {
        const el = thread.current;
        if (!el || !follow.current) return;
        const bottom = el.scrollHeight - el.clientHeight;
        el.scrollTop = question.current ? Math.min(bottom, question.current.offsetTop - 14) : bottom;
    });
    // A new message follows again, even if the visitor had scrolled away.
    useEffect(() => {
        follow.current = true;
        place();
    }, [messages.length, busy, place]);

    const release = () => {
        follow.current = false;
    };
    const lastQuestion = messages.map((m) => m.role).lastIndexOf("user");

    return (
        <>
            <div ref={thread} className="clc-scroll clc-thread" role="log" aria-live="off" aria-label={t("conversation")} tabIndex={0} onWheel={release} onTouchMove={release} onKeyDown={release}>
                {messages.length === 0 && (
                    <section>
                        <h3 className="clc-label">{t("home.popularLabel")}</h3>
                        <Questions questions={t.raw("home.popular") as string[]} onAsk={onAsk} />
                    </section>
                )}
                {messages.map((m, i) =>
                    m.role === "user" ? (
                        <div key={m.id} ref={i === lastQuestion ? question : undefined} className="clc-question">
                            {m.text}
                        </div>
                    ) : m.role === "assistant" ? (
                        <AssistantReply key={m.id} reply={m.reply} writing={m.id === writing} onStep={place} onWritten={onWritten} onNavigate={onNavigate} />
                    ) : (
                        <NoticeCard key={m.id} notice={m.notice} onRetry={m.retry ? () => onRetry(m.id, m.retry!) : undefined} onNavigate={onNavigate} />
                    ),
                )}
                {busy && (
                    <div className="clc-reply" role="status">
                        <Mark size={28} tint />
                        <span className="clc-dots" aria-hidden="true">
                            <span />
                            <span />
                            <span />
                        </span>
                        <span className="clc-sr-only">{t("typing")}</span>
                    </div>
                )}
            </div>
            <div className="clc-foot">
                <div className="clc-shortcuts">
                    <button type="button" className="clc-chip" disabled={busy} onClick={() => onAsk(t("home.findPackageQuestion"))}>
                        {t("home.quick.findPackage")}
                    </button>
                    <Link className="clc-chip" href={ROUTES.pricing} onClick={onNavigate}>
                        {t("actions.pricing")}
                    </Link>
                    <Link className="clc-chip" href={ROUTES.demo} onClick={onNavigate}>
                        {t("actions.demo")}
                    </Link>
                </div>
                <QuestionBox placeholder={messages.length ? t("placeholder") : t("home.placeholder")} busy={busy} focus onSend={onAsk} />
                <p className="clc-disclaimer">{t("disclaimer")}</p>
            </div>
        </>
    );
}
