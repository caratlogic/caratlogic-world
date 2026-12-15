"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

/** Where a heading counts as "being read": below the fixed site header. */
const SPY_TOP = 160;

/**
 * The article's sticky "On this page" list: the section being read is tinted green, with a short green rule that
 * slides between entries (as on the feature pages).
 */
export function ArticleToc({ items, label }: { items: { id: string; text: string }[]; label: string }) {
    const reduce = useReducedMotion();
    const [active, setActive] = useState(items[0]?.id ?? "");
    const idsKey = items.map((h) => h.id).join("|");
    const navRef = useRef<HTMLElement>(null);

    // a long list scrolls inside its column: keep the entry being read in view there (without moving the page)
    useEffect(() => {
        const nav = navRef.current;
        const item = nav?.querySelector<HTMLElement>('a[aria-current="location"]');
        if (!nav || !item || nav.scrollHeight <= nav.clientHeight) return;
        const offset = item.getBoundingClientRect().top - nav.getBoundingClientRect().top + nav.scrollTop;
        nav.scrollTo({ top: offset - nav.clientHeight / 2 + item.offsetHeight / 2, behavior: reduce ? "auto" : "smooth" });
    }, [active, reduce]);

    useEffect(() => {
        const ids = idsKey.split("|");
        let raf = 0;
        const update = () => {
            raf = 0;
            let cur = ids[0];
            for (const id of ids) {
                const el = document.getElementById(id);
                if (el && el.getBoundingClientRect().top - SPY_TOP <= 0) cur = id;
            }
            setActive(cur);
        };
        const onScroll = () => {
            if (!raf) raf = requestAnimationFrame(update);
        };
        raf = requestAnimationFrame(update);
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
            if (raf) cancelAnimationFrame(raf);
        };
    }, [idsKey]);

    return (
        <div className="sticky top-32 flex flex-col">
            <span className="mb-2 px-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#6b736f]">{label}</span>
            {/* the list scrolls inside its column when it is long: no scrollbar, soft fades at its edges */}
            <nav
                ref={navRef}
                aria-label={label}
                className="flex max-h-[calc(100vh-200px)] flex-col gap-1 overflow-y-auto py-2 [mask-image:linear-gradient(to_bottom,transparent,#000_20px,#000_calc(100%-28px),transparent)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                data-lenis-prevent=""
            >
                {items.map((h) => {
                    const on = h.id === active;
                    return (
                        <a
                            key={h.id}
                            href={`#${h.id}`}
                            aria-current={on ? "location" : undefined}
                            onClick={() => setActive(h.id)}
                            className={`relative rounded-[10px] px-3 py-2 text-[14px] leading-[1.4] transition-colors ${on ? "font-medium text-[#1f5236]" : "text-[#4f5753] hover:bg-[#f6f7f7] hover:text-[#245c3e]"}`}
                        >
                            {on && (
                                <motion.span layoutId="article-toc" aria-hidden="true" className="absolute inset-0 rounded-[10px] bg-[#eef6f0]" transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 }}>
                                    <span className="absolute bottom-2 left-0 top-2 w-[3px] rounded-r-[3px] bg-[#317a51]" />
                                </motion.span>
                            )}
                            <span className="relative">{h.text}</span>
                        </a>
                    );
                })}
            </nav>
        </div>
    );
}
