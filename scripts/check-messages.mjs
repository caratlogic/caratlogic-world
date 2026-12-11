// Compares every locale's messages with English: reports missing keys, extra keys, and
// array-length mismatches, plus ICU placeholders ({name}) and rich tags (<b>…</b>) that differ.
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const root = "messages";
const locales = readdirSync(root, { withFileTypes: true }).filter((d) => d.isDirectory() && d.name !== "en").map((d) => d.name);
const namespaces = readdirSync(join(root, "en")).filter((f) => f.endsWith(".json"));

const tokens = (s) => [...s.matchAll(/\{[a-zA-Z0-9_]+\}|<\/?[a-zA-Z0-9]+>/g)].map((m) => m[0]).sort().join(" ");

let problems = 0;
const report = (msg) => {
    problems++;
    console.log(msg);
};

function compare(en, other, path, loc, ns) {
    if (Array.isArray(en)) {
        if (!Array.isArray(other)) return report(`${loc}/${ns}: ${path} should be an array`);
        if (en.length !== other.length) report(`${loc}/${ns}: ${path} has ${other.length} items, English has ${en.length}`);
        en.forEach((v, i) => compare(v, other[i], `${path}[${i}]`, loc, ns));
    } else if (en && typeof en === "object") {
        if (!other || typeof other !== "object") return report(`${loc}/${ns}: ${path || "(root)"} missing`);
        for (const k of Object.keys(en)) compare(en[k], other[k], path ? `${path}.${k}` : k, loc, ns);
        for (const k of Object.keys(other)) if (!(k in en)) report(`${loc}/${ns}: extra key ${path ? `${path}.${k}` : k}`);
    } else if (other === undefined) {
        report(`${loc}/${ns}: missing ${path}`);
    } else if (typeof en === "string" && typeof other === "string" && tokens(en) !== tokens(other)) {
        report(`${loc}/${ns}: ${path} placeholders/tags differ (en: ${tokens(en) || "none"} · ${loc}: ${tokens(other) || "none"})`);
    }
}

for (const loc of locales) {
    for (const ns of namespaces) {
        const en = JSON.parse(readFileSync(join(root, "en", ns), "utf8"));
        let other;
        try {
            other = JSON.parse(readFileSync(join(root, loc, ns), "utf8"));
        } catch (e) {
            report(`${loc}/${ns}: cannot read (${e.message})`);
            continue;
        }
        compare(en, other, "", loc, ns.replace(/\.json$/, ""));
    }
}

console.log(problems ? `\n${problems} problem(s)` : "All locales match English.");
process.exit(problems ? 1 : 0);
