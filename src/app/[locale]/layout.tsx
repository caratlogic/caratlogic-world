import { AutoReveal } from "@/components/site/AutoReveal";
import { RestOffscreen } from "@/components/site/RestOffscreen";
import { WarmPages } from "@/components/site/WarmPages";
import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import "../globals.css";
import { cn } from "@/lib/utils";
import { routing, type Locale } from "@/i18n/routing";
import { Header, HeaderSpacer } from "@/components/site/Header";
import { SiteFooter } from "@/components/site/SiteFooter";
import { GoogleTagManager } from "@/components/site/GoogleTagManager";
import { SITE_URL } from "@/lib/site";
import { ChatWidget } from "@/components/chat/ChatWidget";
import { DiamondCursor } from "@/components/landing/DiamondCursor";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

/** The italic serif for one accent word in big headlines (e.g. "All in One *Place.*"). */
const instrumentSerif = Instrument_Serif({
    variable: "--font-accent",
    subsets: ["latin", "latin-ext"],
    weight: "400",
    style: ["normal", "italic"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
    variable: "--font-sans",
    subsets: ["latin"],
    weight: ["200", "300", "400", "500", "600", "700", "800"],
});

export function generateStaticParams() {
    return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
    const { locale } = await params;
    const { common } = await getMessages({ locale: locale as Locale });
    return {
        // Absolute URLs for canonical / hreflang / Open Graph links (SITE_URL overrides the production domain).
        metadataBase: new URL(SITE_URL),
        title: common.meta.title,
        description: common.meta.description,
    };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    if (!hasLocale(routing.locales, locale)) notFound();
    setRequestLocale(locale);
    const { common, chat } = await getMessages();

    return (
        <html lang={locale} data-scroll-behavior="smooth" className={cn("font-sans scroll-smooth", plusJakartaSans.variable)}>
            <body className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} ${plusJakartaSans.variable} antialiased`}>
                <GoogleTagManager />
                {/* The header, footer and chat only need the shared and chat strings; each page adds its own namespace (see PageMessages). */}
                <NextIntlClientProvider messages={{ common, chat }}>
                    <Header />
                    <HeaderSpacer />
                    {children}
                    <SiteFooter />
                    <ChatWidget />
                    <AutoReveal />
                    <RestOffscreen />
                    <WarmPages />
                    {/* the diamond cursor on every page (mouse and trackpad only) */}
                    <DiamondCursor />
                </NextIntlClientProvider>
            </body>
        </html>
    );
}
