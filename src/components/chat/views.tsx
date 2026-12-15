"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { useFormatter, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ROUTES } from "@/components/site/routes";
import { previewOf, titleOf, type Chat, type Msg } from "./chats";
import { Icon, Mark, type IconName } from "./icons";
import { AssistantReply, NoticeCard, QUERY_HREF } from "./reply";

/**
 * What the panel shows: one conversation that opens with Emmy's hello (and, while it is new, topics,
 * suggested questions and quick links), or the list of past chats.
 */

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

/* ---------------------------------------------------------------- message box */

export function QuestionBox({ id: givenId, placeholder, busy, focus, onSend }: { id?: string; placeholder: string; busy: boolean; focus: boolean; onSend: (question: string) => void }) {
    const t = useTranslations("chat");
    const ownId = useId();
    const id = givenId ?? ownId;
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
            onSubmit={(e) => {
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
                    <Icon name="up" size={17} />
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

/** Questions as rows in one card; tapping one asks it. */
function QuestionList({ label, questions, onAsk }: { label: string; questions: string[]; onAsk: (question: string) => void }) {
    return (
        <section className="clc-qcard">
            <h3 className="clc-label">{label}</h3>
            <ul>
                {questions.map((q) => (
                    <li key={q}>
                        <button type="button" onClick={() => onAsk(q)}>
                            <span>{q}</span>
                            <Icon name="next" size={15} />
                        </button>
                    </li>
                ))}
            </ul>
        </section>
    );
}

/** "Hi, I'm Emmy 💎" in the serif, with the name in green. */
function Hello({ withIntro }: { withIntro: boolean }) {
    const t = useTranslations("chat");
    return (
        <div className="clc-hello">
            <h2>
                {t.rich("home.hi", { name: (chunks) => <em>{chunks}</em> })}{" "}
                <span className="clc-gem" aria-hidden="true">
                    💎
                </span>
            </h2>
            {withIntro && <p>{t("home.intro")}</p>}
        </div>
    );
}

/* ---------------------------------------------------------------- a new chat */

type WelcomeProps = { pathname: string; recent: Chat[]; inputId: string; onAsk: (question: string) => void; onOpenChat: (id: string) => void; onNavigate: () => void };

function Welcome({ pathname, recent, inputId, onAsk, onOpenChat, onNavigate }: WelcomeProps) {
    const t = useTranslations("chat");
    const ago = useAgo();
    const [topic, setTopic] = useState<Topic | null>(topicOf(pathname) ?? null);
    const questions = topic ? (t.raw(`explore.topics.${topic}.questions`) as string[]).slice(0, 3) : (t.raw("home.popular") as string[]);
    return (
        <div className="clc-welcome">
            <div className="clc-topics" role="group" aria-label={t("explore.title")}>
                {TOPICS.map((x) => (
                    <button key={x} type="button" aria-pressed={topic === x} className="clc-topic" onClick={() => setTopic(topic === x ? null : x)}>
                        <Icon name={TOPIC_ICONS[x]} size={14} />
                        {t(`explore.topics.${x}.label`)}
                    </button>
                ))}
            </div>

            <QuestionList label={topic ? t(`explore.topics.${topic}.label`) : t("home.popularLabel")} questions={questions} onAsk={onAsk} />

            <div className="clc-quick">
                <button type="button" className="clc-quick-item" onClick={() => onAsk(t("home.findPackageQuestion"))}>
                    {t("home.quick.findPackage")}
                </button>
                <Link className="clc-quick-item" href={QUERY_HREF} onClick={onNavigate}>
                    {t("home.quick.team")}
                    <Icon name="out" size={12} />
                </Link>
                <Link className="clc-quick-item clc-quick-main" href={ROUTES.demo} onClick={onNavigate}>
                    {t("home.quick.demo")}
                    <Icon name="out" size={12} />
                </Link>
            </div>

            {recent.length === 0 && (
                // No chats yet: an invitation that points to the message box (and focuses it).
                <label htmlFor={inputId} className="clc-invite">
                    <span className="clc-invite-ic">
                        <Icon name="chats" size={16} />
                    </span>
                    <span className="clc-continue-text">
                        <strong>{t("chats.emptyTitle")}</strong>
                        <span className="clc-muted">{t("home.invite")}</span>
                    </span>
                    <span className="clc-invite-arrow">
                        <Icon name="down" size={16} />
                    </span>
                </label>
            )}
            {recent.length > 0 && (
                // Desktop: the latest chat, as before.
                <button type="button" className="clc-continue clc-desk-only" onClick={() => onOpenChat(recent[0].id)}>
                    <span className="clc-continue-text">
                        <span className="clc-label">{t("home.continueLabel")}</span>
                        <strong>{titleOf(recent[0])}</strong>
                        <span className="clc-muted">{[ago(recent[0].updated), previewOf(recent[0])].filter(Boolean).join(" · ")}</span>
                    </span>
                    <Icon name="next" size={15} />
                </button>
            )}
            {recent.length > 0 && (
                // Phones (full screen, more room): up to four recent chats.
                <section className="clc-qcard clc-recent clc-phone-only">
                    <h3 className="clc-label">{t("home.recentLabel")}</h3>
                    <ul>
                        {recent.map((c) => (
                            <li key={c.id}>
                                <button type="button" onClick={() => onOpenChat(c.id)}>
                                    <span className="clc-recent-text">
                                        <strong>{titleOf(c)}</strong>
                                        <span className="clc-muted">{[ago(c.updated), previewOf(c)].filter(Boolean).join(" · ")}</span>
                                    </span>
                                    <Icon name="next" size={15} />
                                </button>
                            </li>
                        ))}
                    </ul>
                </section>
            )}
        </div>
    );
}

/* ---------------------------------------------------------------- past chats */

type HistoryProps = { chats: Chat[]; confirming: string | null; onConfirm: (id: string | null) => void; onDelete: (id: string) => void; onOpenChat: (id: string) => void; onNew: () => void };

export function HistoryView({ chats, confirming, onConfirm, onDelete, onOpenChat, onNew }: HistoryProps) {
    const t = useTranslations("chat");
    const ago = useAgo();
    return (
        <div className="clc-scroll clc-history">
            {chats.length === 0 ? (
                <div className="clc-empty">
                    <span className="clc-empty-ic">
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
                                <span className="clc-confirm-text">
                                    <strong>{titleOf(c)}</strong>
                                    <span className="clc-muted">{t("chats.deleteConfirm")}</span>
                                </span>
                                <span className="clc-confirm-acts">
                                    <button type="button" className="clc-link" onClick={() => onConfirm(null)} autoFocus>
                                        {t("chats.cancel")}
                                    </button>
                                    <button type="button" className="clc-link clc-danger" onClick={() => onDelete(c.id)}>
                                        <Icon name="trash" size={14} />
                                        {t("chats.delete")}
                                    </button>
                                </span>
                            </li>
                        ) : (
                            <li key={c.id}>
                                <button type="button" className="clc-chat" onClick={() => onOpenChat(c.id)}>
                                    <span className="clc-chat-top">
                                        <strong>{titleOf(c)}</strong>
                                        <time dateTime={new Date(c.updated).toISOString()}>{ago(c.updated)}</time>
                                    </span>
                                    <span className="clc-muted">{previewOf(c)}</span>
                                </button>
                                <button type="button" className="clc-round clc-bin" onClick={() => onConfirm(c.id)} aria-label={`${t("chats.delete")}: ${titleOf(c)}`}>
                                    <Icon name="trash" size={15} />
                                </button>
                            </li>
                        ),
                    )}
                </ul>
            )}
        </div>
    );
}

/* ---------------------------------------------------------------- conversation */

type ConversationProps = {
    pathname: string;
    messages: Msg[];
    /** The latest chats, newest first, offered on a new chat's welcome. */
    recent: Chat[];
    busy: boolean;
    writing: string | null;
    onWritten: () => void;
    onAsk: (question: string) => void;
    onOpenChat: (id: string) => void;
    onRetry: (noticeId: string, question: string) => void;
    onNavigate: () => void;
    /** Whether the hello has scrolled out of sight, so the header can show Emmy's name instead. */
    onHelloHidden: (hidden: boolean) => void;
};

export function Conversation({ pathname, messages, recent, busy, writing, onWritten, onAsk, onOpenChat, onRetry, onNavigate, onHelloHidden }: ConversationProps) {
    const t = useTranslations("chat");
    const inputId = useId();
    const thread = useRef<HTMLDivElement>(null);
    const hello = useRef<HTMLDivElement>(null);
    const question = useRef<HTMLDivElement>(null);
    const follow = useRef(true);

    // Follows the answer down until its question reaches the top, so a long answer is read from its start.
    const [place] = useState(() => () => {
        const el = thread.current;
        if (!el || !follow.current) return;
        // A new chat opens at its hello.
        if (!el.querySelector(".clc-me")) {
            el.scrollTop = 0;
            return;
        }
        const bottom = el.scrollHeight - el.clientHeight;
        el.scrollTop = question.current ? Math.min(bottom, question.current.offsetTop - 16) : bottom;
    });
    // A new message follows again, even if the visitor had scrolled away.
    useEffect(() => {
        follow.current = true;
        place();
    }, [messages.length, busy, place]);

    // The header shows Emmy's name once the hello has scrolled away.
    useEffect(() => {
        const el = hello.current;
        if (!el || !thread.current) return;
        const io = new IntersectionObserver(([e]) => onHelloHidden(!e.isIntersecting), { root: thread.current, threshold: 0.1 });
        io.observe(el);
        return () => {
            io.disconnect();
            onHelloHidden(false);
        };
    }, [onHelloHidden]);

    const release = () => {
        follow.current = false;
    };
    const lastQuestion = messages.map((m) => m.role).lastIndexOf("user");
    const fresh = messages.length === 0;

    return (
        <>
            <div ref={thread} className="clc-scroll clc-thread" role="log" aria-live="off" aria-label={t("conversation")} tabIndex={0} onWheel={release} onTouchMove={release} onKeyDown={release}>
                <div ref={hello} className={fresh ? "clc-start" : undefined}>
                    <Hello withIntro={fresh} />
                    {fresh && <Welcome pathname={pathname} recent={recent} inputId={inputId} onAsk={onAsk} onOpenChat={onOpenChat} onNavigate={onNavigate} />}
                </div>
                {messages.map((m, i) =>
                    m.role === "user" ? (
                        <div key={m.id} ref={i === lastQuestion ? question : undefined} className="clc-me">
                            <p>{m.text}</p>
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
                        <span className="clc-typing" aria-hidden="true">
                            <span />
                            <span />
                            <span />
                        </span>
                        <span className="clc-sr-only">{t("typing")}</span>
                    </div>
                )}
            </div>
            <div className="clc-foot">
                {!fresh && (
                    <div className="clc-chips clc-next">
                        <button type="button" className="clc-chip" disabled={busy} onClick={() => onAsk(t("home.findPackageQuestion"))}>
                            {t("home.quick.findPackage")}
                        </button>
                        <Link className="clc-chip clc-chip-go" href={ROUTES.pricing} onClick={onNavigate}>
                            {t("actions.pricing")}
                            <Icon name="out" size={13} />
                        </Link>
                        <Link className="clc-chip clc-chip-go" href={ROUTES.demo} onClick={onNavigate}>
                            {t("actions.demo")}
                            <Icon name="out" size={13} />
                        </Link>
                    </div>
                )}
                <QuestionBox id={inputId} placeholder={fresh ? t("home.placeholder") : t("placeholder")} busy={busy} focus onSend={onAsk} />
                <p className="clc-disclaimer">{t("disclaimer")}</p>
            </div>
        </>
    );
}
