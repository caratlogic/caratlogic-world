import { MongoClient, type Db } from "mongodb";
import { chatConfig } from "./config";

/**
 * MongoDB (Atlas) for the chatbot: its own database, separate from the CaratLogic apps.
 *
 *   knowledge_chunks  one document per knowledge piece, with its vector (filled by scripts/chat/build-knowledge.ts)
 *   chat_meta         { _id: "knowledge" }: which version of the master file was loaded, and when
 *
 * The website connects with the read-only user; only the scripts use the read-write user.
 */

export const COLLECTIONS = { knowledge: "knowledge_chunks", meta: "chat_meta" } as const;
export const KNOWLEDGE_INDEX = "knowledge_vector";

export type KnowledgeDoc = {
    _id: string; // the piece key
    area: string;
    title: string;
    text: string;
    fullText: string;
    url: string;
    /** sha256(model|dimensions|title|url|text): unchanged pieces are never embedded again. */
    contentHash: string;
    embedding: number[];
    updatedAt: Date;
};

export type MetaDoc = { _id: "knowledge"; fileHash: string; snapshot: string; pieces: number; model: string; dimensions: number; builtAt: Date };

type Cached = { client: MongoClient; uri: string };
// Kept on globalThis so hot reloads in development reuse one connection.
const store = globalThis as unknown as { __chatMongo?: Partial<Record<"read" | "write", Promise<Cached>>> };
store.__chatMongo ??= {};

async function connect(kind: "read" | "write"): Promise<Db> {
    const uri = kind === "read" ? chatConfig.readUri() : chatConfig.writeUri();
    const name = chatConfig.dbName();
    if (!uri) throw new Error(kind === "read" ? "CHATBOT_MONGODB_URI_READ is not set" : "CHATBOT_MONGODB_URI_WRITE is not set");
    if (!name) throw new Error("CHATBOT_MONGODB_DB is not set");

    let pending = store.__chatMongo![kind];
    if (!pending || (await pending.catch(() => undefined))?.uri !== uri) {
        pending = (async () => {
            const client = new MongoClient(uri, { maxPoolSize: kind === "read" ? 10 : 2, serverSelectionTimeoutMS: 8000, appName: "caratlogic-website-chat" });
            await client.connect();
            return { client, uri };
        })();
        store.__chatMongo![kind] = pending;
        // A failed connection is forgotten, so the next request tries again.
        pending.catch(() => {
            if (store.__chatMongo![kind] === pending) delete store.__chatMongo![kind];
        });
    }
    return (await pending).client.db(name);
}

/** The read-only connection the website uses. */
export const readDb = () => connect("read");
/** The read-write connection; scripts only. */
export const writeDb = () => connect("write");

/** Closes both connections (scripts call this when done, so Node can exit). */
export async function closeDb(): Promise<void> {
    const all = Object.values(store.__chatMongo ?? {});
    store.__chatMongo = {};
    await Promise.all(all.map(async (p) => (await p?.catch(() => undefined))?.client.close()));
}
