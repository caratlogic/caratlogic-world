/**
 * npm run chat:check
 *
 * Checks the chatbot's settings before anything is built, and changes nothing that stays:
 *   - which settings are present (never their values);
 *   - the read-only user connects, and really can't write;
 *   - the read-write user connects and can write (one test document, deleted at once);
 *   - the cluster supports Atlas Vector Search;
 *   - the OpenAI key works (one tiny embedding call, a fraction of a cent).
 */
import { safeError, say } from "./env";
import { embedOne } from "../../src/lib/chat/ai";
import { chatConfig } from "../../src/lib/chat/config";
import { closeDb, COLLECTIONS, readDb, writeDb } from "../../src/lib/chat/db";
import { loadKnowledge } from "../../src/lib/chat/knowledge";

let problems = 0;
const bad = (s: string) => {
    problems++;
    say.bad(s);
};

async function main() {
    say.head("Settings (.env.local)");
    const settings: Array<[string, string]> = [
        ["CHATBOT_MONGODB_URI_READ", chatConfig.readUri()],
        ["CHATBOT_MONGODB_URI_WRITE", chatConfig.writeUri()],
        ["CHATBOT_MONGODB_DB", chatConfig.dbName()],
        ["OPENAI_API_KEY", chatConfig.openAiKey()],
    ];
    for (const [name, value] of settings) (value ? say.ok : bad)(`${name} ${value ? "is set" : "is missing"}`);
    say.info(`Answer models: ${chatConfig.models().join(", ")} · embeddings: ${chatConfig.embeddingModel()} (${chatConfig.embeddingDimensions()})`);
    say.info(chatConfig.statusKey() ? "CHAT_STATUS_KEY is set" : "CHAT_STATUS_KEY is not set (optional: needed for the detailed /api/chat/status check)");
    for (const [name, value] of settings) if (value.startsWith("mongodb") && !value.startsWith("mongodb+srv://")) say.info(`${name} is not a mongodb+srv:// address; Atlas addresses usually are`);

    say.head("Knowledge file");
    const knowledge = await loadKnowledge();
    const byArea = knowledge.pieces.reduce<Record<string, number>>((acc, p) => ({ ...acc, [p.area]: (acc[p.area] ?? 0) + 1 }), {});
    say.ok(`snapshot ${knowledge.snapshot}: ${knowledge.pieces.length} pieces (${Object.entries(byArea).map(([a, n]) => `${a} ${n}`).join(", ")}), core ${knowledge.core.length.toLocaleString()} characters`);

    say.head("Read-only user (the website)");
    if (chatConfig.readUri() && chatConfig.dbName()) {
        try {
            const db = await readDb();
            await db.command({ ping: 1 });
            say.ok(`connects to database "${chatConfig.dbName()}"`);
            try {
                await db.collection("chat_permission_test").insertOne({ test: true, at: new Date() });
                await db.collection("chat_permission_test").deleteMany({ test: true }).catch(() => undefined);
                bad("this user CAN write: give it the read role only (Atlas → Database Access → read@<database>)");
            } catch {
                say.ok("can't write (as intended)");
            }
        } catch (err) {
            bad(`can't connect: ${safeError(err)}`);
            say.info("Check Atlas → Network Access allows this computer's IP, and the user name and password.");
        }
    }

    say.head("Read-write user (the build script)");
    if (chatConfig.writeUri() && chatConfig.dbName()) {
        try {
            const db = await writeDb();
            const meta = db.collection<{ _id: string; at: Date }>(COLLECTIONS.meta);
            await meta.insertOne({ _id: "permission-test", at: new Date() });
            await meta.deleteOne({ _id: "permission-test" });
            say.ok(`connects and can write to "${chatConfig.dbName()}"`);
            try {
                const exists = await db.listCollections({ name: COLLECTIONS.knowledge }).hasNext();
                if (!exists) await db.createCollection(COLLECTIONS.knowledge);
                await db.collection(COLLECTIONS.knowledge).listSearchIndexes().toArray();
                say.ok("the cluster supports Atlas Vector Search");
            } catch (err) {
                bad(`Atlas Search isn't available on this cluster: ${safeError(err)}`);
                say.info("Vector search needs an Atlas cluster (not a self-hosted MongoDB).");
            }
        } catch (err) {
            bad(`can't connect or write: ${safeError(err)}`);
            say.info("The user needs the readWrite role on this database, and Atlas → Network Access must allow this computer's IP.");
        }
    }

    say.head("OpenAI");
    if (chatConfig.openAiKey()) {
        try {
            const vector = await embedOne("Carat Logic connection check");
            say.ok(`the key works (${vector.length} numbers per vector)`);
        } catch (err) {
            bad(`the key didn't work: ${safeError(err)}`);
        }
    }

    console.log(problems ? `\n${problems} problem(s) to fix first.\n` : "\nAll good. Next: npm run chat:build-knowledge -- --dry-run\n");
}

main()
    .catch((err) => {
        problems++;
        say.bad(safeError(err));
    })
    .finally(async () => {
        await closeDb();
        process.exit(problems ? 1 : 0);
    });
