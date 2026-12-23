import { memo, useEffect, useRef, useState, type ReactNode } from "react";
import { animate } from "motion/react";
import { GemArt } from "./DemoGems";
import { Ic } from "./DemoIcons";
import { CAPITAL, CAPITAL_TOTAL, EDIT, IMPORT, IMPORTED_ROWS, KPIS, money, type Gem } from "./demo-data";
import type { FormField, FormState, ImportStage, Menu, State } from "./demo-state";

/*
 * The CaratLogic app's screens, rebuilt from the product itself (its sizes, type, colours and wording) for the
 * hero's live demo. They only draw the state they are given. `data-d` marks what the cursor can go to; nothing in
 * here can be focused, because the whole demo is one picture to assistive technology.
 */

const flag = (on: boolean | null | undefined) => (on ? "" : undefined);

/* ---------- frame of the app: sidebar and top bar */

const GROUPS = [
    {
        key: "dash",
        icon: "pie",
        label: "Dashboard",
        kids: [
            ["briefcase", "Business Overview", "nav-overview"],
            ["handshake", "Memo Exposure"],
            ["gem", "Partner Analytics"],
            ["box", "Inventory"],
        ],
    },
    {
        key: "inv",
        icon: "box",
        label: "Inventory Management",
        kids: [
            ["gem", "Gem Inventory", "nav-gems"],
            ["diamond", "Diamond Inventory"],
            ["layers", "Layout Management"],
            ["box", "Inventory Tally"],
        ],
    },
] as const;

function NavItem({ icon, label }: { icon: string; label: string }) {
    return (
        <div className="ad-nav">
            <Ic n={icon} />
            {label}
            <span className="ad-chev">
                <Ic n="right" />
            </span>
        </div>
    );
}

export const Sidebar = memo(function Sidebar({ screen, dash, inv }: { screen: State["screen"]; dash: boolean; inv: boolean }) {
    return (
        <aside className="ad-side">
            <div className="ad-logo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/design/a0624d387c799bef34880b03ced88e69.webp" alt="" width={85} height={28} />
                <Ic n="panel" size={18} />
            </div>
            <div className="ad-sec">Main menu</div>
            {GROUPS.map((g) => {
                const here = (g.key === "dash") === (screen === "overview");
                const open = g.key === "dash" ? dash : inv;
                return (
                    <div key={g.key} className="ad-group" data-here={flag(here)} data-open={flag(open)}>
                        <div className="ad-group-row">
                            <i className="ad-group-bar" />
                            <div className="ad-nav" data-d={`nav-${g.key}`}>
                                <Ic n={g.icon} />
                                {g.label}
                                <span className="ad-chev">
                                    <Ic n="right" />
                                </span>
                            </div>
                        </div>
                        <div className="ad-kids">
                            <div className="ad-kids-in">
                                {g.kids.map(([icon, label, d], i) => (
                                    <div key={label} className="ad-kid" data-d={d} data-active={flag(here && i === 0)}>
                                        <Ic n={icon} />
                                        {label}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                );
            })}
            <NavItem icon="factory" label="Manufacturing" />
            <NavItem icon="archive" label="Archive Inventory" />
            <NavItem icon="handshake" label="Customers & Partners" />
            <div className="ad-sec ad-sec-2">Operations</div>
            <NavItem icon="dollar" label="Financial Operations" />
            <NavItem icon="briefcase" label="Business Operations" />
            <div className="ad-sec ad-sec-2">Customization</div>
            <NavItem icon="gear" label="Settings" />
        </aside>
    );
});

const CRUMBS: Record<string, string[]> = {
    overview: ["Business Overview"],
    gems: ["Gem Inventory"],
    import: ["Gem Inventory"],
    add: ["Inventory Management", "Gem Inventory", "Add New Gem"],
    edit: ["Inventory Management", "Gem Inventory", "Edit Gem"],
};

export const TopBar = memo(function TopBar({ at }: { at: string }) {
    const crumbs = CRUMBS[at];
    return (
        <div className="ad-top">
            <div key={at} className="ad-crumbs" data-deep={flag(crumbs.length > 1)}>
                {crumbs.map((c, i) => (
                    <span key={c}>
                        {i > 0 && <Ic n="right" size={14} />}
                        {c}
                    </span>
                ))}
            </div>
            <div className="ad-top-r">
                <span className="ad-cmd">
                    <Ic n="search" />
                    <kbd>⌘ K</kbd>
                </span>
                <Ic n="scan" size={20} />
                <Ic n="grid" size={20} />
                <Ic n="moon" size={20} />
                <span className="ad-bell">
                    <Ic n="bell" size={20} />
                </span>
                <span className="ad-avatar">CA</span>
            </div>
        </div>
    );
});

/* ---------- Business Overview */

/** A figure that counts to its new value when the run moves it. */
function Figure({ v, className }: { v: number; className: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const prev = useRef(v);
    // React renders the first value only; the effect writes every change after it, so the count can run
    const [first] = useState(() => money(v));
    useEffect(() => {
        const el = ref.current;
        const from = prev.current;
        prev.current = v;
        if (!el || from === v) return;
        if (v < from) {
            el.textContent = money(v); // back to the start, while the screen is faded out
            return;
        }
        const c = animate(from, v, { duration: 1.7, ease: [0.16, 1, 0.3, 1], onUpdate: (x) => (el.textContent = money(Math.round(x))) });
        return () => c.stop();
    }, [v]);
    return (
        <div ref={ref} className={className}>
            {first}
        </div>
    );
}

export const Overview = memo(function Overview({ on, after }: { on: boolean; after: boolean }) {
    const [today] = useState(() => new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(new Date()));
    const n = after ? 1 : 0;
    return (
        <div className="ad-screen ad-overview" data-on={flag(on)}>
            <div className="ad-head">
                <div>
                    <div className="ad-h1">Business Overview</div>
                    <div className="ad-sub">Gem capital, memo exposure and receivables</div>
                </div>
                <div className="ad-head-r">
                    <span className="ad-btn ad-btn-sq ad-btn-sm">
                        <Ic n="refresh" />
                    </span>
                    <span className="ad-seg">
                        <span data-on="">At cost</span>
                        <span>At selling</span>
                    </span>
                    <span className="ad-seg">
                        <span data-on="">
                            <Ic n="gem" size={14} />
                            Gem
                        </span>
                        <span>
                            <Ic n="diamond" size={14} />
                            Diamond
                        </span>
                    </span>
                </div>
            </div>
            <div className="ad-kpis">
                {KPIS.map((k, i) => (
                    <div key={k.label} className="ad-kpi" data-d={`kpi-${i}`} data-moved={flag(after && k.from !== k.to)}>
                        <span className="ad-grip">
                            <Ic n="grip" size={14} />
                        </span>
                        <span className="ad-kpi-ic" data-tone={k.tone}>
                            <Ic n={k.icon} />
                        </span>
                        <div className="ad-kpi-l">{k.label}</div>
                        <Figure v={after ? k.to : k.from} className="ad-kpi-v" />
                        <div key={k.sub[0] === k.sub[1] ? 0 : n} className="ad-kpi-s">
                            {k.sub[n]}
                        </div>
                    </div>
                ))}
            </div>
            <div className="ad-panel">
                <div className="ad-panel-h">
                    <div>
                        <div className="ad-panel-t">
                            Capital position <Ic n="info" size={14} />
                        </div>
                        <div className="ad-sub ad-sub-s">Every dollar the business is standing behind, valued at cost, as at {today}</div>
                    </div>
                    <Figure v={CAPITAL_TOTAL[n]} className="ad-panel-v" />
                </div>
                <div className="ad-panel-b">
                    <div className="ad-cap" data-d="capital">
                        {CAPITAL.map((c) => (
                            <span key={c.label} style={{ background: c.colour, flexGrow: (after ? c.to : c.from) / 10000 }} />
                        ))}
                    </div>
                    <div className="ad-legend">
                        {CAPITAL.map((c) => (
                            <span key={c.label}>
                                <i style={{ background: c.colour }} />
                                <b>{c.label}</b>
                                <span>
                                    {money(after ? c.to : c.from)} · {c.pct[n]}%
                                </span>
                                <em>{c.ct[n]}</em>
                            </span>
                        ))}
                    </div>
                </div>
            </div>
            <div className="ad-panel">
                <div className="ad-panel-h">
                    <div>
                        <div className="ad-panel-t">
                            Partner exposure <Ic n="info" size={14} />
                        </div>
                        <div className="ad-sub ad-sub-s">Who is in, and for how much, across this book&apos;s partners</div>
                    </div>
                    <div className="ad-sub ad-sub-s">22 of 22 stones configured</div>
                </div>
                <div className="ad-panel-b" />
            </div>
        </div>
    );
});

/* ---------- Gem Inventory */

type MenuItem = { icon: string; label: string; d?: string; count?: number; more?: boolean; needs?: boolean; red?: boolean } | "line" | { group: string };

const menuItems = (kind: "add" | "ops" | "more" | "row", picked: number, total: number): MenuItem[] => {
    if (kind === "add")
        return [
            { icon: "plus", label: "Add manually", d: "menu-manual" },
            { icon: "fileBadge", label: "Add by certificate" },
        ];
    if (kind === "more")
        return [
            { icon: "fields", label: "Additional Fields" },
            { group: "VDB" },
            { icon: "send", label: "Push to VDB" },
            { group: "Import" },
            { icon: "folderDown", label: "Import CSV", d: "menu-import" },
        ];
    if (kind === "row")
        return [
            { icon: "eye", label: "View Details" },
            { icon: "share", label: "Share" },
            { icon: "hourglass", label: "Hold" },
            { icon: "edit", label: "Edit Gem", d: "menu-edit" },
            { icon: "trash", label: "Delete", red: true },
        ];
    return [
        { icon: "file", label: "Create Quotation", needs: true },
        { icon: "file", label: "Create Invoice", d: "menu-invoice", needs: true },
        { icon: "box", label: "Create Memo Out", d: "menu-memo", needs: true },
        { icon: "hourglass", label: "Create Hold", needs: true },
        { icon: "box", label: "Create Proforma Invoice", needs: true },
        "line",
        { icon: "share", label: "Share Selected", count: picked, needs: true },
        { icon: "barcode", label: "Print Barcode", d: "menu-barcode", count: picked, needs: true },
        { icon: "userCheck", label: "Assign Ownership", count: picked, needs: true },
        "line",
        { icon: "downLine", label: "Import" },
        { icon: "upLine", label: "Export Selected", count: picked, more: true, needs: true },
        { icon: "upLine", label: "Export All", count: total, more: true },
    ];
};

function MenuList({ kind, picked = 0, total = 0, top }: { kind: "add" | "ops" | "more" | "row"; picked?: number; total?: number; top?: number }) {
    return (
        <div className={`ad-menu ad-menu-${kind}`} style={top === undefined ? undefined : { top }}>
            {menuItems(kind, picked, total).map((m, i) =>
                m === "line" ? (
                    <i key={i} className="ad-menu-line" />
                ) : "group" in m ? (
                    <div key={m.group} className="ad-menu-group">
                        {m.group}
                    </div>
                ) : (
                    <div key={m.label} className="ad-mi" data-d={m.d} data-off={flag(m.needs && !picked)} data-red={flag(m.red)}>
                        <Ic n={m.icon} />
                        {m.label}
                        {m.count !== undefined && <span className="ad-count">{m.count}</span>}
                        {m.more && <Ic n="right" />}
                    </div>
                ),
            )}
        </div>
    );
}

function Sorter({ dir }: { dir?: "down" }) {
    return (
        <svg className="ad-sorter" width="8" height="12" viewBox="0 0 8 12" aria-hidden="true">
            <path d="M4 0l3.500 4.500h-7z" />
            <path d="M4 12l3.500-4.500h-7z" data-on={flag(dir === "down")} />
        </svg>
    );
}

export function GemTile({ g, size = 28 }: { g: Gem; size?: number }) {
    return (
        <span className="ad-tile" style={{ width: size, height: size }}>
            <GemArt type={g.type} shape={g.shape} size={Math.round(size * 0.8)} />
        </span>
    );
}

const Row = memo(function Row({ g, fresh, order, checked, live }: { g: Gem; fresh: boolean; order: number; checked: boolean; live: boolean }) {
    return (
        <div className="ad-tr" data-d={`row-${g.id}`} data-memo={flag(g.own === "Memo In")} data-fresh={flag(fresh)} data-checked={flag(checked)} style={fresh ? { animationDelay: `${order * 70}ms` } : undefined}>
            <span className="ad-td ad-c">
                <Ic n="pencil" />
            </span>
            <span className="ad-td ad-c">
                <span className="ad-box" data-d={`check-${g.id}`} data-on={flag(checked)}>
                    <Ic n="check" size={12} stroke={3.2} />
                </span>
            </span>
            <span className="ad-td">
                <i className="ad-dot" data-c={g.dot} />
                <span className="ad-id">{g.id}</span>
            </span>
            <span className="ad-td">
                <GemTile g={g} />
            </span>
            <span className="ad-td ad-b">{g.type}</span>
            <span className="ad-td ad-b">{g.shape}</span>
            <span className="ad-td">
                <span className="ad-chip" data-k={g.kind}>
                    {g.kind}
                </span>
            </span>
            <span className="ad-td ad-b ad-num">{g.carat}</span>
            <span className="ad-td ad-b ad-num">
                <span key={g.cost} className={live ? "ad-swap" : undefined}>
                    {g.cost}
                </span>
            </span>
            <span className="ad-td">
                <span className="ad-chip ad-own" data-k={g.own}>
                    {g.own}
                </span>
            </span>
            <span className="ad-td">
                <span key={g.status} className={`ad-chip${live ? " ad-swap" : ""}`} data-k={g.status}>
                    {g.status}
                </span>
            </span>
            <span className="ad-td ad-c ad-last">
                <span className="ad-dots" data-d={`more-${g.id}`}>
                    <Ic n="dots" />
                </span>
            </span>
        </div>
    );
});

export const Inventory = memo(function Inventory({ on, rows, total, fresh, checked, menu }: { on: boolean; rows: Gem[]; total: number; fresh: string[]; checked: string[]; menu: Menu }) {
    const rowMenu = typeof menu === "object" && menu ? rows.findIndex((g) => g.id === menu.row) : -1;
    return (
        <div className="ad-screen ad-inventory" data-on={flag(on)}>
            <div className="ad-tools">
                <span className="ad-btn ad-btn-sq" data-green="">
                    <Ic n="refresh" />
                </span>
                <span className="ad-btn">
                    <Ic n="sliders" /> Manage View <Ic n="down" />
                </span>
                <span className="ad-anchor">
                    <span className="ad-btn" data-d="ops" data-open={flag(menu === "ops")}>
                        <Ic n="route" /> Operations <Ic n="down" />
                    </span>
                    {menu === "ops" && <MenuList kind="ops" picked={checked.length} total={total} />}
                </span>
                <span className="ad-anchor">
                    <span className="ad-btn" data-d="more" data-open={flag(menu === "more")}>
                        <Ic n="wrench" /> More Actions <Ic n="down" />
                    </span>
                    {menu === "more" && <MenuList kind="more" />}
                </span>
                <span className="ad-anchor">
                    <span className="ad-btn ad-btn-go" data-d="add" data-open={flag(menu === "add")}>
                        <Ic n="plus" /> Add Gem <Ic n="down" />
                    </span>
                    {menu === "add" && <MenuList kind="add" />}
                </span>
            </div>
            <div className="ad-filters">
                <span className="ad-search">
                    <Ic n="search" />
                    Search stock ID
                </span>
                <span className="ad-btn">
                    <Ic n="funnel" /> Column filters
                </span>
                <span className="ad-btn">
                    <Ic n="filter" /> Advance Search
                </span>
                <span className="ad-btn">
                    <Ic n="bookmark" /> Saved searches <Ic n="down" />
                </span>
                <span className="ad-btn ad-btn-f">
                    <Ic n="funnel" /> Ownership
                </span>
                <span className="ad-btn ad-btn-f">
                    <Ic n="funnel" /> Status
                </span>
                <span className="ad-btn ad-btn-off">
                    <Ic n="reset" /> Reset all
                </span>
            </div>
            <div className="ad-table">
                <div className="ad-tr ad-th">
                    <span className="ad-td" />
                    <span className="ad-td ad-c">
                        <span className="ad-box" />
                    </span>
                    <span className="ad-td">
                        Stock ID <Sorter dir="down" />
                    </span>
                    <span className="ad-td">Image</span>
                    <span className="ad-td">
                        Gem Type <Sorter />
                    </span>
                    <span className="ad-td">Shape</span>
                    <span className="ad-td">Stock Type</span>
                    <span className="ad-td">Available Carat</span>
                    <span className="ad-td">Cost Price/Carat</span>
                    <span className="ad-td">Ownership Status</span>
                    <span className="ad-td">Status</span>
                    <span className="ad-td ad-c ad-last">Actions</span>
                </div>
                <div className="ad-rows">
                    {rows.slice(0, 11).map((g) => (
                        <Row key={g.id} g={g} fresh={fresh.includes(g.id)} order={fresh.length > 1 ? Math.max(0, fresh.indexOf(g.id)) : 0} checked={checked.includes(g.id)} live={on} />
                    ))}
                </div>
                <div className="ad-foot">
                    <span>
                        <b>{checked.length}</b> of{" "}
                        <span key={total} className="ad-swap">
                            {total}
                        </span>{" "}
                        rows Selected
                    </span>
                    <span className="ad-pages">
                        <span data-off="">
                            <Ic n="left" size={14} /> Previous
                        </span>
                        <span data-on="">1</span>
                        <span>2</span>
                        <span>3</span>
                        <span>4</span>
                        <span>
                            Next <Ic n="right" size={14} />
                        </span>
                        <span>
                            100/page <Ic n="down" size={14} />
                        </span>
                    </span>
                </div>
            </div>
            {rowMenu >= 0 && <MenuList kind="row" top={150 + (rowMenu + 1) * 46 - 1} />}
        </div>
    );
});

/* ---------- Add New Gem / Edit Gem */

const TABS = [
    ["gem", "Basic Properties", "basic"],
    ["palette", "Color Info"],
    ["price", "Pricing", "pricing"],
    ["users", "Ownership & Status"],
    ["fileBadge", "Certificate & Media"],
    ["layers", "Additional Feature"],
] as const;

const OPTIONS: Partial<Record<FormField, string[]>> = {
    type: ["Emerald", "Ruby", "Sapphire", "Spinel", "Tanzanite"],
    shape: ["Asscher", "Cushion", "Emerald", "Oval", "Pear"],
};

type FieldProps = {
    label: string;
    f?: FormField;
    form?: FormState;
    value?: string;
    ph?: string;
    /** A select: shows the chevron, and its list when open. */
    select?: boolean;
    /** The money sign in front, and what the figure under it adds up to. */
    total?: string;
    carat?: number;
    off?: boolean;
    star?: boolean;
    right?: ReactNode;
};

function Field({ label, f, form, value, ph, select, total, carat = 0, off, star, right }: FieldProps) {
    const v = (f && form?.v[f]) ?? value ?? "";
    const focus = !!f && form?.focus === f;
    const listed = !!f && form?.list === f;
    return (
        <div className="ad-field">
            <div className="ad-label">
                <span>
                    {label}
                    {star && <em>*</em>}
                </span>
                {right}
            </div>
            <div className="ad-input" data-d={f ? `f-${f}` : undefined} data-focus={flag(focus || listed)} data-off={flag(off)}>
                {total !== undefined && <span className="ad-pre">$</span>}
                {v ? <span data-sel={flag(!!f && form?.selected === f)}>{v}</span> : !focus && <span className="ad-ph">{ph}</span>}
                {focus && !select && <i className="ad-caret" />}
                {select && <Ic n="down" />}
            </div>
            {total !== undefined && (
                <div className="ad-under">
                    {total}: <b>{money(Number(v || 0) * carat, 2)}</b>
                </div>
            )}
            {listed && (
                <div className="ad-menu ad-list">
                    {(OPTIONS[f] ?? []).map((o) => (
                        <div key={o} className="ad-mi" data-d={`opt-${o}`} data-on={flag(v === o)}>
                            {o}
                            {v === o && <Ic n="check" />}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

const PerCarat = (
    <span className="ad-per">
        <b>Per Ct</b> <i /> Total
    </span>
);

export const GemForm = memo(function GemForm({ on, form }: { on: boolean; form: FormState | null }) {
    const add = form?.mode !== "edit";
    const kind = form?.gem?.kind ?? "Single";
    const carat = Number(form?.v.carat ?? form?.gem?.carat ?? 0);
    return (
        <div className="ad-screen ad-form" data-on={flag(on)}>
            <div className="ad-sheet">
                <div className="ad-tabs">
                    {TABS.map(([icon, label, id]) => (
                        <span key={label} className="ad-tab" data-d={id && `tab-${id}`} data-on={flag(id === (form?.tab ?? "basic"))}>
                            <Ic n={icon} />
                            {label}
                        </span>
                    ))}
                </div>
                <div className="ad-view">
                    {form && (
                        <div key={form.tab} className="ad-scroll" data-sy={form.scrolled ? 466 : 0} style={{ transform: `translateY(${form.scrolled ? -466 : 0}px)` }}>
                            <div className="ad-reopt">
                                <Ic n="refresh" size={14} /> Refresh options
                            </div>
                            {form.tab === "basic" ? (
                                <>
                                    <div className="ad-block ad-g2" data-top="">
                                        <Field
                                            label="Gem Type"
                                            f="type"
                                            form={form}
                                            ph="Select gem type"
                                            select
                                            star
                                            right={
                                                <span className="ad-link">
                                                    More info <Ic n="info" size={12} />
                                                </span>
                                            }
                                        />
                                        <Field label="Variety" ph="Select variety" select />
                                        {add ? (
                                            <div className="ad-field ad-stock">
                                                <div className="ad-label">
                                                    <span>Stock ID</span>
                                                    <span className="ad-link">
                                                        Use Prefix <i className="ad-switch" />
                                                    </span>
                                                </div>
                                                <div>
                                                    <div className="ad-input">
                                                        GM- <Ic n="down" />
                                                    </div>
                                                    <span className="ad-btn ad-btn-sq ad-btn-sm">
                                                        <Ic n="refresh" size={14} />
                                                    </span>
                                                    <div className="ad-input" data-d="f-seq" data-focus={flag(form.focus === "seq")}>
                                                        {form.v.seq ? <span>{form.v.seq}</span> : form.focus !== "seq" && <span className="ad-ph">Sequence (e.g., 1001)</span>}
                                                        {form.focus === "seq" && <i className="ad-caret" />}
                                                    </div>
                                                </div>
                                            </div>
                                        ) : (
                                            <Field label="Stock ID" value={form.gem?.id} off />
                                        )}
                                    </div>
                                    <div className="ad-block">
                                        <div className="ad-label">Stock Type</div>
                                        <div className="ad-radios">
                                            {["Single", "Parcel", "Set", "Pair"].map((k) => (
                                                <span key={k} data-on={flag(k === kind)}>
                                                    <i />
                                                    {k}
                                                </span>
                                            ))}
                                        </div>
                                        <div className="ad-label ad-label-2">Measurement</div>
                                        <div className="ad-g3">
                                            <Field label="Length (mm)" ph="Length" value={form.gem ? "11.20" : undefined} />
                                            <Field label="Width (mm)" ph="Width" value={form.gem ? "8.40" : undefined} />
                                            <Field label="Height (mm)" ph="Height" value={form.gem ? "6.10" : undefined} />
                                        </div>
                                    </div>
                                    <div className="ad-block ad-g2" data-wide="">
                                        <Field label="Shape" f="shape" form={form} ph="Select shape" select />
                                        <Field label="Color" ph="Select color" select />
                                        <Field label="Origin Country" ph="Select origin country" select />
                                        <Field label="Status" value="In Stock" select />
                                        <Field label="Available Carats" f="carat" form={form} ph="0" star />
                                        <Field label="In Stock Quantity" value="1" off />
                                        <div className="ad-field ad-area">
                                            <div className="ad-label">Description</div>
                                            <div className="ad-input">
                                                <span className="ad-ph">Enter Description</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="ad-block">
                                        <Field label="Treatment" ph="Select Treatment type" select />
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div className="ad-block ad-g2" data-wide="">
                                        <Field label="Cost Price Per Carat" f="cost" form={form} ph="0.00" total="Total Cost Price" carat={carat} right={PerCarat} />
                                        <Field label="Selling Price Per Carat" f="sell" form={form} ph="0.00" total="Total Selling Price" carat={carat} right={PerCarat} />
                                        <Field label="Retail Price Per Carat" value={add ? undefined : EDIT.retail} ph="0.00" total="Total Retail Price" carat={carat} right={PerCarat} />
                                        <Field label="Gem Expenses" ph="0.00" total="Total Gem Expenses" carat={carat} />
                                        <Field label="Discount (%)" ph="0" />
                                        <Field label="Price Code" value={add ? undefined : EDIT.code} ph="Price code" />
                                    </div>
                                    <div className="ad-block">
                                        <div className="ad-block-t">Additional Information</div>
                                        <div className="ad-sub ad-sub-s">Properties your team added. All of them are optional.</div>
                                        <div className="ad-g2">
                                            <Field label="Asking Price" />
                                            <Field label="Lot Number" />
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>
                    )}
                </div>
                <div className="ad-actions">
                    <span className="ad-btn ad-btn-soft">Cancel</span>
                    <span className="ad-actions-r">
                        {form?.tab === "pricing" && <span className="ad-btn ad-btn-line">Previous</span>}
                        <span className="ad-btn ad-btn-go">Next Step</span>
                        <span className="ad-btn ad-btn-line" data-d="save" data-busy={flag(form?.saving)}>
                            {form?.saving && <i className="ad-spin" />}
                            {add ? "Save Gem" : "Update Gem"}
                        </span>
                    </span>
                </div>
            </div>
        </div>
    );
});

/* ---------- Import Gem Inventory */

const IMPORT_STEPS = [
    ["Download template", "Get the sample file with required columns and format"],
    ["Fill in your data", "Add your gem records following the column structure"],
    ["Upload & validate", "We'll check every row and flag any issues before import"],
];

export const ImportPage = memo(function ImportPage({ on, stage }: { on: boolean; stage: ImportStage }) {
    const checked = stage === "valid" || stage === "importing";
    const busy = stage === "checking" || stage === "importing";
    return (
        <div className="ad-screen ad-import" data-on={flag(on)}>
            <div className="ad-back">
                <Ic n="arrowLeft" /> Back
            </div>
            <div className="ad-h1 ad-h1-m">Import Gem Inventory</div>
            <div className="ad-sub ad-sub-s">Upload an Excel file to bulk-add gems to your inventory</div>
            <div className="ad-imp">
                <div className="ad-drop" data-d="drop" data-has={flag(stage !== "empty")}>
                    {stage === "empty" ? (
                        <>
                            <Ic n="upload" size={36} stroke={1.5} />
                            <div>
                                <b>Click to upload</b> or drag and drop
                            </div>
                            <span>Excel files only (.xlsx, .xls) &nbsp;•&nbsp; Max: 10MB</span>
                        </>
                    ) : (
                        <div className="ad-got">
                            <span className="ad-got-ic">
                                <Ic n="sheet" size={24} stroke={1.8} />
                            </span>
                            <span>
                                <b>{IMPORT.file}</b>
                                <span>
                                    {IMPORT.count} rows · {IMPORT.size}
                                </span>
                            </span>
                            <span className="ad-got-ok">
                                <Ic n="check" size={14} stroke={3} />
                            </span>
                        </div>
                    )}
                </div>
                {checked ? (
                    <div className="ad-valid">
                        <div className="ad-valid-h">
                            <span className="ad-got-ok">
                                <Ic n="check" size={13} stroke={3} />
                            </span>
                            <b>{IMPORT.count} valid rows ready</b>
                            <span>0 issues found</span>
                        </div>
                        {IMPORTED_ROWS.map((g, i) => (
                            <div key={g.id} className="ad-valid-r" style={{ animationDelay: `${300 + i * 430}ms` }}>
                                <GemTile g={g} size={24} />
                                <span className="ad-id">{g.id}</span>
                                <span>{g.type}</span>
                                <span>{g.shape}</span>
                                <span className="ad-num">{g.carat} ct</span>
                                <span className="ad-num">$ {g.cost}</span>
                                <span className="ad-chip" data-k="In Stock">
                                    Valid
                                </span>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="ad-steps" data-dim={flag(stage === "checking")}>
                        {IMPORT_STEPS.map(([title, text], i) => (
                            <div key={title}>
                                <i>{i + 1}</i>
                                <b>{title}</b>
                                <span>{text}</span>
                            </div>
                        ))}
                        <div className="ad-note">
                            <Ic n="info" size={22} stroke={1.7} />
                            <span>
                                <b>The import template has been updated</b>
                                <span>Download the latest template below and use it for your import.</span>
                            </span>
                        </div>
                    </div>
                )}
                <div className="ad-imp-f">
                    <span className="ad-btn ad-btn-tint">
                        <Ic n="download" /> Download Sample Template
                    </span>
                    <span className="ad-btn ad-btn-soft">
                        <Ic n="columns" /> Manage Gem Columns
                    </span>
                    <span className="ad-actions-r">
                        <span className="ad-btn ad-btn-soft">Cancel</span>
                        <span className="ad-btn ad-btn-go ad-btn-w" data-d="import-go" data-off={flag(stage === "empty")}>
                            {busy ? <i className="ad-spin" /> : <Ic n={checked ? "check" : "upload"} />}
                            {stage === "checking" ? "Checking rows…" : stage === "importing" ? "Importing…" : checked ? `Import ${IMPORT.count} gems` : "Upload & Validate"}
                        </span>
                    </span>
                </div>
            </div>
        </div>
    );
});
