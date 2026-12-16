import pricing from "../../../messages/en/pricing.json";
import { ADDON_PRICES, PLAN_PRICES } from "@/components/pages/pricing/prices";

/**
 * Prices in the chat come from the website's own pricing data (the pricing page's prices and its
 * English copy), never from the AI and never from the knowledge file, whose prices are a snapshot.
 * The AI only names the setup the visitor asked about (QuoteRequest); code works out the total.
 */

export const PLANS = ["standard", "premium", "enterprise"] as const;
export type PlanKey = (typeof PLANS)[number];

const euros = (s: string) => Number(s.replace(/[^\d]/g, ""));

/** Active users included per package, from the comparison table ("1", "Up to 3", "Up to 5"). */
function includedUsers(): number[] {
    const row = pricing.compare.rows.find((r) => /active users/i.test(r.label));
    return PLANS.map((_, i) => euros(row?.cells[i] ?? "1") || 1);
}

export const PRICES = {
    plans: PLAN_PRICES.map(euros),
    module: euros(ADDON_PRICES[0]),
    apiKey: euros(ADDON_PRICES[1]),
    user: euros(ADDON_PRICES[2]),
    kyc: euros(ADDON_PRICES[3]),
    users: includedUsers(),
};

/** What the AI fills in when a visitor asks what a setup costs. */
export type QuoteRequest = { plan: PlanKey | "compare"; modules: number; apiKeys: number; users: number; kyc: boolean };

export type QuoteLine = { kind: "plan" | "modules" | "apiKeys" | "users" | "kyc"; count: number; amount: number };
/** users: the active users the package includes. */
export type Quote = { plan: PlanKey; users: number; lines: QuoteLine[]; total: number };

const clamp = (n: unknown, low: number, high: number) => Math.min(high, Math.max(low, Math.round(Number(n) || low)));

/** The monthly list price of one package with add-ons, line by line. */
export function priceOf(plan: PlanKey, request: Omit<QuoteRequest, "plan">): Quote {
    const i = PLANS.indexOf(plan);
    const modules = clamp(request.modules, 1, 3);
    const apiKeys = clamp(request.apiKeys, 1, 100);
    const users = clamp(request.users, 1, 500);
    const extraUsers = Math.max(0, users - PRICES.users[i]);
    const lines: QuoteLine[] = [{ kind: "plan", count: 1, amount: PRICES.plans[i] }];
    if (modules > 1) lines.push({ kind: "modules", count: modules - 1, amount: (modules - 1) * PRICES.module });
    if (apiKeys > 1) lines.push({ kind: "apiKeys", count: apiKeys - 1, amount: (apiKeys - 1) * PRICES.apiKey });
    if (extraUsers > 0) lines.push({ kind: "users", count: extraUsers, amount: extraUsers * PRICES.user });
    if (request.kyc) lines.push({ kind: "kyc", count: 1, amount: PRICES.kyc });
    return { plan, users: PRICES.users[i], lines, total: lines.reduce((sum, l) => sum + l.amount, 0) };
}

/** One package, or all three side by side when the visitor didn't pick one. */
export function quotesFor(request: QuoteRequest): Quote[] {
    const plans = request.plan === "compare" ? PLANS : PLANS.includes(request.plan) ? [request.plan] : PLANS;
    return plans.map((p) => priceOf(p, request));
}

/** A quote as one English line, for the AI to talk about (it must not change the numbers). */
export function describeQuote(q: Quote): string {
    const name = pricing.plans[PLANS.indexOf(q.plan)].name;
    const parts = q.lines.map((l) =>
        l.kind === "plan" ? `${name} €${l.amount}` : `${l.count} extra ${l.kind === "kyc" ? "KYC application" : l.kind === "apiKeys" ? "API key(s)" : l.kind === "users" ? "user(s)" : "inventory module(s)"} €${l.amount}`,
    );
    return `${parts.join(" + ")} = €${q.total} per month`;
}

/**
 * The pricing page in words, for the AI: packages, add-ons and the page's own FAQ. It replaces the
 * knowledge file's pricing sections, which describe older packages.
 */
export function pricingFacts(): string {
    const plans = pricing.plans.map((p, i) => `- ${p.name}: ${PLAN_PRICES[i]} per month. ${p.desc} Includes: ${p.features.join("; ")}.`);
    const addons = pricing.addons.items.map((a, i) => `- ${a.name} (${ADDON_PRICES[i]} per month): ${a.desc}`);
    const rows = pricing.compare.rows.filter((r) => r.cells.length).map((r) => `- ${r.label}: ${pricing.compare.plans.map((name, i) => `${name} ${r.cells[i]}`).join(" | ")}`);
    const faq = pricing.faq.items.map(([q, a]) => `Q: ${q}\nA: ${a}`);
    return [
        "Packages:",
        ...plans,
        `Inventory modules to choose from: ${pricing.addons.modules.join(", ")}.`,
        "",
        "Add-ons (any package):",
        ...addons,
        "",
        "Comparison:",
        ...rows,
        "",
        "Pricing page FAQ:",
        ...faq,
    ].join("\n");
}
