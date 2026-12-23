import { useEffect, useReducer, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { Dialogs } from "./DemoDialogs";
import { PointerArt } from "./PointerArt";
import { Ic } from "./DemoIcons";
import { GemForm, ImportPage, Inventory, Overview, Sidebar, TopBar } from "./DemoScreens";
import { DOCS, EDIT, EDIT_ID, IMPORT, IMPORTED_ROWS, NEW_GEM, NEW_INPUT, STEPS, STEP_ICON, ledgerAt, type Doc, type Gem, type Ledger, type Step } from "./demo-data";
import { demoFont } from "./demo-font";
import { H, PACE, W, clamp, createRig, type Rig } from "./demo-rig";
import { reducer, stateAt, type FormField, type FormState, type Modal } from "./demo-state";
import "./app-demo.css";

/*
 * The hero's live demo: the CaratLogic app itself, drawn in code at 1440 × 689 and worked by a cursor. It adds a
 * stone, prints its barcode, edits a price, sends a stone on memo, invoices, imports a stock sheet, and ends on the
 * overview with every figure moved. A camera follows the work, moving closer on forms and dialogs.
 *
 * Its pace: forms fill in very fast, and what the app then does (a label printing, rows importing, a document coming
 * up) is held long enough to watch.
 *
 * The script is a plain async loop; its clock stops while the demo is paused, off screen or in a hidden tab, and a
 * new `jump` starts it again from any chapter. The pointer and the camera are moved by demo-rig.
 */

export type DemoEvent = { kind: "added" | "label" | "saved" | "memo" | "invoice" | "imported"; title: string; text: string };

type Props = {
    paused: boolean;
    /** The chapter to start from: a new `n` jumps there. */
    jump: { n: number; step: Step };
    onStep: (step: Step) => void;
    onPlaying: (on: boolean) => void;
    /** The book's totals, each time the demo changes them. */
    onLedger: (l: Ledger) => void;
    onEvent: (e: DemoEvent) => void;
};

class Stop extends Error {}

export function LiveDemo({ paused, jump, onStep, onPlaying, onLedger, onEvent }: Props) {
    // (keys are reached through home.hero: namespaces under it don't type-check in this project)
    const t = useTranslations("home.hero");
    const calm = useReducedMotion();
    const [st, set] = useReducer(reducer, jump.step, stateAt);
    const wrapRef = useRef<HTMLDivElement>(null);
    const rootRef = useRef<HTMLDivElement>(null);
    const cursorRef = useRef<HTMLDivElement>(null);
    const trailRef = useRef<HTMLDivElement>(null);
    const rigRef = useRef<Rig | null>(null);
    const [caption, setCaption] = useState<{ key: Step | "open"; on: boolean }>({ key: "open", on: false });
    const [drag, setDrag] = useState(false);
    const [ripple, setRipple] = useState<{ n: number; x: number; y: number } | null>(null);
    const [ready, setReady] = useState(false);

    // latest values for the script, which runs outside React's render
    const latest = useRef({ t, calm, onStep, onPlaying, onLedger, onEvent });
    const pausedRef = useRef(paused);
    const visibleRef = useRef(false);
    const playRef = useRef(false);
    const sync = useRef(() => {});
    useEffect(() => {
        latest.current = { t, calm, onStep, onPlaying, onLedger, onEvent };
    });
    useEffect(() => {
        pausedRef.current = paused;
        sync.current();
    }, [paused]);

    // the camera and the pointer, fitted to the frame's width
    useEffect(() => {
        const wrap = wrapRef.current;
        const app = rootRef.current;
        const cursor = cursorRef.current;
        const arrow = cursor?.querySelector<HTMLElement>(".ad-arrow");
        const tail = cursor?.querySelector<HTMLElement>(".ad-tagline");
        const trail = trailRef.current;
        if (!wrap || !app || !cursor || !arrow || !tail || !trail) return;
        const rig = (rigRef.current = createRig({ app, cursor, arrow, tail, trail: [...trail.children] as HTMLElement[] }, { x: W * 0.62, y: H * 0.6 }));
        const ro = new ResizeObserver(() => {
            rig.fit(wrap.clientWidth);
            setReady(true);
        });
        ro.observe(wrap);
        return () => {
            ro.disconnect();
            rig.stop();
        };
    }, []);

    // play only on screen, with the tab visible, unless paused
    useEffect(() => {
        const wrap = wrapRef.current;
        if (!wrap) return;
        sync.current = () => {
            const on = !pausedRef.current && visibleRef.current && !document.hidden;
            if (on === playRef.current) return;
            playRef.current = on;
            latest.current.onPlaying(on);
        };
        const run = () => sync.current();
        const io = new IntersectionObserver(
            ([e]) => {
                visibleRef.current = e.isIntersecting;
                run();
            },
            { threshold: 0.05 }, // its top edge is enough: it plays as the page opens, on every desktop size
        );
        io.observe(wrap);
        document.addEventListener("visibilitychange", run);
        return () => {
            io.disconnect();
            document.removeEventListener("visibilitychange", run);
        };
    }, []);

    // the script
    useEffect(() => {
        const root = rootRef.current;
        const cursor = cursorRef.current;
        const tag = cursor?.querySelector<HTMLElement>(".ad-tag");
        const rig = rigRef.current;
        if (!root || !cursor || !tag || !rig) return;
        let dead = false;
        const timers = new Set<number>();
        const later = (fn: () => void, ms: number) => {
            const id = window.setTimeout(() => {
                timers.delete(id);
                fn();
            }, ms);
            timers.add(id);
        };

        /** Waits `ms` of playing time: the clock stops while the demo is paused or off screen. */
        const clock = (ms: number) =>
            new Promise<void>((resolve, reject) => {
                let left = ms;
                let last = performance.now();
                const tick = () => {
                    if (dead) return reject(new Stop());
                    const now = performance.now();
                    if (playRef.current) left -= now - last;
                    last = now;
                    if (left <= 0) resolve();
                    else later(tick, clamp(left, 16, 80));
                };
                later(tick, clamp(ms, 16, 80));
            });
        /** The script's own waits, at the demo's pace. */
        const wait = (ms: number) => clock(ms / PACE);
        /** Until the demo plays again. */
        const gate = () =>
            new Promise<void>((resolve, reject) => {
                const tick = () => {
                    if (dead) return reject(new Stop());
                    if (playRef.current) resolve();
                    else later(tick, 120);
                };
                tick();
            });

        /** A target's point in the app (layout offsets, so the frame's tilt and the camera don't matter). */
        const find = (id: string, fx = 0.5, fy = 0.5) => {
            const el = root.querySelector<HTMLElement>(`[data-d="${id}"]`);
            if (!el) return null;
            let x = 0;
            let y = 0;
            for (let n: HTMLElement | null = el; n && n !== root; n = n.offsetParent as HTMLElement | null) {
                x += n.offsetLeft + (n === el ? 0 : n.clientLeft);
                y += n.offsetTop + (n === el ? 0 : n.clientTop) - Number(n.dataset.sy ?? 0);
            }
            return { el, x: x + el.offsetWidth * fx, y: y + el.offsetHeight * fy };
        };

        /** Moves the camera `z` times closer, centred on a target or a point; with no target, back to the whole app. */
        const look = (z = 1, to?: string | [number, number]) => {
            if (latest.current.calm) return;
            const p = typeof to === "string" ? find(to) : to ? { x: to[0], y: to[1] } : { x: W / 2, y: H / 2 };
            if (p) rig.look(z, p);
        };

        // ---- the pointer
        let pos = { x: 0, y: 0 };
        let hot: HTMLElement | null = null;
        const setHot = (el: HTMLElement | null) => {
            hot?.removeAttribute("data-hot");
            hot = el;
            el?.setAttribute("data-hot", "");
        };
        /** The pointer's look: the arrow, or the text beam once it has clicked into a field to type. */
        const setMode = (m: "arrow" | "text") => cursor.setAttribute("data-mode", m);
        const move = async (to: string | [number, number], fx?: number, fy?: number) => {
            await gate();
            const p = typeof to === "string" ? find(to, fx, fy) : { el: null, x: to[0], y: to[1] };
            if (!p) return;
            setHot(null);
            setMode("arrow");
            // the tag swings to the pointer's other side near the frame's right and bottom edges
            const at = rig.settled(p);
            cursor.toggleAttribute("data-fx", at.x + (56 + tag.offsetWidth) * at.k > at.w - 10);
            cursor.toggleAttribute("data-fy", at.y + (62 + tag.offsetHeight) * at.k > at.h - 34);
            const ms = rig.move(p);
            pos = p;
            // what it is heading for lights up just before it lands
            later(() => setHot(p.el), ms - 70);
            await clock(ms);
        };
        let clicks = 0;
        const click = async (hold = 110) => {
            await gate();
            cursor.setAttribute("data-press", "");
            later(() => cursor.removeAttribute("data-press"), 120);
            setRipple({ n: ++clicks, x: pos.x, y: pos.y });
            const el = hot;
            if (el) {
                el.setAttribute("data-press", "");
                later(() => el.removeAttribute("data-press"), 140);
            }
            await wait(hold);
        };
        const press = async (to: string, fx?: number, fy?: number, hold?: number) => {
            await move(to, fx, fy);
            await click(hold);
        };
        const typeInto = async (put: (v: string) => void, text: string) => {
            for (let i = 1; i <= text.length; i++) {
                await wait(16);
                put(text.slice(0, i));
            }
        };
        let captions = 0;
        /** Names what the pointer is doing, then gets out of the way. */
        const say = (key: Step | "open" | null) => {
            const n = ++captions;
            setCaption((c) => (key ? { key, on: true } : { ...c, on: false }));
            if (key) later(() => n === captions && setCaption((c) => ({ ...c, on: false })), 3000 / PACE);
        };
        const emit = (kind: DemoEvent["kind"], text: string) => latest.current.onEvent({ kind, title: latest.current.t(`demo.events.${kind}`), text });
        /** The book's totals now that a chapter has done its work. */
        const booked = (done: Step) => latest.current.onLedger(ledgerAt(STEPS[STEPS.indexOf(done) + 1]));

        // ---- the app's own actions
        const patchRow = (id: string, p: Partial<Gem>) => set((s) => ({ rows: s.rows.map((g) => (g.id === id ? { ...g, ...p } : g)) }));
        const patchForm = (p: Partial<FormState>) => set((s) => (s.form ? { form: { ...s.form, ...p } } : {}));
        const setValue = (f: FormField, v: string) => set((s) => (s.form ? { form: { ...s.form, v: { ...s.form.v, [f]: v } } } : {}));
        const newForm = (mode: "add" | "edit", gem: Gem | null, v: FormState["v"]): FormState => ({ mode, gem, tab: "basic", v, focus: null, list: null, selected: null, scrolled: false, saving: false });
        const form = (y = 330): [number, number] => [844, y];
        const listTop: [number, number] = [W, 120];

        /** A select in the form: open it, pick the option. */
        const pick = async (f: FormField, value: string) => {
            await press(`f-${f}`, 0.45, 0.5, 40);
            patchForm({ list: f });
            await wait(100);
            await press(`opt-${value}`, 0.3, 0.5, 40);
            setValue(f, value);
            patchForm({ list: null });
            await wait(30);
        };
        /** A text field in the form: click into it and type, over the old value when `over` is set. */
        const fill = async (f: FormField, text: string, over = false) => {
            await press(`f-${f}`, 0.36, 0.5, 40);
            setMode("text");
            patchForm({ focus: f, selected: over ? f : null });
            await wait(over ? 170 : 25);
            patchForm({ selected: null });
            await typeInto((v) => setValue(f, v), text);
            await wait(40);
            patchForm({ focus: null });
        };
        const save = async () => {
            look(1.1, "save");
            await press("save");
            patchForm({ saving: true });
            await wait(420);
        };
        const operations = async (id: string, item: string) => {
            look(1.12, listTop);
            await press(`check-${id}`);
            set({ checked: [id] });
            await wait(60);
            await press("ops");
            say(null);
            set({ menu: "ops" });
            await wait(200);
            await press(item, 0.42);
        };
        /** Create Memo Out / Create Invoice: pick the customer, and the finished document comes up. */
        const makeDoc = async (doc: Doc) => {
            const { gem, customers, typed, no } = DOCS[doc];
            const show = (p: Partial<Extract<Modal, { kind: "doc" }>>) => set((s) => (s.modal?.kind === "doc" ? { modal: { ...s.modal, ...p } } : {}));
            await operations(gem.id, `menu-${doc}`);
            set({ menu: null, modal: { kind: "doc", doc, stage: "pick", q: "", open: false, customer: null }, modalOn: true });
            look(1.26, [W / 2, H * 0.52]);
            await wait(300);
            await press("customer", 0.32);
            setMode("text");
            show({ open: true });
            await wait(90);
            await typeInto((q) => show({ q }), typed);
            await wait(90);
            await press("person-0", 0.4);
            show({ open: false, customer: customers[0].name });
            await wait(50);
            await press("continue");
            show({ stage: "sheet" });
            look(1.18);
            await wait(350);
            emit(doc, `${no} · ${customers[0].name}`);
            booked(doc);
            await move([W / 2 + 330, H * 0.7]);
            await wait(2700);
            set({ modalOn: false });
            look(1.1, listTop);
            await wait(300);
            patchRow(gem.id, { status: doc === "memo" ? "Memo Out" : "Sold" });
            set({ modal: null, checked: [], fresh: [gem.id] });
            await wait(1300);
        };

        const chapters: Record<Step, () => Promise<void>> = {
            add: async () => {
                say("open");
                look();
                await press("nav-inv", 0.5);
                set({ inv: true, dash: false });
                await wait(300);
                await press("nav-gems", 0.5);
                say(null);
                set({ screen: "gems" });
                await wait(420);
                await move("row-GM-1003", 0.4);
                await wait(140);
                await move("row-GM-1008", 0.62);
                await wait(120);
                say("add");
                look(1.14, listTop);
                await press("add");
                say(null);
                set({ menu: "add" });
                await wait(190);
                await press("menu-manual", 0.45);
                set({ menu: null, screen: "form", form: newForm("add", null, {}) });
                look(1.24, form(300));
                await wait(340);
                await pick("type", NEW_GEM.type);
                await fill("seq", NEW_INPUT.seq);
                patchForm({ scrolled: true });
                look(1.24, form(360));
                await wait(240);
                await pick("shape", NEW_GEM.shape);
                await fill("carat", NEW_INPUT.carat);
                await press("tab-pricing");
                patchForm({ tab: "pricing", scrolled: false });
                look(1.24, form(300));
                await wait(110);
                await fill("cost", NEW_INPUT.cost);
                await fill("sell", NEW_INPUT.sell);
                await save();
                set((s) => ({ screen: "gems", rows: [NEW_GEM, ...s.rows], total: s.total + 1, fresh: [NEW_GEM.id] }));
                look(1.1, listTop);
                emit("added", `${NEW_GEM.id} · ${NEW_GEM.type} · ${NEW_GEM.carat} ct`);
                booked("add");
                await wait(1800);
            },
            barcode: async () => {
                say("barcode");
                await operations(NEW_GEM.id, "menu-barcode");
                set({ menu: null, modal: { kind: "barcode", stage: "ready" }, modalOn: true });
                look(1.26, [W / 2, H * 0.5]);
                await wait(380);
                await press("label-print");
                set({ modal: { kind: "barcode", stage: "printing" } });
                await clock(1300); // the label prints at its own speed, whatever the pace
                set({ modal: { kind: "barcode", stage: "done" } });
                emit("label", `${NEW_GEM.id} · ${NEW_GEM.type} · ${NEW_GEM.carat} ct`);
                await clock(900);
                await press("modal-close");
                set({ modalOn: false, checked: [], fresh: [] });
                look(1.1, listTop);
                await wait(320);
                set({ modal: null });
            },
            edit: async () => {
                say("edit");
                look(1.1, [W, 330]);
                await press(`more-${EDIT_ID}`);
                say(null);
                set({ menu: { row: EDIT_ID } });
                await wait(200);
                await press("menu-edit", 0.45);
                set((s) => {
                    const g = s.rows.find((r) => r.id === EDIT_ID) ?? null;
                    return { menu: null, fresh: [], screen: "form", form: newForm("edit", g, { type: g?.type, shape: g?.shape, carat: g?.carat, cost: EDIT.cost, sell: EDIT.sell }) };
                });
                look(1.24, form(300));
                await wait(420);
                await press("tab-pricing");
                patchForm({ tab: "pricing" });
                await wait(110);
                await fill("cost", EDIT.newCost, true);
                await save();
                patchRow(EDIT_ID, { cost: EDIT.shown });
                set({ screen: "gems", fresh: [EDIT_ID] });
                look(1.1, listTop);
                emit("saved", `${EDIT_ID} · $ ${EDIT.shown} / ct`);
                await wait(1700);
            },
            memo: async () => {
                say("memo");
                await makeDoc("memo");
            },
            invoice: async () => {
                say("invoice");
                await makeDoc("invoice");
            },
            import: async () => {
                say("import");
                look(1.14, listTop);
                await press("more");
                say(null);
                set({ menu: "more" });
                await wait(200);
                await press("menu-import", 0.42);
                set({ menu: null, fresh: [], screen: "import", imp: "empty" });
                look(1.06, [W * 0.6, H * 0.5]);
                await wait(320);
                await move([W - 190, H - 70]);
                setDrag(true);
                await wait(200);
                await move("drop", 0.5, 0.52);
                await wait(120);
                setDrag(false);
                set({ imp: "file" });
                await wait(1000);
                look(1.14, [W * 0.62, H * 0.66]);
                await press("import-go");
                set({ imp: "checking" });
                await wait(1700);
                set({ imp: "valid" });
                await wait(2300);
                await click();
                set({ imp: "importing" });
                await wait(1600);
                set((s) => ({ screen: "gems", rows: [...IMPORTED_ROWS, ...s.rows], total: s.total + IMPORT.count, fresh: IMPORTED_ROWS.map((g) => g.id) }));
                look(1.08, listTop);
                emit("imported", latest.current.t("demo.events.importedText", { count: String(IMPORT.count), carats: IMPORT.carats }));
                booked("import");
                await move([W * 0.62, H * 0.62]);
                await wait(2200);
            },
            overview: async () => {
                say("overview");
                look();
                await press("nav-dash", 0.5);
                set({ dash: true, inv: false, fresh: [] });
                await wait(300);
                await press("nav-overview", 0.5);
                say(null);
                set({ screen: "overview" });
                await wait(360);
                set({ after: true });
                await move("kpi-3", 0.5, 0.62);
                await wait(1800);
                look(1.12, [W * 0.62, H * 0.66]);
                await move("capital", 0.4, 0.5);
                await wait(2200);
                look();
                await move([W * 0.62, H * 0.6]);
                await wait(500);
            },
        };

        const run = async () => {
            let i = STEPS.indexOf(jump.step);
            latest.current.onStep(jump.step);
            latest.current.onLedger(ledgerAt(jump.step));
            if (jump.n > 0) {
                // a jump: the screen fades over to where that chapter starts
                setDrag(false);
                look();
                await gate();
                set({ fading: true, menu: null, modalOn: false });
                await wait(220);
                set(stateAt(jump.step));
            }
            await wait(jump.n > 0 ? 260 : 600);
            for (;;) {
                await chapters[STEPS[i]]();
                i = (i + 1) % STEPS.length;
                if (i === 0) {
                    // the overview stays up: it dims, and its figures run back to where the story starts
                    set({ fading: true });
                    await wait(200);
                    set({ ...stateAt("add"), fading: true });
                    latest.current.onLedger(ledgerAt("add"));
                    await wait(420);
                    set({ fading: false });
                    await wait(420);
                }
                latest.current.onStep(STEPS[i]);
            }
        };
        run().catch((e) => {
            if (!(e instanceof Stop)) throw e;
        });
        return () => {
            dead = true;
            timers.forEach((id) => window.clearTimeout(id));
            setHot(null);
            cursor.removeAttribute("data-press");
        };
    }, [jump]);

    const flag = (on: boolean) => (on ? "" : undefined);
    return (
        <div ref={wrapRef} className={`ad-wrap ${demoFont.variable}`} data-ready={flag(ready)} role="img" aria-label={t("demo.label")}>
            <div ref={rootRef} className="ad" aria-hidden="true">
                <Sidebar screen={st.screen} dash={st.dash} inv={st.inv} />
                <div className="ad-main">
                    <TopBar at={st.screen === "form" ? (st.form?.mode ?? "add") : st.screen} />
                    <div className="ad-body" data-fade={flag(st.fading)}>
                        <Overview on={st.screen === "overview"} after={st.after} />
                        <Inventory on={st.screen === "gems"} rows={st.rows} total={st.total} fresh={st.fresh} checked={st.checked} menu={st.menu} />
                        <GemForm on={st.screen === "form"} form={st.form} />
                        <ImportPage on={st.screen === "import"} stage={st.imp} />
                    </div>
                </div>
                <div className="ad-scrim" data-on={flag(st.modalOn)} />
                <Dialogs m={st.modal} on={st.modalOn} />
                {ripple && <span key={ripple.n} className="ad-ripple" style={{ left: ripple.x, top: ripple.y }} />}
            </div>
            {/* the trail it leaves at speed */}
            <div ref={trailRef} aria-hidden="true">
                {[0, 1, 2].map((i) => (
                    <svg key={i} className="ad-ghost" width="66" height="66" viewBox="0 0 32 32">
                        <path d="M5 4 9.6 27.2 14.6 18.2 25.4 15.6Z" fill="#4fa676" stroke="#4fa676" strokeWidth="1.6" strokeLinejoin="round" />
                    </svg>
                ))}
            </div>
            <div ref={cursorRef} className="ad-cursor" aria-hidden="true" data-drag={flag(drag)}>
                <span className="ad-arrow">
                    <PointerArt />
                </span>
                <svg className="ad-beam" width="24" height="44" viewBox="0 0 24 44">
                    <path d="M7 5.5h10M12 5.5v33M7 38.5h10" stroke="#fff" strokeWidth="6.5" strokeLinecap="round" />
                    <path d="M7 5.5h10M12 5.5v33M7 38.5h10" stroke="#245c3e" strokeWidth="2.8" strokeLinecap="round" />
                </svg>
                <span className="ad-tagline">
                    <span className="ad-file" data-on={flag(drag)}>
                        <span>
                            <Ic n="sheet" size={18} />
                        </span>
                        {IMPORT.file}
                    </span>
                    <span className="ad-tag" data-on={flag(caption.on)}>
                        <Ic n={caption.key === "open" ? "gem" : STEP_ICON[caption.key]} size={18} stroke={2.2} />
                        {t(`demo.steps.${caption.key}`)}
                    </span>
                </span>
            </div>
        </div>
    );
}
