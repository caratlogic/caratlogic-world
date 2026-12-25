"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { ROUTES } from "./routes";

/** The pages the menu leads to, the most visited first. */
const PAGES = ["/", ROUTES.inventory, ROUTES.kyc, ROUTES.pricing, ROUTES.contact, ROUTES.walkthrough, ROUTES.diamond, ROUTES.gem, ROUTES.memo, ROUTES.finance, ROUTES.manufacturing, ROUTES.contacts, ROUTES.layouts, ROUTES.customisations, ROUTES.kycForms, ROUTES.kycOnboarding, ROUTES.kycDocuments, ROUTES.kycReview, ROUTES.integrations, ROUTES.guides, ROUTES.blogs];
/** After the page has loaded: the wait before the first one, and between one and the next (ms). */
const AFTER = 1500;
const EVERY = 250;

/**
 * Makes the menu open its pages at once. The page the visitor came for always comes first: only when it has loaded
 * completely and the browser is idle are the menu's pages fetched in the background, one at a time. Not on slow
 * connections or with data saving on.
 */
export function WarmPages() {
    const router = useRouter();
    const pathname = usePathname();
    useEffect(() => {
        const net = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
        if (net?.saveData || (net?.effectiveType && net.effectiveType !== "4g")) return;
        let timer = 0;
        let idle = 0;
        const queue = PAGES.filter((p) => p !== pathname);
        const next = () => {
            const page = queue.shift();
            if (!page) return;
            router.prefetch(page);
            timer = window.setTimeout(whenIdle, EVERY);
        };
        const whenIdle = () => {
            if (window.requestIdleCallback) idle = window.requestIdleCallback(next, { timeout: 3000 });
            else next();
        };
        const start = () => (timer = window.setTimeout(whenIdle, AFTER));
        if (document.readyState === "complete") start();
        else window.addEventListener("load", start, { once: true });
        return () => {
            window.removeEventListener("load", start);
            window.clearTimeout(timer);
            window.cancelIdleCallback?.(idle);
        };
    }, [router, pathname]);
    return null;
}
