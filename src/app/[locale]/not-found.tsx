import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { NotFoundView } from "@/components/site/NotFoundView";

export async function generateMetadata(): Promise<Metadata> {
    const t = await getTranslations("common.notFound");
    return { title: t("meta.title") };
}

export default function NotFound() {
    return <NotFoundView />;
}
