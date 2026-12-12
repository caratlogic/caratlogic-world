// Usage: node scripts/check-meta.mjs [locale...]
// Lists every page's meta title / description (messages/<locale>/*.json → …meta) that is missing or outside
// the lengths search engines show in full: title ≤ 60 characters, description 110–155 characters.
import fs from "node:fs";
const locales = process.argv.slice(2).length ? process.argv.slice(2) : ["en", "nl", "fr", "de", "it", "es"];
const SKIP = new Set(["common.notFound.meta"]); // 404 page: title only
let problems = 0;
for (const locale of locales) {
    const dir = `messages/${locale}`;
    const found = {};
    const walk = (o, path) => {
        for (const [k, v] of Object.entries(o)) {
            if (k === "meta" && v && typeof v === "object" && "title" in v) found[[...path, k].join(".")] = v;
            else if (v && typeof v === "object" && !Array.isArray(v)) walk(v, [...path, k]);
        }
    };
    for (const f of fs.readdirSync(dir)) walk(JSON.parse(fs.readFileSync(`${dir}/${f}`, "utf8")), [f.replace(/\.json$/, "")]);
    for (const [key, { title = "", description = "" }] of Object.entries(found)) {
        if (SKIP.has(key)) continue;
        const issues = [];
        if (!title) issues.push("no title");
        else if (title.length > 60) issues.push(`title ${title.length}`);
        if (!description) issues.push("no description");
        else if (description.length > 155 || description.length < 110) issues.push(`description ${description.length}`);
        if (issues.length) {
            problems++;
            console.log(`${locale}  ${key}: ${issues.join(", ")}`);
        }
    }
    if (found["home.meta"]?.title !== found["common.meta"]?.title || found["home.meta"]?.description !== found["common.meta"]?.description) {
        problems++;
        console.log(`${locale}  home.meta and common.meta differ (they should match: common.meta is the site default)`);
    }
}
console.log(problems ? `${problems} problem(s)` : "All meta titles and descriptions are within limits.");
process.exitCode = problems ? 1 : 0;
