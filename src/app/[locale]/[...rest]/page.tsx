import { notFound } from "next/navigation";

/** Unknown paths inside a language (e.g. /nl/does-not-exist) render that language's 404 page. */
export default function CatchAll() {
    notFound();
}
