import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

/** Locale-aware replacements for next/link and next/navigation: `href="/inventory"` becomes `/nl/inventory` on Dutch pages. */
export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(routing);
