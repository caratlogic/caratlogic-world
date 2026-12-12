import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/** /robots.txt: everything may be crawled except the API; points crawlers at the sitemap. */
export default function robots(): MetadataRoute.Robots {
    return {
        rules: { userAgent: "*", allow: "/", disallow: "/api/" },
        sitemap: `${SITE_URL}/sitemap.xml`,
        host: SITE_URL,
    };
}
