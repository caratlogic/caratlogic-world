import { DM_Sans } from "next/font/google";

/** The product's own typeface, so the demo reads like the app. It loads with the demo, not with the page. */
export const demoFont = DM_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--pd-font" });
