/** Server-only: reads post bodies from disk (used by server components / route files). */
import { readFile } from "node:fs/promises";
import path from "node:path";
import { findPost, type BlogEntry, type BlogMeta } from "@/content/blogs";
import type { Locale } from "@/i18n/routing";
import { parseMarkdown, type MdBlock } from "@/lib/markdown";

const BLOG_DIR = path.join(process.cwd(), "src", "content", "blogs");

/** Post metadata + parsed body blocks in one language, or undefined if this language has no post with that slug. */
export async function getBlogPost(locale: Locale, slug: string): Promise<{ entry: BlogEntry; meta: BlogMeta; blocks: MdBlock[] } | undefined> {
    const found = findPost(locale, slug);
    if (!found) return undefined;
    const source = await readFile(path.join(BLOG_DIR, locale, `${slug}.md`), "utf8");
    return { ...found, blocks: parseMarkdown(source) };
}
