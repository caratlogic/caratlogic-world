import Link from "next/link";
import "./globals.css";

/** Fallback for requests the language routing never matched (rare); localized 404s live in app/[locale]/not-found.tsx. */
export default function GlobalNotFound() {
    return (
        <html lang="en">
            <body style={{ fontFamily: "system-ui, sans-serif", display: "grid", placeItems: "center", minHeight: "100vh", margin: 0 }}>
                <div style={{ textAlign: "center" }}>
                    <h1 style={{ fontSize: 48, margin: 0 }}>404</h1>
                    <p style={{ color: "#5f6663" }}>This page could not be found.</p>
                    <Link href="/" style={{ color: "#245c3e", fontWeight: 600 }}>
                        Go to the Carat Logic homepage
                    </Link>
                </div>
            </body>
        </html>
    );
}
