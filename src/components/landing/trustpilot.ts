/*
 * CaratLogic's reviews on Trustpilot (https://www.trustpilot.com/review/caratlogic.com), for the Trust section.
 * The excerpts are quoted word for word from each review (in the reviewers' own English); names are shown the
 * way Trustpilot shows them, shortened to a first name and initial. Update these, and SCORE / COUNT, when new
 * reviews come in (Trustpilot's page is the source; it can't be read automatically). Each review links to its own
 * page on Trustpilot (checked against the page in December 2026).
 */

export const TRUSTPILOT_URL = "https://www.trustpilot.com/review/caratlogic.com";

/** The TrustScore and review count as shown on Trustpilot (December 2026). */
export const TRUSTPILOT_SCORE = 4.0;
export const TRUSTPILOT_COUNT = 4;

export type Review = {
    rating: number;
    title: string;
    excerpt: string;
    name: string;
    /** ISO country code, as on Trustpilot. */
    country: string;
    /** Published on Trustpilot (YYYY-MM-DD). */
    date: string;
    /** The phrase in the excerpt to mark with a highlighter (word for word from it). */
    highlight: string;
    /** The review's own page on Trustpilot (clicking the review opens it). */
    url: string;
};

export const REVIEWS: Review[] = [
    {
        rating: 5,
        title: "CaratLogic has genuinely transformed my professional life",
        excerpt:
            "For the first time, I feel that I have complete control and oversight of my business. From managing gemstone inventory and tracking stones on memo to keeping up with customers, sales and finances, everything is organised and accessible in one place.",
        name: "Jonathan R.",
        country: "GB",
        date: "2026-11-06",
        highlight: "complete control and oversight of my business",
        url: "https://www.trustpilot.com/reviews/6aed007d57c5260215eba580",
    },
    {
        rating: 5,
        title: "Overall experience",
        excerpt:
            "We moved our entire stock — certified stones, uncertified goods and melee — from a spreadsheet to CaratLogic in a matter of days using their Excel import template.",
        name: "Jacob",
        country: "PL",
        date: "2026-11-06",
        highlight: "in a matter of days",
        url: "https://www.trustpilot.com/reviews/6aedddd7ee966d5813ddbc08",
    },
    {
        rating: 5,
        title: "Excellent Software with Exceptional Personal Support!",
        excerpt:
            "The software is incredibly practical and clearly designed with the needs of the diamond and gemstone industry in mind. It saves a tremendous amount of time and makes running the business much smoother.",
        name: "Itai S.",
        country: "BE",
        date: "2026-11-09",
        highlight: "saves a tremendous amount of time",
        url: "https://www.trustpilot.com/reviews/6af18c6a2d4907b13e8478cd",
    },
    {
        rating: 5,
        title: "Amazing team",
        excerpt: "Whatever the day or hour, someone from the team is always reachable, and we have never been left waiting for an answer.",
        name: "Atman T.",
        country: "AE",
        date: "2026-11-18",
        highlight: "always reachable",
        url: "https://www.trustpilot.com/reviews/6afdf674a79ae913f52bb8f0",
    },
];
