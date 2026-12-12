import { COLLECTIONS, KNOWLEDGE_INDEX, readDb, type KnowledgeDoc } from "./db";

export type Fact = { key: string; title: string; text: string; url: string; score: number };

/** Below this similarity a piece is too far from the question to help (cosine score, 0.5–1 in practice). */
const MIN_SCORE = 0.6;

/** The knowledge pieces closest in meaning to the question's vector, best first. */
export async function findFacts(vector: number[], limit: number): Promise<Fact[]> {
    const db = await readDb();
    const rows = await db
        .collection<KnowledgeDoc>(COLLECTIONS.knowledge)
        .aggregate<Fact>([
            {
                $vectorSearch: {
                    index: KNOWLEDGE_INDEX,
                    path: "embedding",
                    queryVector: vector,
                    numCandidates: limit * 25, // look at the likeliest ~150…
                    limit, //                     …keep the best few
                },
            },
            // The AI reads the fuller text; `text` is only what was embedded.
            { $project: { _id: 0, key: "$_id", title: 1, url: 1, text: { $ifNull: ["$fullText", "$text"] }, score: { $meta: "vectorSearchScore" } } },
        ])
        .toArray();
    return rows.filter((r) => r.score >= MIN_SCORE);
}
