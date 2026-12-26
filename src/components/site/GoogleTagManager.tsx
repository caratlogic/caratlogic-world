import Script from "next/script";

/** Google Tag Manager container. NEXT_PUBLIC_GTM_ID overrides it (e.g. a separate container for staging). */
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-M23ZVW4J";

/**
 * Loads Google Tag Manager with next/script (inline code passed as the Script's child, no
 * dangerouslySetInnerHTML). The inline part runs first: it sets up dataLayer and gtag(), then pushes the
 * `gtm.start` event GTM's own snippet sends, without which the container's page-view triggers don't fire.
 * Render once, inside <body>.
 */
export function GoogleTagManager() {
    if (!GTM_ID) return null;
    return (
        <>
            <Script id="gtm-init" strategy="afterInteractive">
                {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });`}
            </Script>
            {/* the container itself (a large script) waits until the page has loaded; events are kept in dataLayer until then */}
            <Script id="gtm" strategy="lazyOnload" src={`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`} />
            {/* GTM's fallback for visitors without JavaScript */}
            <noscript>
                <iframe src={`https://www.googletagmanager.com/ns.html?id=${encodeURIComponent(GTM_ID)}`} height="0" width="0" title="Google Tag Manager" style={{ display: "none", visibility: "hidden" }} />
            </noscript>
        </>
    );
}
