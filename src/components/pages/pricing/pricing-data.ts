import { useTranslations } from "next-intl";

/*
 * Pricing data shared by the desktop and mobile pages. Prices stay in code (client's current pricing);
 * the copy around them is in messages/<locale>/pricing.json and zipped with it here by index.
 */

export type Plan = { name: string; desc: string; price: string; features: string[]; hl?: boolean };
export type Addon = { name: string; price: string; desc: string; tags: string[] };
export type CmpRow = { label: string; cells: string[]; short?: string[]; included?: boolean };

/** Monthly price per package, in the order of `pricing.plans` / `pricing.compare.plans`. */
const PLAN_PRICES = ["€150", "€200", "€250"];
/** The highlighted package (Enterprise). */
export const HL_INDEX = 2;
/** Add-on prices, in the order of `pricing.addons.items`. */
const ADDON_PRICES = ["+€50", "+€25", "+€25", "+€50"];

export function usePricing() {
    const t = useTranslations("pricing");
    const modules = t.raw("addons.modules") as string[];
    const plans: Plan[] = (t.raw("plans") as Omit<Plan, "price" | "hl">[]).map((p, i) => ({ ...p, price: PLAN_PRICES[i], hl: i === HL_INDEX || undefined }));
    const addons: Addon[] = (t.raw("addons.items") as { name: string; desc: string }[]).map((a, i) => ({ ...a, price: ADDON_PRICES[i], tags: i === 0 ? modules : [] }));
    const cmpHead = (t.raw("compare.plans") as string[]).map((name, i) => ({ name, price: PLAN_PRICES[i], hl: i === HL_INDEX || undefined }));
    const cmpRows = t.raw("compare.rows") as CmpRow[];
    const qa = t.raw("faq.items") as [string, string][];
    return { t, plans, addons, cmpHead, cmpRows, qa };
}
