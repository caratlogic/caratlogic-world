"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/*
 * One calm entrance for every page, all the way down. Most sections reveal themselves (motion's whileInView), but
 * some content further down a page has no entrance of its own: the blog and guide card grids, the legal pages'
 * sections, the sitemap's groups, an article's body. After each page loads this finds the content blocks below the
 * first screen that have none and gives them the same gentle fade and lift as the rest of the site, once, as they
 * come into view; cards side by side arrive a beat apart.
 *
 * Left alone: anything above the fold, anything already animated (motion sets an inline opacity or transform on it
 * or an ancestor), anything moved by scroll effects, and the page for visitors who prefer reduced motion. Without
 * JavaScript nothing is hidden (the class is only ever added here).
 */

const SKIP = "[data-no-reveal], header, footer, dialog, [role='dialog']";

/** motion (and our scroll effects) put these inline; such elements already have their own entrance or motion */
function moved(el: Element) {
    const s = el.getAttribute("style") ?? "";
    return /opacity:\s*0(?![.\d])|opacity:\s*0\.\d|transform|will-change|filter:\s*blur/.test(s);
}

function blocks(root: Element, vh: number) {
    const out: HTMLElement[] = [];
    const walk = (el: HTMLElement, depth: number) => {
        if (el.matches(SKIP)) return;
        const kids = [...el.children].filter((c): c is HTMLElement => c instanceof HTMLElement && c.offsetHeight > 0 && getComputedStyle(c).position !== "absolute" && getComputedStyle(c).position !== "fixed");
        // big containers and single-child wrappers are walked into; what remains are the page's content blocks
        if ((el.offsetHeight > 1.2 * vh || kids.length === 1) && kids.length >= 1 && depth < 9) {
            kids.forEach((k) => walk(k, depth + 1));
            return;
        }
        out.push(el);
    };
    [...root.children].forEach((c) => c instanceof HTMLElement && c.offsetHeight > 0 && walk(c, 0));
    return out;
}

export function AutoReveal() {
    const pathname = usePathname();
    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        let io: IntersectionObserver | null = null;
        const marked: HTMLElement[] = [];
        // after the page's own load-time entrances have run (and the scroll-triggered ones have set their start)
        const timer = window.setTimeout(() => {
            // the page sits between the header's spacer and the footer (desktop and phone copies side by side)
            const roots: Element[] = [];
            for (let n = document.querySelector(".site-header-spacer")?.nextElementSibling; n; n = n.nextElementSibling) {
                if (n.matches("footer, .site-footer, .site-footer-m") || n.querySelector(":scope > footer")) break;
                if (n instanceof HTMLElement && n.offsetHeight > 0) roots.push(n);
            }
            if (!roots.length) return;
            const vh = window.innerHeight;
            const rows = new Map<number, number>();
            for (const [root, el] of roots.flatMap((r) => blocks(r, vh).map((b) => [r, b] as const))) {
                const top = el.getBoundingClientRect().top;
                if (top < vh || el.offsetHeight < 40 || el.offsetWidth < 80) continue;
                // already animated, inside something animated, or holding something animated
                let p: Element | null = el;
                let skip = false;
                while (p && p !== root) {
                    if (moved(p) || p.matches(SKIP)) {
                        skip = true;
                        break;
                    }
                    p = p.parentElement;
                }
                if (skip || el.querySelector("[style*='opacity'], [style*='transform'], video[autoplay], canvas")) continue;
                // blocks on the same row arrive one after another
                const row = Math.round(top / 8);
                const n = rows.get(row) ?? 0;
                rows.set(row, n + 1);
                el.style.setProperty("--ar-d", `${Math.min(n, 4) * 0.07}s`);
                el.classList.add("cl-ar");
                marked.push(el);
            }
            io = new IntersectionObserver(
                (entries) => {
                    for (const e of entries) {
                        if (!e.isIntersecting) continue;
                        const el = e.target as HTMLElement;
                        el.classList.add("cl-ar-in");
                        io?.unobserve(el);
                        // once it has arrived, step aside so the element's own styles and motion apply as before
                        const delay = parseFloat(el.style.getPropertyValue("--ar-d") || "0") * 1000;
                        window.setTimeout(() => {
                            el.classList.remove("cl-ar", "cl-ar-in");
                            el.style.removeProperty("--ar-d");
                        }, 700 + delay);
                    }
                },
                { rootMargin: "0px 0px -6% 0px" },
            );
            marked.forEach((el) => io?.observe(el));
        }, 1100);
        return () => {
            window.clearTimeout(timer);
            io?.disconnect();
            marked.forEach((el) => el.classList.remove("cl-ar", "cl-ar-in"));
        };
    }, [pathname]);
    return null;
}
