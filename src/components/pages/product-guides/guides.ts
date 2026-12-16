import { useTranslations } from "next-intl";
import { SCREENS } from "@/components/site/ScreenShot";

/** Guides from ProductGuidesPage.dc.html / ProductGuidesPageMobile.dc.html (no guide pages yet → href "#"). Copy is in messages/<locale>/productGuides.json. */
export type Guide = { t: string; e: string; d: string; r: string; img: string };

/**
 * A product screen per guide, in the same order as `productGuides.guides`: each one shows the part of the app
 * the guide is about (the KYC guides show KYC screens), and no two cards share a picture.
 */
const GUIDE_IMAGES = [
    "/design/dashboard.png", // Getting started with Inventory: the business overview
    SCREENS.diamondInventory.src, // Adding and importing diamond stock
    SCREENS.gemInventory.src, // Setting up gem inventory fields
    SCREENS.inventoryTally.src, // Creating and returning memos: stock on record, reserved and on hold
    SCREENS.layoutDetails.src, // Creating orders and invoices: an item with its value
    "/design/c6a0c46d2279b4f4a50c7f3c24e7654e.png", // Managing users, roles and permissions
    SCREENS.kycForms.src, // Building a custom KYC form
    SCREENS.kycDashboard.src, // Inviting a business contact to complete KYC
    SCREENS.kycReview.src, // Reviewing KYC submissions and setting status
];

/** Translated guides zipped with their images. */
export function useGuides(): Guide[] {
    const t = useTranslations("productGuides");
    const items = t.raw("guides") as Omit<Guide, "img">[];
    return items.map((g, i) => ({ ...g, img: GUIDE_IMAGES[i % GUIDE_IMAGES.length] }));
}
