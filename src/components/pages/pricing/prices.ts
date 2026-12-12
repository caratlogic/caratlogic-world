/*
 * Package and add-on prices (client's current pricing), shared by the pricing pages and the website chatbot
 * (src/lib/chat/pricing.ts), so the chat always quotes what the pricing page shows.
 */

/** Monthly price per package, in the order of `pricing.plans` / `pricing.compare.plans`. */
export const PLAN_PRICES = ["€150", "€200", "€250"];
/** Add-on prices, in the order of `pricing.addons.items`. */
export const ADDON_PRICES = ["+€50", "+€25", "+€25", "+€50"];
