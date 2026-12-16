# Translation glossary and rules

Source: `messages/en/*.json`. Target: `messages/<locale>/*.json` with **identical structure**.

## Never change
- JSON keys, array lengths and order.
- Placeholders `{name}` and rich-text tags `<b>…</b>`, `<muted>…</muted>`, `<mail></mail>` etc. — keep them exactly, translate only the text between them.
- Technical values inside doc content: `key`, `id`, `video`, `href`, `type` fields, and any value that is a path (`/inventory`), anchor or code.
- Brand / product names: CaratLogic (always one word), CaratLogic Inventory, CaratLogic KYC, Emmy (the website chat assistant; refer to her as female where the language needs a gender), RapNet, Rapaport, Rapaport Trade, VDB, Nivoda, IDEX, Peppol, KSeF, GST, WhatsApp, Excel, PDF, QR, RFID, CSV, API, GIA, IGI, HRD.
- Prices and figures (€150, +€25, 17, 5,669.08 ct), e-mail, phone, demo company names (Shah Diamonds …), stock IDs and stone specs (RD 1.02ct · F · VS1), grading codes (D, VS1, 4Cs).

## Tone
B2B software for diamond, gemstone and jewellery traders (the company is based in Antwerp, Belgium). Clear, professional, concise; same length and rhythm as the English where possible (UI labels and buttons must stay short). Formal address:
- nl: "u" / "uw" (Belgian-friendly standard Dutch)
- fr: "vous"
- de: "Sie"
- it: "Lei" (or impersonal phrasing)
- es: "usted"

## Trade terms (keep consistent across all files)
| English | nl | fr | de | it | es |
|---|---|---|---|---|---|
| memo / on memo | memo / in memo | mémo / en mémo (confié) | Memo / in Kommission (Memo) | memo / in conto visione | memo / en consignación (memo) |
| Memo Out / Memo In / Hold | Memo uit / Memo in / Reservering | Mémo sortant / Mémo entrant / Réservation | Memo aus / Memo ein / Reservierung | Memo in uscita / Memo in entrata / Riserva | Memo de salida / Memo de entrada / Reserva |
| parcel (of stones) | partij | lot | Partie | lotto | lote |
| stone | steen | pierre | Stein | pietra | piedra |
| gemstone / coloured gemstone | edelsteen / gekleurde edelsteen | pierre précieuse / pierre de couleur | Edelstein / Farbedelstein | gemma / gemma colorata | gema / gema de color |
| lab-grown diamond | labgekweekte diamant | diamant de laboratoire | im Labor gezüchteter Diamant | diamante sintetico (coltivato in laboratorio) | diamante cultivado en laboratorio |
| inventory / stock | voorraad | inventaire / stock | Bestand / Lager | inventario / magazzino | inventario / stock |
| layout | layout | composition (layout) | Layout | layout | composición (layout) |
| proforma invoice | pro-formafactuur | facture pro forma | Proformarechnung | fattura proforma | factura proforma |
| credit note / debit note | creditnota / debetnota | note de crédit / note de débit | Gutschrift / Lastschrift | nota di credito / nota di debito | nota de crédito / nota de débito |
| quotation | offerte | devis | Angebot | preventivo | presupuesto |
| business contacts | zakelijke contacten | contacts professionnels | Geschäftskontakte | contatti commerciali | contactos comerciales |
| KYC | KYC | KYC | KYC | KYC | KYC |
| Book a demo | Plan een demo | Réserver une démo | Demo buchen | Prenota una demo | Reservar una demo |
| Get started | Aan de slag | Commencer | Jetzt starten | Inizia | Empezar |
| e-invoicing | e-facturatie | facturation électronique | E-Rechnung | fatturazione elettronica | facturación electrónica |

Legal pages (privacy, terms): translate faithfully and completely; do not summarise or soften obligations.
SEO `meta.title`: keep the "| CaratLogic" suffix.
