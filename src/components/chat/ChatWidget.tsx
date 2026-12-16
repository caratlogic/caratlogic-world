"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useLocale, useTranslations } from "next-intl";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { usePathname } from "@/i18n/navigation";
import type { ChatLocale, ChatResponseBody, ChatStatusBody, ChatTurn } from "@/lib/chat/contract";
import { CHATS_KEY, historyOf, newId, readChats, saveChats, spokenText, updateChat, type Chat, type Msg } from "./chats";
import { Icon, Mark } from "./icons";
import { NoticeCard } from "./reply";
import { Conversation, Hello, HistoryView, TOPICS, topicOf } from "./views";
import "./chat.css";

/**
 * The CaratLogic Assistant: a launcher at the bottom right of every page and a chat panel (a card on
 * desktop, the whole screen on phones): one conversation that opens with Emmy's hello, and past chats behind
 * the history button. The launcher opens to "Ask Emmy" now and then. Answers come from /api/chat. There are no forms in the chat: demos and questions for the team are buttons to the contact
 * page. When the chat isn't configured, the panel offers the contact options instead.
 */

type View = "chat" | "history";
/**
 * The launcher's "Ask Emmy" cycle: first shown after FIRST_PEEK, held PEEK_HOLD (long enough to read the question
 * above it), then again after 5 to 7 seconds. Each time, a different standard question appears over the launcher.
 */
const FIRST_PEEK = 2500;
const PEEK_HOLD = 4200;
/** The visitor closed the questions: none for the rest of the visit (the launcher still opens to "Ask Emmy"). */
const TEASERS_OFF_KEY = "cl-chat-teasers-off";
const peekGap = () => 5000 + Math.random() * 2000;
const isPhone = () => window.matchMedia("(max-width: 640px)").matches;

export function ChatWidget() {
    const t = useTranslations("chat");
    const locale = useLocale() as ChatLocale;
    const pathname = usePathname();
    const reduce = useReducedMotion();

    const [status, setStatus] = useState<ChatStatusBody | null>(null);
    const [open, setOpen] = useState(false);
    const [peek, setPeek] = useState(false);
    /** Which standard question shows over the launcher this time. */
    const [tip, setTip] = useState(-1);
    // Nothing shows before the first "Ask Emmy" peek, so reading this on the client can't change the first render.
    const [teasersOff, setTeasersOff] = useState(() => {
        try {
            return typeof window !== "undefined" && sessionStorage.getItem(TEASERS_OFF_KEY) === "1";
        } catch {
            return false;
        }
    });
    const [view, setView] = useState<View>("chat");
    const [chats, setChats] = useState<Chat[]>([]);
    /** The open conversation; null is a new one that has no question yet. */
    const [activeId, setActiveId] = useState<string | null>(null);
    /** Conversations waiting for an answer. */
    const [waiting, setWaiting] = useState<string[]>([]);
    const [writing, setWriting] = useState<string | null>(null);
    const [spoken, setSpoken] = useState("");
    const [confirming, setConfirming] = useState<string | null>(null);

    const loaded = useRef(false);
    const launcher = useRef<HTMLButtonElement>(null);
    const panel = useRef<HTMLElement>(null);

    // Whether to show the chat at all, and whether it can answer. Nothing shows until this is known.
    useEffect(() => {
        let active = true;
        fetch("/api/chat/status", { cache: "no-store" })
            .then((r) => (r.ok ? (r.json() as Promise<ChatStatusBody>) : { enabled: true, available: false }))
            .catch(() => ({ enabled: true, available: false }))
            .then((s) => active && setStatus(s));
        return () => {
            active = false;
        };
    }, []);

    // The standard questions (the topics' and the popular ones, each once), those about this page's topic first.
    const teasers = useMemo(() => {
        const first = topicOf(pathname);
        const topics = first ? [first, ...TOPICS.filter((x) => x !== first)] : TOPICS;
        const all = [...(first ? [] : (t.raw("home.popular") as string[])), ...topics.flatMap((x) => t.raw(`explore.topics.${x}.questions`) as string[])];
        return [...new Set(all)];
    }, [pathname, t]);

    // "Ask Emmy": the launcher opens for a moment, closes, and opens again a few seconds later, while the chat is closed.
    useEffect(() => {
        if (!status?.enabled || open || reduce) return;
        let timer: ReturnType<typeof setTimeout>;
        const show = () => {
            setTip((i) => i + 1);
            setPeek(true);
            timer = setTimeout(hide, PEEK_HOLD);
        };
        const hide = () => {
            setPeek(false);
            timer = setTimeout(show, peekGap());
        };
        timer = setTimeout(show, FIRST_PEEK);
        return () => {
            clearTimeout(timer);
            setPeek(false);
        };
    }, [status, open, reduce]);

    useEffect(() => {
        if (loaded.current) saveChats(chats);
    }, [chats]);

    // The same conversations in every tab of the site.
    useEffect(() => {
        const onStorage = (e: StorageEvent) => {
            if (e.key === CHATS_KEY && loaded.current) setChats(readChats());
        };
        window.addEventListener("storage", onStorage);
        return () => window.removeEventListener("storage", onStorage);
    }, []);

    const stopTeasers = () => {
        setTeasersOff(true);
        try {
            sessionStorage.setItem(TEASERS_OFF_KEY, "1");
        } catch {
            /* shown again on the next page */
        }
    };

    const openPanel = () => {
        if (!loaded.current) {
            loaded.current = true;
            setChats(readChats());
        }
        setOpen(true);
    };

    const closePanel = useCallback(() => {
        setOpen(false);
        setWriting(null);
        requestAnimationFrame(() => launcher.current?.focus({ preventScroll: true }));
    }, []);

    /** Following a link inside the chat: on phones the panel covers the page, so it closes. */
    const onNavigate = useCallback(() => {
        if (isPhone()) setOpen(false);
    }, []);

    // Escape closes; on phones the page behind the full-screen panel doesn't scroll.
    useEffect(() => {
        if (!open) return;
        const onKey = (e: globalThis.KeyboardEvent) => {
            if (e.key === "Escape" && !e.defaultPrevented) closePanel();
        };
        window.addEventListener("keydown", onKey);
        panel.current?.focus({ preventScroll: true });
        const phone = isPhone();
        const overflow = document.body.style.overflow;
        if (phone) document.body.style.overflow = "hidden";
        return () => {
            window.removeEventListener("keydown", onKey);
            if (phone) document.body.style.overflow = overflow;
        };
    }, [open, closePanel]);

    const showHistory = () => {
        setView("history");
        setWriting(null);
        setConfirming(null);
    };
    const openChat = (id: string | null) => {
        setActiveId(id);
        setView("chat");
        setWriting(null);
        setConfirming(null);
    };

    const ask = async (chatId: string, question: string, history: ChatTurn[]) => {
        setWaiting((w) => [...w, chatId]);
        let next: Msg;
        try {
            const res = await fetch("/api/chat", {
                method: "POST",
                headers: { "content-type": "application/json" },
                body: JSON.stringify({ message: question, locale, history, page: pathname }),
            });
            const data = (await res.json().catch(() => ({ ok: false, reason: "unavailable" }))) as ChatResponseBody;
            next = data.ok
                ? { id: newId(), role: "assistant", reply: data.reply }
                : { id: newId(), role: "notice", notice: data.reason === "invalid" ? "error" : data.reason, retry: data.reason === "limit" ? undefined : question };
        } catch {
            next = { id: newId(), role: "notice", notice: "error", retry: question };
        }
        if (next.role === "assistant") {
            setSpoken(spokenText(next.reply));
            setWriting(reduce ? null : next.id);
        }
        setChats((c) => updateChat(c, chatId, (m) => [...m, next]));
        setWaiting((w) => w.filter((id) => id !== chatId));
    };

    const active = chats.find((c) => c.id === activeId);

    /** Asks in the given conversation, or starts a new one. */
    const send = (question: string, chat?: Chat) => {
        if (chat && waiting.includes(chat.id)) return;
        const message: Msg = { id: newId(), role: "user", text: question };
        const id = chat?.id ?? newId();
        setChats((c) => (chat ? updateChat(c, id, (m) => [...m, message]) : [{ id, updated: Date.now(), messages: [message] }, ...c]));
        openChat(id);
        void ask(id, question, historyOf(chat?.messages ?? []));
    };

    /** Asks a failed question again; its notice is removed. */
    const retry = (noticeId: string, question: string) => {
        if (!active || waiting.includes(active.id)) return;
        const rest = active.messages.filter((m) => m.id !== noticeId);
        setChats((c) => updateChat(c, active.id, () => rest));
        void ask(active.id, question, historyOf(rest.slice(0, rest.map((m) => m.role).lastIndexOf("user"))));
    };

    const onWritten = useCallback(() => setWriting(null), []);

    if (!status?.enabled) return null;

    const teaser = peek && !teasersOff && status.available && teasers.length ? teasers[Math.max(0, tip) % teasers.length] : null;
    /** A standard question tapped over the launcher: the chat opens and asks it. */
    const askTeaser = (question: string) => {
        openPanel();
        send(question);
    };

    const fade = { initial: { opacity: 0, y: reduce ? 0 : 4 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.2, ease: [0.2, 0, 0, 1] as const } };
    const history = view === "history";
    /** A new chat: the top shows the big hello, fixed above the welcome; otherwise the compact bar with Emmy's name. */
    const fresh = status.available && !history && !active;

    const header = (
        <header className={`clc-head${fresh ? " clc-tall" : " clc-named"}`}>
            <div className="clc-head-row">
            {history ? (
                <button type="button" className="clc-round" onClick={() => openChat(activeId)} aria-label={t("back")} title={t("back")}>
                    <Icon name="back" size={17} />
                </button>
            ) : (
                <>
                    {active && status.available && (
                        <button type="button" className="clc-round clc-home" onClick={() => openChat(null)} aria-label={t("tabs.home")} title={t("tabs.home")}>
                            <Icon name="back" size={17} />
                        </button>
                    )}
                <span className="clc-avatar">
                    <Mark size={40} />
                    {status.available && <span className="clc-online" aria-hidden="true" />}
                </span>
                </>
            )}
            <span className="clc-name">
                <h2>{history ? t("chats.title") : t("title")}</h2>
                {!history && <span>{t("subtitle")}</span>}
            </span>
            {status.available && !history && (
                <button type="button" className="clc-round" onClick={showHistory} aria-label={t("chats.title")} title={t("chats.title")}>
                    <Icon name="chats" size={17} />
                </button>
            )}
            {status.available && history && (
                <button type="button" className="clc-round" onClick={() => openChat(null)} aria-label={t("newChat")} title={t("newChat")}>
                    <Icon name="plus" size={17} />
                </button>
            )}
            <button type="button" className="clc-round" onClick={closePanel} aria-label={t("close")} title={t("close")}>
                <Icon name="close" size={16} />
            </button>
            </div>
            {fresh && <Hello />}
        </header>
    );

    let body: ReactNode;
    if (!status.available) {
        body = (
            <div className="clc-pad">
                <NoticeCard notice="unavailable" onNavigate={onNavigate} />
            </div>
        );
    } else if (history) {
        body = (
            <motion.div key="history" className="clc-view" {...fade}>
                <HistoryView chats={chats} confirming={confirming} onConfirm={setConfirming} onDelete={(id) => setChats((c) => c.filter((x) => x.id !== id))} onOpenChat={openChat} onNew={() => openChat(null)} />
            </motion.div>
        );
    } else {
        body = (
            <motion.div key={`chat-${activeId}`} className="clc-view" {...fade}>
                <Conversation
                    pathname={pathname}
                    messages={active?.messages ?? []}
                    recent={chats.slice(0, 4)}
                    busy={!!active && waiting.includes(active.id)}
                    writing={writing}
                    onWritten={onWritten}
                    onAsk={(q) => send(q, active)}
                    onOpenChat={openChat}
                    onRetry={retry}
                    onNavigate={onNavigate}
                />
            </motion.div>
        );
    }

    return (
        <div className="clc">
            <span className="clc-sr-only" aria-live="polite">
                {open ? spoken : ""}
            </span>
            <AnimatePresence>
                {open && (
                    <motion.section
                        key="panel"
                        ref={panel}
                        id="cl-chat-panel"
                        className={`clc-panel${status.available ? "" : " clc-compact"}`}
                        role="dialog"
                        aria-label={t("title")}
                        tabIndex={-1}
                        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: reduce ? 0.12 : 0.24, ease: [0.16, 1, 0.3, 1] } }}
                        exit={reduce ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98, transition: { duration: 0.16, ease: [0.3, 0, 1, 1] } }}
                    >
                        {header}
                        {body}
                    </motion.section>
                )}
            </AnimatePresence>

            {!open && (
                <div className={`clc-launcher${pathname === "/" ? " clc-raise" : ""}`}>
                    <AnimatePresence mode="wait">
                        {teaser && (
                            // A standard question, a different one each time "Ask Emmy" opens; tapping it asks it.
                            <motion.div
                                key={tip}
                                className="clc-greeting"
                                initial={{ opacity: 0, y: reduce ? 0 : 8, scale: reduce ? 1 : 0.97 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: reduce ? 0 : 4 }}
                                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                            >
                                <button type="button" className="clc-greeting-text" onClick={() => askTeaser(teaser)}>
                                    <Mark size={26} tint />
                                    {teaser}
                                </button>
                                <button type="button" className="clc-round" onClick={stopTeasers} aria-label={t("greetingClose")}>
                                    <Icon name="close" size={13} />
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                    <button ref={launcher} type="button" className={`clc-launcher-btn${peek ? " clc-peek" : ""}`} onClick={openPanel} aria-label={t("open")} aria-expanded={false}>
                        <Mark size={36} />
                        <span className="clc-launcher-label">{t("launcher")}</span>
                    </button>
                </div>
            )}
        </div>
    );
}
