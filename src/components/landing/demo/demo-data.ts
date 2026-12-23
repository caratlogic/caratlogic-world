/*
 * The sample book the hero's live demo works on, laid out the way the product's own screens are: a view of Gem
 * Inventory (newest first), the Business Overview cards and capital bar, and what the cursor adds, labels, edits,
 * sends on memo, invoices and imports. Sample figures, and they add up: every step's money and carats end up on
 * the overview. Shown in the app's own language (English), like the screenshots elsewhere on the site.
 */

/** The demo's chapters, in the order they play (the dock under the frame jumps to any of them). */
export const STEPS = ["add", "barcode", "edit", "memo", "invoice", "import", "overview"] as const;
export type Step = (typeof STEPS)[number];

/** Each chapter's icon, and about how long it plays (for the dock's progress). */
export const STEP_ICON: Record<Step, string> = { add: "plus", barcode: "barcode", edit: "pencil", memo: "send", invoice: "invoice", import: "upload", overview: "pie" };
export const STEP_MS: Record<Step, number> = { add: 18600, barcode: 7300, edit: 8650, memo: 14000, invoice: 13500, import: 20200, overview: 13400 };

export type GemType = "Ruby" | "Sapphire" | "Emerald" | "Spinel" | "Tanzanite" | "Tourmaline" | "Aquamarine" | "Garnet";
export type Shape = "Oval" | "Cushion" | "Pear" | "Heart" | "Round" | "Asscher" | "Emerald";
export type StockType = "Single" | "Parcel" | "Pair";
export type Ownership = "Owned" | "Memo In";
export type Status = "In Stock" | "Memo Out" | "Sold";

export type Gem = {
    id: string;
    type: GemType;
    shape: Shape;
    kind: StockType;
    carat: string;
    /** Cost price per carat. */
    cost: string;
    own: Ownership;
    status: Status;
    /** The colour tag some stones carry beside their stock ID. */
    dot?: "green" | "red";
};

const START_ROWS: Gem[] = [
    { id: "GM-1010", type: "Emerald", shape: "Emerald", kind: "Pair", carat: "2.41", cost: "3,250", own: "Memo In", status: "In Stock", dot: "green" },
    { id: "GM-1009", type: "Ruby", shape: "Oval", kind: "Single", carat: "2.50", cost: "2,400", own: "Owned", status: "In Stock" },
    { id: "GM-1008", type: "Tanzanite", shape: "Pear", kind: "Single", carat: "4.00", cost: "1,350", own: "Owned", status: "In Stock" },
    { id: "GM-1007", type: "Spinel", shape: "Cushion", kind: "Single", carat: "2.20", cost: "1,600", own: "Owned", status: "Memo Out" },
    { id: "GM-1006", type: "Tourmaline", shape: "Oval", kind: "Single", carat: "3.05", cost: "950", own: "Memo In", status: "In Stock" },
    { id: "GM-1005", type: "Aquamarine", shape: "Emerald", kind: "Single", carat: "5.61", cost: "310", own: "Owned", status: "In Stock" },
    { id: "GM-1004", type: "Garnet", shape: "Round", kind: "Parcel", carat: "21.80", cost: "640", own: "Memo In", status: "In Stock" },
    { id: "GM-1003", type: "Sapphire", shape: "Heart", kind: "Single", carat: "1.92", cost: "2,100", own: "Owned", status: "Memo Out", dot: "red" },
    { id: "GM-1002", type: "Ruby", shape: "Round", kind: "Parcel", carat: "17.00", cost: "1,150", own: "Owned", status: "In Stock" },
    { id: "GM-1001", type: "Emerald", shape: "Asscher", kind: "Single", carat: "1.00", cost: "3,200", own: "Owned", status: "In Stock", dot: "green" },
];
const START_TOTAL = 325;

/** The stone the cursor adds, then labels and invoices, and what it types for it (per carat, in dollars). */
export const NEW_GEM: Gem = { id: "GM-1011", type: "Sapphire", shape: "Cushion", kind: "Single", carat: "3.12", cost: "4,850", own: "Owned", status: "In Stock" };
export const NEW_INPUT = { seq: "1011", carat: "3.12", cost: "4850", sell: "5900" };

/** The stone whose cost per carat is edited: 1,350 → 1,480. */
export const EDIT_ID = "GM-1008";
export const EDIT = { cost: "1350", newCost: "1480", shown: "1,480", sell: "2100", retail: "2400", code: "PC-1008" };

/** The two documents: a memo for GM-1009, and the invoice for the new stone (3.12 ct × $5,900). */
export type Doc = "memo" | "invoice";
export const DOCS: Record<Doc, { no: string; gem: Gem; price: string; total: string; typed: string; customers: { name: string; code: string; place: string; date: string }[]; days: number }> = {
    memo: {
        no: "M-1043",
        gem: START_ROWS[1],
        price: "3,100",
        total: "7,750.00",
        typed: "Or",
        customers: [
            { name: "Orchid Jewels", code: "ORJW", place: "Antwerp, Belgium", date: "12/11/2026" },
            { name: "Orion Gem Traders", code: "ORGT", place: "Bangkok, Thailand", date: "11/24/2026" },
        ],
        days: 14,
    },
    invoice: {
        no: "INV-2322",
        gem: NEW_GEM,
        price: "5,900",
        total: "18,408.00",
        typed: "Sha",
        customers: [
            { name: "Shah Diamonds", code: "SHDM", place: "Mumbai, India", date: "12/15/2026" },
            { name: "Shapur & Sons", code: "SHPS", place: "London, United Kingdom", date: "10/02/2026" },
        ],
        days: 30,
    },
};

/** The stock sheet: 24 stones, 70.36 ct, every row valid; the first four show at the top of the list. */
export const IMPORT = { file: "gem-stock-dec.xlsx", count: 24, carats: "70.36", size: "18 KB" };
export const IMPORTED_ROWS: Gem[] = [
    { id: "GM-1015", type: "Aquamarine", shape: "Pear", kind: "Parcel", carat: "6.40", cost: "310", own: "Owned", status: "In Stock" },
    { id: "GM-1014", type: "Emerald", shape: "Emerald", kind: "Single", carat: "2.21", cost: "3,850", own: "Owned", status: "In Stock" },
    { id: "GM-1013", type: "Spinel", shape: "Cushion", kind: "Single", carat: "1.86", cost: "1,900", own: "Owned", status: "In Stock" },
    { id: "GM-1012", type: "Tourmaline", shape: "Oval", kind: "Single", carat: "4.10", cost: "520", own: "Owned", status: "In Stock" },
];

/** Gem Inventory as it stands when a chapter starts: everything the chapters before it have done. */
export function bookAt(step: Step): { rows: Gem[]; total: number } {
    const at = STEPS.indexOf(step);
    const past = (s: Step) => at > STEPS.indexOf(s);
    let rows = START_ROWS;
    const patch = (id: string, p: Partial<Gem>) => (rows = rows.map((g) => (g.id === id ? { ...g, ...p } : g)));
    if (past("add")) rows = [NEW_GEM, ...rows];
    if (past("edit")) patch(EDIT_ID, { cost: EDIT.shown });
    if (past("memo")) patch(DOCS.memo.gem.id, { status: "Memo Out" });
    if (past("invoice")) patch(NEW_GEM.id, { status: "Sold" });
    if (past("import")) rows = [...IMPORTED_ROWS, ...rows];
    return { rows, total: START_TOTAL + (past("add") ? 1 : 0) + (past("import") ? IMPORT.count : 0) };
}

/** The two cards beside the frame, as they stand when a chapter starts. */
export type Ledger = { stock: readonly [number, string]; memo: readonly [number, string]; value: number };
export function ledgerAt(step: Step): Ledger {
    const at = STEPS.indexOf(step);
    const past = (s: Step) => at > STEPS.indexOf(s);
    return {
        stock: past("import") ? [333, "5,739.44"] : past("invoice") || !past("add") ? [309, "5,669.08"] : [310, "5,672.20"],
        memo: past("memo") ? [65, "1,492.20"] : [64, "1,489.70"],
        value: past("import") ? 2.3 : 2.1,
    };
}

/** Business Overview cards, in the product's order: the value and the line under it, before and after the run. */
export type Tone = "deep" | "green" | "orange" | "purple" | "blue" | "red";
export type Kpi = { label: string; icon: string; tone: Tone; from: number; to: number; sub: [string, string] };
export const KPIS: Kpi[] = [
    { label: "Net worth at cost", icon: "scale", tone: "deep", from: 1988420, to: 2134615, sub: ["Available stock + memo out + partner share", "Available stock + memo out + partner share"] },
    { label: "Memo In stock", icon: "inbox", tone: "orange", from: 160530, to: 160530, sub: ["12 memos · 31 stock · 412.60 ct", "12 memos · 31 stock · 412.60 ct"] },
    { label: "Partner stock share", icon: "users", tone: "purple", from: 96420, to: 96420, sub: ["22 stock · 271.71 ct", "22 stock · 271.71 ct"] },
    { label: "All stock at cost", icon: "wallet", tone: "blue", from: 2148950, to: 2295145, sub: ["309 stock · 5,669.08 ct", "333 stock · 5,739.44 ct"] },
    { label: "Partner stock · my share", icon: "handshake", tone: "purple", from: 48210, to: 48210, sub: ["50% of 22 stock", "50% of 22 stock"] },
    { label: "Out on memo", icon: "send", tone: "blue", from: 1204800, to: 1210800, sub: ["64 memos · 98 stock · 1,489.70 ct", "65 memos · 99 stock · 1,492.20 ct"] },
    { label: "Stock in office at cost", icon: "packageCheck", tone: "green", from: 735410, to: 875605, sub: ["158 stock · 3,495.07 ct", "181 stock · 3,562.93 ct"] },
    { label: "Receivables outstanding", icon: "card", tone: "red", from: 612480, to: 630888, sub: ["91 invoices · 137 stock · 1,021.35 ct", "92 invoices · 138 stock · 1,024.47 ct"] },
];

/** The capital bar: every dollar of stock, valued at cost (its parts add up to "All stock at cost"). */
export type CapPart = { label: string; colour: string; from: number; to: number; pct: [number, number]; ct: [string, string] };
export const CAPITAL: CapPart[] = [
    { label: "Owned stock", colour: "#3a9c66", from: 735410, to: 875605, pct: [34, 38], ct: ["3,495.07 ct", "3,562.93 ct"] },
    { label: "Out on memo", colour: "#3f7dcf", from: 1204800, to: 1210800, pct: [56, 53], ct: ["1,489.70 ct", "1,492.20 ct"] },
    { label: "Partner", colour: "#b54afc", from: 48210, to: 48210, pct: [2, 2], ct: ["271.71 ct", "271.71 ct"] },
    { label: "Stock held on Memo In", colour: "#ea580c", from: 160530, to: 160530, pct: [7, 7], ct: ["412.60 ct", "412.60 ct"] },
];
export const CAPITAL_TOTAL = [2148950, 2295145] as const;

/** "$ 15,132.00": how the product writes money. */
export const money = (n: number, decimals = 0) => `$ ${n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}`;

/**
 * Code 39, the barcode on stone labels: each character is 9 elements (bar, space, bar, …), 3 of them wide.
 * Enough of the table for stock IDs (digits, capitals, "-") and the start/stop "*".
 */
const CODE39: Record<string, string> = {
    "0": "nnnwwnwnn", "1": "wnnwnnnnw", "2": "nnwwnnnnw", "3": "wnwwnnnnn", "4": "nnnwwnnnw",
    "5": "wnnwwnnnn", "6": "nnwwwnnnn", "7": "nnnwnnwnw", "8": "wnnwnnwnn", "9": "nnwwnnwnn",
    A: "wnnnnwnnw", B: "nnwnnwnnw", C: "wnwnnwnnn", D: "nnnnwwnnw", E: "wnnnwwnnn", F: "nnwnwwnnn",
    G: "nnnnnwwnw", H: "wnnnnwwnn", I: "nnwnnwwnn", J: "nnnnwwwnn", K: "wnnnnnnww", L: "nnwnnnnww",
    M: "wnwnnnnwn", N: "nnnnwnnww", O: "wnnnwnnwn", P: "nnwnwnnwn", Q: "nnnnnnwww", R: "wnnnnnwwn",
    S: "nnwnnnwwn", T: "nnnnwnwwn", U: "wwnnnnnnw", V: "nwwnnnnnw", W: "wwwnnnnnn", X: "nwnnwnnnw",
    Y: "wwnnwnnnn", Z: "nwwnwnnnn", "-": "nwnnnnwnw", "*": "nwnnwnwnn",
};

/** Bars of a Code 39 barcode for `text`, as [x, width] pairs, and the total width (narrow = 1). */
export function code39(text: string, wide = 2.6): { bars: [number, number][]; width: number } {
    const bars: [number, number][] = [];
    let x = 0;
    for (const ch of `*${text.toUpperCase()}*`) {
        const p = CODE39[ch];
        if (!p) continue;
        for (let i = 0; i < 9; i++) {
            const w = p[i] === "w" ? wide : 1;
            if (i % 2 === 0) bars.push([x, w]);
            x += w;
        }
        x += 1; // the narrow gap between characters
    }
    return { bars, width: x - 1 };
}
