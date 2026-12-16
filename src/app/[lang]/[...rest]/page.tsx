import { notFound } from "next/navigation";

/** Any other path under /fr or /en renders the localized 404 page. */
export default function CatchAll() {
  notFound();
}
