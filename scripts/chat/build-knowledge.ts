/**
 * npm run chat:build-knowledge                 load the knowledge into MongoDB and create the vector index
 * npm run chat:build-knowledge -- --dry-run    only show what would change and what it would cost
 * npm run chat:build-knowledge -- --fresh      delete every stored piece first, then load all again
 *
 * Reads src/content/chatbot/knowledge.md, splits it into pieces (src/lib/chat/knowledge.ts), embeds
 * only the pieces that are new or changed, removes pieces that no longer exist, and creates the Atlas
 * Vector Search index if it's missing. Safe to run again at any time; run it after every change to
 * the knowledge file. Uses the read-write user (CHATBOT_MONGODB_URI_WRITE).
 */
import { createHash } from "node:crypto";
import { safeError, say } from "./env";
import { embed } from "../../src/lib/chat/ai";
import { chatConfig } from "../../src/lib/chat/config";
import { closeDb, COLLECTIONS, KNOWLEDGE_INDEX, writeDb, type KnowledgeDoc, type MetaDoc } from "../../src/lib/chat/db";
import { loadKnowledge, type KnowledgePiece } from "../../src/lib/chat/knowledge";

const args = new Set(process.argv.slice(2));
const dryRun = args.has("--dry-run");
const fresh = args.has("--fresh");

/** text-embedding-3-large: $0.13 per million tokens; ~3.5 characters per token for this text. */
const PRICE_PER_MILLION = 0.13;
const CHARS_PER_TOKEN = 3.5;
const BATCH = 10;
const PARALLEL = 3;

const hashOf = (p: KnowledgePiece) => createHash("sha256").update([chatConfig.embeddingModel(), chatConfig.embeddingDimensions(), p.title, p.url, p.text].join("|")).digest("hex");

async function ensureVectorIndex(db: Awaited<ReturnType<typeof writeDb>>) {
    const chunks = db.collection(COLLECTIONS.knowledge);
    const current = await chunks.listSearchIndexes(KNOWLEDGE_INDEX).toArray();
    const dims = chatConfig.embeddingDimensions();
    const existing = current[0] as { status?: string; queryable?: boolean; latestDefinition?: { fields?: Array<{ numDimensions?: number }> } } | undefined;
    if (existing) {
        const storedDims = existing.latestDefinition?.fields?.find((f) => f.numDimensions)?.numDimensions;
        if (storedDims && storedDims !== dims) {
            say.info(`index ${KNOWLEDGE_INDEX} was built for ${storedDims} numbers, now ${dims}: updating it`);
            await chunks.updateSearchIndex(KNOWLEDGE_INDEX, { fields: [{ type: "vector", path: "embedding", numDimensions: dims, similarity: "cosine" }, { type: "filter", path: "area" }] });
        } else {
            say.ok(`vector index ${KNOWLEDGE_INDEX} exists (status: ${existing.status ?? "unknown"})`);
        }
    } else {
        await chunks.createSearchIndex({
            name: KNOWLEDGE_INDEX,
            type: "vectorSearch",
            definition: { fields: [{ type: "vector", path: "embedding", numDimensions: dims, similarity: "cosine" }, { type: "filter", path: "area" }] },
        });
        say.ok(`created vector index ${KNOWLEDGE_INDEX} (Atlas builds it in the background)`);
    }

    // Wait until searches can use it (usually under a minute).
    for (let i = 0; i < 40; i++) {
        const [index] = (await chunks.listSearchIndexes(KNOWLEDGE_INDEX).toArray()) as Array<{ status?: string; queryable?: boolean }>;
        if (index?.queryable) return say.ok(`vector index is ready (${index.status})`);
        if (index?.status === "FAILED") return say.bad("Atlas reports the vector index FAILED; check it in Atlas → Search & Vector Search");
        if (i === 0) say.info("waiting for Atlas to finish the index…");
        await new Promise((r) => setTimeout(r, 5000));
    }
    say.info("the index is still building; the chat works as soon as Atlas shows it as READY");
}

async function main() {
    const knowledge = await loadKnowledge();
    const pieces = knowledge.pieces;
    say.head(`Knowledge file: snapshot ${knowledge.snapshot}, ${pieces.length} pieces`);

    const db = await writeDb();
    const chunks = db.collection<KnowledgeDoc>(COLLECTIONS.knowledge);
    if (!(await db.listCollections({ name: COLLECTIONS.knowledge }).hasNext())) {
        if (dryRun) say.info(`collection ${COLLECTIONS.knowledge} doesn't exist yet`);
        else await db.createCollection(COLLECTIONS.knowledge);
    }

    const stored = new Map((await chunks.find({}, { projection: { _id: 1, contentHash: 1 } }).toArray()).map((d) => [d._id, d.contentHash]));
    const wanted = new Set(pieces.map((p) => p.key));
    const changed = pieces.filter((p) => fresh || stored.get(p.key) !== hashOf(p));
    const stale = fresh ? [...stored.keys()] : [...stored.keys()].filter((k) => !wanted.has(k));
    const chars = changed.reduce((n, p) => n + p.text.length, 0);
    const cost = (chars / CHARS_PER_TOKEN / 1_000_000) * PRICE_PER_MILLION;

    say.info(`${pieces.length - changed.length} unchanged · ${changed.length} to embed · ${stale.length} to remove`);
    say.info(`estimated embedding cost: ~${Math.ceil(chars / CHARS_PER_TOKEN).toLocaleString()} tokens ≈ $${cost.toFixed(4)}`);
    if (dryRun) {
        say.info("dry run: nothing was changed. Run without --dry-run to load it.");
        return;
    }

    if (stale.length) {
        await chunks.deleteMany({ _id: { $in: stale } });
        say.ok(`removed ${stale.length} old piece(s)`);
    }

    let done = 0;
    let tokens = 0;
    const batches: KnowledgePiece[][] = [];
    for (let i = 0; i < changed.length; i += BATCH) batches.push(changed.slice(i, i + BATCH));
    for (let i = 0; i < batches.length; i += PARALLEL) {
        await Promise.all(
            batches.slice(i, i + PARALLEL).map(async (batch) => {
                const { vectors, tokens: used } = await embed(batch.map((p) => p.text));
                tokens += used;
                const now = new Date();
                await chunks.bulkWrite(
                    batch.map((p, j) => ({
                        replaceOne: {
                            filter: { _id: p.key },
                            replacement: { area: p.area, title: p.title, text: p.text, fullText: p.fullText, url: p.url, contentHash: hashOf(p), embedding: vectors[j], updatedAt: now },
                            upsert: true,
                        },
                    })),
                );
                done += batch.length;
            }),
        );
        process.stdout.write(`\r  • embedded ${done}/${changed.length}`);
    }
    if (changed.length) {
        process.stdout.write("\n");
        say.ok(`embedded ${changed.length} piece(s), ${tokens.toLocaleString()} tokens ≈ $${((tokens / 1_000_000) * PRICE_PER_MILLION).toFixed(4)}`);
    }

    const meta: MetaDoc = { _id: "knowledge", fileHash: knowledge.hash, snapshot: knowledge.snapshot, pieces: pieces.length, model: chatConfig.embeddingModel(), dimensions: chatConfig.embeddingDimensions(), builtAt: new Date() };
    await db.collection<MetaDoc>(COLLECTIONS.meta).replaceOne({ _id: "knowledge" }, meta, { upsert: true });
    say.ok(`knowledge_chunks now holds ${await chunks.countDocuments()} pieces`);

    await ensureVectorIndex(db);
    console.log("\nDone. Next: npm run chat:eval (or open the site and ask the chat a question)\n");
}

let failed = false;
main()
    .catch((err) => {
        failed = true;
        say.bad(safeError(err));
        say.info("Nothing is lost: run it again and it continues where it stopped.");
    })
    .finally(async () => {
        await closeDb();
        process.exit(failed ? 1 : 0);
    });
