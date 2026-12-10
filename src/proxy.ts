import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
    // Every page route, but not API routes, Next internals or static files (anything with a dot).
    matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
