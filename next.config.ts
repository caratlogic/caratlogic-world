import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  // blog posts render on request and read their Markdown from disk, so ship those files with the server code
  outputFileTracingIncludes: {
    "/[locale]/blogs/[slug]": ["./src/content/blogs/**/*.md"],
    // the chatbot reads its knowledge file at run time
    "/api/chat": ["./src/content/chatbot/knowledge.md"],
    "/api/chat/status": ["./src/content/chatbot/knowledge.md"],
  },
  async redirects() {
    return [
      { source: "/contact", destination: "/contact-us", permanent: true },
      { source: "/features/financial-operations", destination: "/features/invoicing-transactions", permanent: true },
      { source: "/:locale(nl|fr|de|it|es)/contact", destination: "/:locale/contact-us", permanent: true },
      { source: "/:locale(nl|fr|de|it|es)/features/financial-operations", destination: "/:locale/features/invoicing-transactions", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.pravatar.cc",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default withNextIntl(nextConfig);

