import { bookAt, type Doc, type Gem, type Step } from "./demo-data";

/** What the demo app shows at any moment. The script changes it with small patches; the screens only read it. */

export type FormField = "type" | "seq" | "shape" | "carat" | "cost" | "sell";

export type FormState = {
    mode: "add" | "edit";
    /** The stone being edited (null on Add New Gem). */
    gem: Gem | null;
    tab: "basic" | "pricing";
    v: Partial<Record<FormField, string>>;
    focus: FormField | null;
    /** The select whose list is open. */
    list: FormField | null;
    /** The field whose text is selected, about to be typed over. */
    selected: FormField | null;
    scrolled: boolean;
    saving: boolean;
};

export type Modal =
    | { kind: "barcode"; stage: "ready" | "printing" | "done" }
    | { kind: "doc"; doc: Doc; stage: "pick" | "sheet"; q: string; open: boolean; customer: string | null };

export type Menu = null | "add" | "ops" | "more" | { row: string };

export type ImportStage = "empty" | "file" | "checking" | "valid" | "importing";

export type State = {
    screen: "overview" | "gems" | "form" | "import";
    /** Which sidebar groups are unfolded. */
    dash: boolean;
    inv: boolean;
    rows: Gem[];
    total: number;
    /** Rows that have just changed (they glow briefly). */
    fresh: string[];
    checked: string[];
    menu: Menu;
    form: FormState | null;
    modal: Modal | null;
    modalOn: boolean;
    imp: ImportStage;
    /** The overview after the run: every figure moved. */
    after: boolean;
    fading: boolean;
};

/** The app as it stands when a chapter starts, so the demo can start from any of them. */
export function stateAt(step: Step): State {
    const first = step === "add";
    return { screen: first ? "overview" : "gems", dash: first, inv: !first, ...bookAt(step), fresh: [], checked: [], menu: null, form: null, modal: null, modalOn: false, imp: "empty", after: false, fading: false };
}

export type Patch = Partial<State> | ((s: State) => Partial<State>);
export const reducer = (s: State, p: Patch): State => ({ ...s, ...(typeof p === "function" ? p(s) : p) });
