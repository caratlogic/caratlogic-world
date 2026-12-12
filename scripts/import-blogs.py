"""
Import the delivered blog Word files into the site.

    python scripts/import-blogs.py <folder with Blog_NN/CaratLogic_Blog_NN_XX.docx and the content tracker .xlsx>

For every post and language it writes `src/content/blogs/<locale>/<slug>.md` (the article only: headings,
paragraphs, bullet lists, tables, bold and links) and regenerates `src/content/blogs/library.json` (metadata of
every post in every language). Publication details, editorial / image / keyword notes and the CMS schema that
follow the article in each document are left out.

Requires: pip install python-docx openpyxl
"""

import json
import math
import re
import sys
from pathlib import Path

import docx
import openpyxl
from docx.document import Document as DocxDocument
from docx.table import Table
from docx.text.hyperlink import Hyperlink
from docx.text.paragraph import Paragraph

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "src" / "content" / "blogs"
LANGS = {"EN": "en", "NL": "nl", "FR": "fr", "DE": "de", "IT": "it", "ES": "es"}
PUBLISH_DATE = "2026-12-12"
SITE = "https://caratlogic.com"

# Headings that start the non-public part of a document (editorial notes, image briefs, schema, sources...).
STOP = re.compile(
    r"\b(cms|schema|json|markup|marcado|balisage|not for publication|non pubblicare|editorial|éditorial|editoriale|editoriali|"
    r"redaktion|redaktionell|redactie|redactionele|appendix|annexe|apéndice|appendice|bijlage|anhang|"
    r"image|images|imagen|imágenes|immagini|bild|bilder|bildempfehlungen|bildbriefings|beeld|beeldsuggesties|visuels?|"
    r"illustrations?|illustration|sources?|fonti|bronnen|quellen|fuentes|notas?|notes?|"
    r"investigación|comprobaciones|zoekonderzoek|zoeknotities|recherche|search evidence|keyword|palabras clave|"
    r"publication details|publishing|veröffentlichung|enlaces y separación|resultados y competencia|developer)\b",
    re.I,
)
# Unambiguous markers of the non-public part, valid anywhere in the document.
STRICT_STOP = re.compile(
    r"\b(cms|json|json-ld|not for publication|non pubblicare|no publicar|editorial|éditorial|éditoriale|editoriale|editoriali|editoriales|"
    r"redaktion|redaktioneller|redaktionsanhang|redactionele|redactie|redazionale|appendix|implementación técnica)\b",
    re.I,
)
PUBLICATION = re.compile(r"publication details|angaben zur veröffentlichung|datos de publicación|détails de publication|informations de publication|dati di pubblicazione|dettagli di pubblicazione|publicatiegegevens|publicatiedetails", re.I)
FAQ = re.compile(r"frequently asked|questions fréquentes|domande frequenti|veelgestelde|preguntas frecuentes|häufige fragen|^faqs?$", re.I)
CONCLUSION = re.compile(r"^(conclusion|conclusión|conclusione|conclusie|fazit|en conclusion|in conclusione|tot slot|para terminar|zum schluss)\b", re.I)
SKIP_STYLES = re.compile(r"structured data|code|codigo|codice", re.I)

# Categories (keys of common.links), by blog number.
KYC = {9, 18, 19, *range(66, 80)}
INSIGHTS = {1, 7, 10, 30, 82, 83, 84, 88, 90}


def category(num: int) -> str:
    if num in KYC:
        return "kycCompliance"
    if num in INSIGHTS:
        return "industryInsights"
    return "inventoryGuides"


def blocks(doc: DocxDocument):
    """Paragraphs and tables in document order."""
    for child in doc.element.body.iterchildren():
        tag = child.tag.rsplit("}", 1)[-1]
        if tag == "p":
            yield Paragraph(child, doc)
        elif tag == "tbl":
            yield Table(child, doc)


def heading_level(p: Paragraph) -> int | None:
    m = re.match(r"Heading (\d)", p.style.name or "")
    return int(m.group(1)) if m else None


def local_href(url: str, locale: str) -> str:
    """caratlogic.com links become site paths (in the reader's language); other links stay absolute."""
    m = re.match(r"https?://(www\.)?caratlogic\.com(/[^#?]*)?([#?].*)?$", url.strip())
    if not m:
        return url.strip()
    path = (m.group(2) or "/").rstrip("/") or "/"
    path = re.sub(r"^/(nl|fr|de|it|es|en)(?=/|$)", "", path) or "/"
    path = {"/contact": "/contact-us", "/features/financial-operations": "/features/invoicing-transactions"}.get(path, path)
    prefix = "" if locale == "en" else f"/{locale}"
    return (prefix + path if path != "/" else (prefix or "/")) + (m.group(3) or "")


def esc(text: str) -> str:
    return text.replace("[", "\\[").replace("]", "\\]")


def inline(p: Paragraph, locale: str) -> str:
    out = []
    for item in p.iter_inner_content():
        if isinstance(item, Hyperlink):
            text = item.text.strip()
            url = item.address or ""
            if text and url:
                out.append(f"[{esc(text)}]({local_href(url, locale)})")
            else:
                out.append(esc(item.text))
        else:
            text = item.text
            if not text:
                continue
            mark = "**" if item.bold else "*" if item.italic else ""
            if mark and text.strip():
                lead = text[: len(text) - len(text.lstrip())]
                trail = text[len(text.rstrip()) :]
                out.append(f"{lead}{mark}{esc(text.strip())}{mark}{trail}")
            else:
                out.append(esc(text))
    s = "".join(out).replace("****", "")
    return re.sub(r"\s+", " ", s).strip()


def cell_text(cell, locale: str) -> str:
    parts = [inline(p, locale) for p in cell.paragraphs]
    return " ".join(x for x in parts if x).replace("|", "\\|")


META_TITLE = re.compile(r"^(titre seo|título seo|seo title|meta[\s-]?(title|titel)|méta-titre|metatítulo|meta titolo|metatitolo|titolo meta)\b", re.I)
META_DESC = re.compile(r"^(descripción seo|seo description|meta[\s-]?(description|beschreibung|beschrijving|descrizione)|méta-description|metadescripción|metadescrizione|descrizione meta)\b", re.I)


def label_value(text: str) -> str:
    parts = re.split(r":\s*|\t+|\s{2,}", text, maxsplit=1)
    return parts[1].strip() if len(parts) > 1 else ""


def convert(path: Path, locale: str):
    doc = docx.Document(str(path))
    meta_title = meta_desc = ""
    title = ""
    lines: list[str] = []
    started = False
    stopped_at = ""
    levels: list[int] = []
    body: list[tuple[str, object]] = []

    faq_level = None
    in_pub = False
    for b in blocks(doc):
        if isinstance(b, Paragraph):
            text = b.text.strip()
            style = b.style.name or ""
            lvl = heading_level(b)
            if not text:
                continue
            # metadata lines ("Meta title: ...") wherever they appear before the article body
            if not body and not lvl and style != "Title" and (in_pub or not started or re.match(r"^[^:]{2,45}:\s", text)):
                if META_TITLE.match(text) and not meta_title:
                    meta_title = label_value(text)
                elif META_DESC.match(text) and not meta_desc:
                    meta_desc = label_value(text)
                continue
            if style == "Title":
                if started:
                    stopped_at = f"[2nd title] {text}"
                    break
                title = text
                started = True
                in_pub = False
                continue
            if lvl and PUBLICATION.search(text):
                in_pub = True
                continue
            if in_pub and not lvl:
                continue
            in_pub = False
            if not started:
                continue
            if SKIP_STYLES.search(style):
                stopped_at = f"[style {style}]"
                break
            if lvl:
                if FAQ.search(text) and faq_level is None:
                    faq_level = lvl
                elif STRICT_STOP.search(text) or (faq_level is not None and lvl <= faq_level and not CONCLUSION.match(text)):
                    stopped_at = text
                    break
                levels.append(lvl)
                body.append(("h", (lvl, text)))
            elif "List" in style:
                body.append(("li", inline(b, locale)))
            else:
                body.append(("p", inline(b, locale)))
        elif started and not in_pub:
            body.append(("table", b))
        else:
            # publication details as a two-column table (label | value)
            for r in b.rows:
                if len(r.cells) < 2:
                    continue
                label, value = r.cells[0].text.strip(), r.cells[-1].text.strip()
                if META_TITLE.match(label) and not meta_title:
                    meta_title = value
                elif META_DESC.match(label) and not meta_desc:
                    meta_desc = value

    # a heading repeating the article title (one level above every other heading) is not part of the body
    hs = [i for i, (k, _) in enumerate(body) if k == "h"]
    if len(hs) > 1 and body[hs[0]][1][0] < min(body[i][1][0] for i in hs[1:]):
        body.pop(hs[0])
        levels.pop(0)

    top = min(levels) if levels else 2
    words = 0
    prev = None
    for kind, val in body:
        if kind != "li" and prev == "li":
            lines.append("")
        if kind == "h":
            lvl, text = val
            lines += [("##" if lvl == top else "###") + " " + text, ""]
            words += len(text.split())
        elif kind == "li":
            lines.append(f"- {val}")
            words += len(val.split())
        elif kind == "p":
            lines += [val, ""]
            words += len(val.split())
        else:
            rows = [[cell_text(c, locale) for c in r.cells] for r in val.rows]
            if rows:
                lines.append("| " + " | ".join(rows[0]) + " |")
                lines.append("|" + "---|" * len(rows[0]))
                for r in rows[1:]:
                    lines.append("| " + " | ".join(r) + " |")
                    words += sum(len(c.split()) for c in r)
                lines.append("")
        prev = kind
    md = "\n".join(lines).strip() + "\n"
    return {"title": title, "metaTitle": meta_title or title, "description": meta_desc, "md": md, "words": words, "stoppedAt": stopped_at}


def main():
    src = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "CaratLogic_All_90_Blogs_6_Languages"
    tracker = next(src.glob("*.xlsx"))
    ws = openpyxl.load_workbook(tracker).active
    head = [c.value for c in ws[1]]
    col = {name: head.index(name) for name in head}
    rows = {}
    for r in ws.iter_rows(min_row=2, values_only=True):
        fname = r[col["Word document filename"]]
        if fname:
            rows[fname] = r

    library = {"generated": "scripts/import-blogs.py", "posts": []}
    report = []
    for folder in sorted(src.glob("Blog_*")):
        num = int(folder.name.split("_")[1])
        entry = {"id": f"{num:02d}", "category": category(num), "date": PUBLISH_DATE, "locales": {}}
        for f in sorted(folder.glob("*.docx")):
            code = f.stem.rsplit("_", 1)[1]
            locale = LANGS[code]
            row = rows.get(f.name)
            res = convert(f, locale)
            slug = (row[col["URL slug"]] if row else None) or ""
            slug = slug.strip().strip("/").split("/")[-1]
            out = OUT / locale / f"{slug}.md"
            out.parent.mkdir(parents=True, exist_ok=True)
            out.write_text(res["md"], encoding="utf-8")
            entry["locales"][locale] = {
                "slug": slug,
                "title": res["title"],
                "metaTitle": res["metaTitle"],
                "description": res["description"],
                "readMinutes": max(1, math.ceil(res["words"] / 220)),
            }
            report.append(f"{entry['id']} {locale} words={res['words']:5d} stop='{res['stoppedAt'][:50]}' slug={slug}")
        library["posts"].append(entry)

    (OUT / "library.json").write_text(json.dumps(library, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    # the header's Resources menu shows the newest three posts per language; kept separate so the client
    # bundle doesn't carry the whole library
    latest = {}
    for loc in LANGS.values():
        items = [p for p in library["posts"] if loc in p["locales"]][:3]
        latest[loc] = [{"category": p["category"], "date": p["date"], **{k: p["locales"][loc][k] for k in ("slug", "title", "readMinutes")}} for p in items]
    (OUT / "latest.json").write_text(json.dumps(latest, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    (ROOT / "scripts" / "import-blogs.report.txt").write_text("\n".join(report) + "\n", encoding="utf-8")
    print(f"{len(library['posts'])} posts, {len(report)} files. Report: scripts/import-blogs.report.txt")


if __name__ == "__main__":
    main()
