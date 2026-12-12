import type { ChatReply, ChatTurn } from "@/lib/chat/contract";

/** The visitor's conversations, kept only in their own browser (localStorage); nothing is stored on our side. */

export type Notice = "unavailable" | "limit" | "tooFast" | "error";
export type Msg = { id: string; role: "user"; text: string } | { id: string; role: "assistant"; reply: ChatReply } | { id: string; role: "notice"; notice: Notice; retry?: string };
export type Chat = { id: string; updated: number; messages: Msg[] };

/** Change the number when ChatReply changes shape, so old saved replies are never shown. */
export const CHATS_KEY = "cl-chats-v2";
const GREETED_KEY = "cl-chat-greeted";
const MAX_CHATS = 20;
const MAX_MESSAGES = 60;
const HISTORY_TURNS = 6;

let counter = 0;
export const newId = () => `${Date.now().toString(36)}-${(counter++).toString(36)}`;

/** Newest first. Private mode, a full store or damaged data give an empty list: the chat still works. */
export function readChats(): Chat[] {
    try {
        const data: unknown = JSON.parse(localStorage.getItem(CHATS_KEY) ?? "[]");
        if (!Array.isArray(data)) return [];
        return (data as Chat[]).filter((c) => c && typeof c.id === "string" && typeof c.updated === "number" && Array.isArray(c.messages) && c.messages.some((m) => m?.role === "user"));
    } catch {
        return [];
    }
}

export function saveChats(chats: Chat[]): void {
    try {
        localStorage.setItem(CHATS_KEY, JSON.stringify(chats.slice(0, MAX_CHATS).map((c) => ({ ...c, messages: c.messages.slice(-MAX_MESSAGES) }))));
    } catch {
        /* not kept, but still usable */
    }
}

/** The greeting bubble shows until the visitor closes it or opens the chat, then never again. */
export function wasGreeted(): boolean {
    try {
        return localStorage.getItem(GREETED_KEY) === "1";
    } catch {
        return true;
    }
}

export function markGreeted(): void {
    try {
        localStorage.setItem(GREETED_KEY, "1");
    } catch {
        /* shown again next time */
    }
}

/** A new version of one chat, moved to the top of the list; an unknown id (a deleted chat) changes nothing. */
export function updateChat(chats: Chat[], id: string, change: (messages: Msg[]) => Msg[]): Chat[] {
    const chat = chats.find((c) => c.id === id);
    if (!chat) return chats;
    return [{ ...chat, updated: Date.now(), messages: change(chat.messages) }, ...chats.filter((c) => c.id !== id)];
}

const plain = (text: string) => text.replaceAll("**", "").replace(/\s+/g, " ").trim();

/** A reply as plain text, for the history sent with the next question. */
export const replyText = (r: ChatReply) => [r.answer, ...r.points.map((p) => `- ${p}`), r.closing].filter(Boolean).join("\n");

/** The same without the bold marks, read out by screen readers. */
export const spokenText = (r: ChatReply) => plain([r.answer, ...r.points, r.closing].filter(Boolean).join(" "));

export function historyOf(messages: Msg[]): ChatTurn[] {
    const turns: ChatTurn[] = [];
    for (const m of messages) {
        if (m.role === "user") turns.push({ role: "user", content: m.text });
        else if (m.role === "assistant") turns.push({ role: "assistant", content: replyText(m.reply) });
    }
    return turns.slice(-HISTORY_TURNS);
}

/** A chat is named after its first question. */
export const titleOf = (chat: Chat): string => plain(chat.messages.find((m) => m.role === "user")?.text ?? "");

/** The line under the name: the start of the latest answer. */
export function previewOf(chat: Chat): string {
    const last = [...chat.messages].reverse().find((m) => m.role === "assistant");
    return last?.role === "assistant" ? plain(last.reply.answer) : "";
}
