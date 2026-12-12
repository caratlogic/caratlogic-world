import { NotFoundView } from "@/components/site/NotFoundView";

/*
 * No generateMetadata here: a not-found page gets no route params, so translating the title on the server would
 * read the request headers, and that breaks pages rendered on demand (an unknown blog slug returned a 500).
 * NotFoundView sets the tab title instead.
 */
export default function NotFound() {
    return <NotFoundView />;
}
