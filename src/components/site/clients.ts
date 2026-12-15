/**
 * Client list shown in the "Trusted by" logo marquees (home and pricing, desktop and mobile).
 * Source: caratlogic-clients.xlsx. Logos are trimmed, squared 192px WebP copies of the sheet's
 * logo URLs, stored in public/clients/. Add a client here and every marquee picks it up.
 */
export type Client = {
    name: string;
    /** The client's site; without one the chip is not a link. */
    website?: string;
    logo: string;
    /** Logo artwork sits on a dark background (tile keeps it; no white frame). */
    darkLogo?: boolean;
    /** The reviewer's name in REVIEWS (landing/trustpilot.ts) when this client has reviewed CaratLogic on Trustpilot;
     *  the home marquee then shows that review on hover. */
    review?: string;
};

export const CLIENTS: Client[] = [
    { name: "Flinstone Diamonds", website: "https://flinstonediamonds.com/", logo: "/clients/flinstone-diamonds.webp", darkLogo: true, review: "Jacob" },
    { name: "M&M Gems", website: "https://www.mmgems.com/", logo: "/clients/mm-gems.webp" },
    { name: "Shapiro Gems", website: "https://www.shapirogems.com/", logo: "/clients/shapiro-gems.webp", review: "Itai S." },
    { name: "Gem World", website: "https://www.gem-world.net/", logo: "/clients/gem-world.webp" },
    { name: "Dalila Diamonds", website: "https://www.daliladiamonds.com/", logo: "/clients/dalila-diamonds.webp", darkLogo: true },
    { name: "Infinity Gems", website: "https://infinitygems.be/", logo: "/clients/infinity-gems.webp", review: "Jonathan R." },
    { name: "P&T Trade and Investments", logo: "/clients/pt-trade.webp" },
    { name: "Napra Gems", website: "https://napragems.com/", logo: "/clients/napra-gems.webp" },
    { name: "PMM Trading", website: "https://www.pmmtradinginc.com/", logo: "/clients/pmm-trading.webp", review: "Atman T." },
];
