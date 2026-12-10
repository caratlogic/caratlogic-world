import { useTranslations } from "next-intl";

/** Guides from ProductGuidesPage.dc.html / ProductGuidesPageMobile.dc.html (no guide pages yet → href "#"). Copy is in messages/<locale>/productGuides.json. */
export type Guide = { t: string; e: string; d: string; r: string; img: string };

const IMG_A = "/design/4ab4f19bef96cbb04e1be7acf468e253.png";
const IMG_B = "/design/e5a1514f91ab1fcbfab688c2326f4ede.png";
const IMG_C = "/design/c6a0c46d2279b4f4a50c7f3c24e7654e.png";

/** Image per guide, in the same order as `productGuides.guides`. */
const GUIDE_IMAGES = [IMG_A, IMG_B, IMG_C, IMG_A, IMG_B, IMG_C, IMG_A, IMG_B, IMG_C];

/** Translated guides zipped with their images. */
export function useGuides(): Guide[] {
    const t = useTranslations("productGuides");
    const items = t.raw("guides") as Omit<Guide, "img">[];
    return items.map((g, i) => ({ ...g, img: GUIDE_IMAGES[i % GUIDE_IMAGES.length] }));
}
