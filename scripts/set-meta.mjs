// Usage: node scripts/set-meta.mjs <locale> <file.json>
// <file.json> maps "namespace.path.meta" → [title, description]. Writes them into messages/<locale>/<namespace>.json
// by replacing the old strings in place, so each file keeps its own formatting.
import fs from "node:fs";
const [locale, src] = process.argv.slice(2);
const entries = JSON.parse(fs.readFileSync(src, "utf8"));
const texts = {};
for (const [key, values] of Object.entries(entries)) {
    const [ns, ...path] = key.split(".");
    const file = `messages/${locale}/${ns}.json`;
    texts[file] ??= fs.readFileSync(file, "utf8");
    const meta = path.reduce((o, k) => o?.[k], JSON.parse(texts[file]));
    if (!meta) throw new Error(`${file}: no ${path.join(".")}`);
    for (const [field, value] of [["title", values[0]], ["description", values[1]]]) {
        const from = `"${field}": ${JSON.stringify(meta[field])}`;
        if (!texts[file].includes(from)) throw new Error(`${file}: can't find ${from}`);
        texts[file] = texts[file].replace(from, `"${field}": ${JSON.stringify(value)}`);
    }
}
for (const [file, text] of Object.entries(texts)) {
    JSON.parse(text); // still valid JSON
    fs.writeFileSync(file, text);
}
console.log(`${locale}: ${Object.keys(entries).length} entries in ${Object.keys(texts).length} files`);
