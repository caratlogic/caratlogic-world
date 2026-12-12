import { existsSync } from "node:fs";

/**
 * Loads the same settings files Next.js uses (.env.local first, then .env), so the scripts read the
 * same values as `npm run dev`. Values are never printed.
 */
for (const file of [".env.local", ".env"]) {
    if (existsSync(file)) process.loadEnvFile(file);
}

/** Prints a line with a mark: ✓ ok, ✗ problem, • info. */
export const say = {
    ok: (s: string) => console.log(`  \x1b[32m✓\x1b[0m ${s}`),
    bad: (s: string) => console.log(`  \x1b[31m✗\x1b[0m ${s}`),
    info: (s: string) => console.log(`  • ${s}`),
    head: (s: string) => console.log(`\n\x1b[1m${s}\x1b[0m`),
};

/** An error's message with any connection string or key hidden. */
export const safeError = (err: unknown) =>
    (err instanceof Error ? err.message : String(err))
        .replace(/mongodb(\+srv)?:\/\/[^\s]+/gi, "mongodb://[hidden]")
        .replace(/sk-[A-Za-z0-9_-]{8,}/g, "sk-[hidden]")
        .slice(0, 300);
