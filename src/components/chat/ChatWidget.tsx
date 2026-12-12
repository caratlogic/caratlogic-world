"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { useLocale, useTranslations } from "next-intl";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { usePathname } from "@/i18n/navigation";
import type { ChatLocale, ChatResponseBody, ChatStatusBody, ChatTurn } from "@/lib/chat/contract";
import { CHATS_KEY, historyOf, markGreeted, newId, readChats, saveChats, spokenText, updateChat, wasGreeted, type Chat, type Msg } from "./chats";
import { Icon, Mark, type IconName } from "./icons";
import { NoticeCard } from "./reply";
import { ChatsView, Conversation, ExploreView, HomeView } from "./views";
import "./chat.css";

/**
 * The Carat Logic Assistant: a launcher at the bottom right of every page and a chat panel (a card on
 * desktop, the whole screen on phones) with Home, Chats, Explore and the conversation. Answers come from
 * /api/chat. There are no forms in the chat: demos and questions for the team are buttons to the contact
 * page. When the chat isn't configured, the panel offers the contact options instead.
 */

type Tab = "home" | "chats" | "explore";
type View = Tab | "chat";
const TABS: Tab[] = ["home", "chats", "explore"];
const GREETING_DELAY = 6000;
const isPhone = () => window.matchMedia("(max-width: 640px)").matches;

export function ChatWidget() {
    const t = useTranslations("chat");
    const locale = useLocale() as ChatLocale;
    const pathname = usePathname();
    const reduce = useReducedMotion();

    const [status, setStatus] = useState<ChatStatusBody | null>(null);
    const [open, setOpen] = useState(false);
    const [greeting, setGreeting] = useState(false);
    const [view, setView] = useState<View>("home");
    const [tab, setTab] = useState<Tab>("home");
    const [menu, setMenu] = useState(false);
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

    useEffect(() => {
        if (!status?.enabled || !status.available || wasGreeted()) return;
        const timer = setTimeout(() => !loaded.current && setGreeting(true), GREETING_DELAY);
        return () => clearTimeout(timer);
    }, [status]);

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

    const dismissGreeting = () => {
        setGreeting(false);
        markGreeted();
    };

    const openPanel = () => {
        if (!loaded.current) {
            loaded.current = true;
            setChats(readChats());
        }
        dismissGreeting();
        setOpen(true);
    };

    const closePanel = useCallback(() => {
        setOpen(false);
        setMenu(false);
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

    const goTab = (next: Tab) => {
        setTab(next);
        setView(next);
        setMenu(false);
        setWriting(null);
        setConfirming(null);
    };
    const openChat = (id: string | null) => {
        setActiveId(id);
        setView("chat");
        setMenu(false);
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

    const fade = { initial: { opacity: 0, y: reduce ? 0 : 4 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.18, ease: [0.2, 0, 0, 1] as const } };
    const onMenuKey = (e: KeyboardEvent) => {
        if (e.key !== "Escape" || !menu) return;
        e.preventDefault();
        setMenu(false);
    };

    const chatHeader = (
        <header className="clc-head clc-chat-head">
            {status.available && (
                <button type="button" className="clc-round" onClick={() => goTab(tab)} aria-label={t("back")}>
                    <Icon name="back" size={17} />
                </button>
            )}
            <Mark size={36} tint />
            <span className="clc-name">
                <h2>{t("title")}</h2>
                <span>{t("subtitle")}</span>
            </span>
            {status.available && active && (
                <span className="clc-menu-wrap" onKeyDown={onMenuKey} onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setMenu(false)}>
                    <button type="button" className="clc-round" onClick={() => setMenu(!menu)} aria-label={t("menu")} aria-expanded={menu}>
                        <Icon name="more" size={17} />
                    </button>
                    {menu && (
                        <span className="clc-menu">
                            <button type="button" onClick={() => openChat(null)}>
                                <Icon name="plus" size={15} />
                                {t("newChat")}
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    goTab("chats");
                                    setConfirming(active.id);
                                }}
                            >
                                <Icon name="trash" size={15} />
                                {t("deleteChat")}
                            </button>
                        </span>
                    )}
                </span>
            )}
            <button type="button" className="clc-round" onClick={closePanel} aria-label={t("close")}>
                <Icon name="close" size={16} />
            </button>
        </header>
    );

    let body: ReactNode;
    if (!status.available) {
        body = (
            <>
                {chatHeader}
                <div className="clc-pad">
                    <NoticeCard notice="unavailable" onNavigate={onNavigate} />
                </div>
            </>
        );
    } else if (view === "chat") {
        body = (
            <motion.div key={`chat-${activeId}`} className="clc-view" {...fade}>
                {chatHeader}
                <Conversation messages={active?.messages ?? []} busy={!!active && waiting.includes(active.id)} writing={writing} onWritten={onWritten} onAsk={(q) => send(q, active)} onRetry={retry} onNavigate={onNavigate} />
            </motion.div>
        );
    } else {
        body = (
            <>
                <motion.div key={view} className="clc-view" {...fade}>
                    {view === "home" && <HomeView pathname={pathname} last={chats[0]} onAsk={send} onOpenChat={openChat} onNavigate={onNavigate} onClose={closePanel} />}
                    {view === "chats" && <ChatsView chats={chats} confirming={confirming} onConfirm={setConfirming} onDelete={(id) => setChats((c) => c.filter((x) => x.id !== id))} onOpenChat={openChat} onNew={() => openChat(null)} onClose={closePanel} />}
                    {view === "explore" && <ExploreView pathname={pathname} onAsk={send} onClose={closePanel} />}
                </motion.div>
                <nav className="clc-tabs" aria-label={t("title")}>
                    {TABS.map((x) => (
                        <button key={x} type="button" onClick={() => goTab(x)} aria-current={view === x ? "page" : undefined}>
                            <Icon name={x satisfies IconName} filled={view === x && x !== "explore"} />
                            {t(`tabs.${x}`)}
                        </button>
                    ))}
                </nav>
            </>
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
                        {body}
                    </motion.section>
                )}
            </AnimatePresence>

            {!open && (
                <div className={`clc-launcher${pathname === "/" ? " clc-raise" : ""}`}>
                    <AnimatePresence>
                        {greeting && (
                            <motion.div className="clc-greeting" initial={{ opacity: 0, y: reduce ? 0 : 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                                <button type="button" className="clc-greeting-text" onClick={openPanel}>
                                    <Mark size={26} tint />
                                    {t("greeting")}
                                </button>
                                <button type="button" className="clc-round" onClick={dismissGreeting} aria-label={t("greetingClose")}>
                                    <Icon name="close" size={13} />
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                    <button ref={launcher} type="button" className="clc-launcher-btn" onClick={openPanel} aria-label={t("open")} aria-expanded={false}>
                        <Mark size={36} />
                        <span className="clc-launcher-label">{t("launcher")}</span>
                    </button>
                </div>
            )}
        </div>
    );
}
