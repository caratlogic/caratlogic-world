import type { CSSProperties, ReactNode } from "react";

/* Shared content for the Carat Logic Inventory product page (InventoryPage.dc.html / InventoryPageMobile.dc.html). */

const chip = (bg: string, fg: string): CSSProperties => ({ display: "inline-block", padding: "3px 9px", borderRadius: 999, fontSize: 11, fontWeight: 600, whiteSpace: "nowrap", background: bg, color: fg });
const G = chip("#e3f1e7", "#245c3e");
const A = chip("#fdf0d8", "#8a5300");
const R = chip("#fde7e7", "#a12c2c");
const B = chip("#e6eefc", "#1f4fa8");

/** Tally stats; labels are `inventory.tally.stats` (same order). */
export const TALLY: { value: string; numStyle: CSSProperties }[] = [
    { value: "248", numStyle: { fontSize: 24, fontWeight: 700, color: "#245c3e" } },
    { value: "12", numStyle: { fontSize: 24, fontWeight: 700, color: "#8a5300" } },
    { value: "3", numStyle: { fontSize: 24, fontWeight: 700, color: "#a12c2c" } },
];

/** Tally rows; location and status text are `inventory.tally.rows` (same order). */
export const TALLY_ROWS: { id: string; style: CSSProperties }[] = [
    { id: "DM-1042", style: G },
    { id: "GM-0381", style: A },
    { id: "PR-0117", style: R },
    { id: "DM-1088", style: B },
];

/* ---------- memo management (design block 4: memo video + four cards) ---------- */

/** Memo card icons; tag / title / text are `inventory.memo.cards` (same order). */
export const MEMO_ICONS: ReactNode[] = [
    (<><path d="M7 17 17 7" /><path d="M8 7h9v9" /></>),
    (<><path d="M9 14 4 9l5-5" /><path d="M4 9h11a5 5 0 0 1 0 10h-3" /></>),
    (<><path d="M17 7 7 17" /><path d="M16 17H7V8" /></>),
    (<><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></>),
];

/* ---------- invoicing & transactions card (design block 5) ---------- */

export const INVOICING_HREF = "/features/invoicing-transactions";

/* ---------- copy shapes read with t.raw (messages/en/inventory.json) ---------- */

export type TextCard = { title: string; desc: string };
export type MemoCardCopy = { tag: string; title: string; desc: string };
export type TallyRowCopy = { loc: string; status: string };

/* ---------- feature blocks ---------- */

export type BlockKey = "diamond" | "gem" | "control";
/** Feature rows; tag / title / intro / bullets are `inventory.blocks.<key>` (bullet icons in the same order). */
export type Block = { key: BlockKey; href: string; icons: ReactNode[] };
export type BlockCopy = { tag: string; title: string; intro: string; bullets: TextCard[] };

export const BLOCKS: Block[] = [
    {
        key: "diamond",
        href: "/features/diamond-inventory",
        icons: [
            (<><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>),
            (<><circle cx="12" cy="9" r="5" /><path d="m9 13-2 8 5-3 5 3-2-8" /></>),
            (<><path d="M12 15V3" /><path d="m7 8 5-5 5 5" /><path d="M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4" /></>),
        ],
    },
    {
        key: "gem",
        href: "/features/gem-inventory",
        icons: [
            (<><path d="M6 3h12l4 6-10 12L2 9z" /><path d="M2 9h20" /></>),
            (<><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="9" cy="10" r="2" /><path d="m21 16-5-5-8 8" /></>),
            (<><path d="M12 2 2 7l10 5 10-5z" /><path d="m2 12 10 5 10-5" /><path d="m2 17 10 5 10-5" /></>),
        ],
    },
    {
        key: "control",
        href: "#",
        icons: [
            (<><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></>),
            (<><path d="M4 7V5a1 1 0 0 1 1-1h2" /><path d="M17 4h2a1 1 0 0 1 1 1v2" /><path d="M20 17v2a1 1 0 0 1-1 1h-2" /><path d="M7 20H5a1 1 0 0 1-1-1v-2" /><path d="M8 8v8M12 8v8M16 8v8" /></>),
            (<><path d="M3 21V10l6 4V10l6 4V6l6 4v11z" /><path d="M3 21h18" /></>),
        ],
    },
];

export const DIAMOND_SHOT = "/design/4ab4f19bef96cbb04e1be7acf468e253.png";
export const GEM_SHOT = "/design/e5a1514f91ab1fcbfab688c2326f4ede.png";
