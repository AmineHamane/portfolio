import type { Metadata } from "next";
import { CvDocument } from "@/components/cv/CvDocument";
import { site } from "@/content/site";
import { HREFLANG, isLocale } from "@/lib/locales";

type Params = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const title = `${site.identity.name} — CV`;
  return {
    title: { absolute: title },
    description: site.seo.description[lang],
    alternates: {
      canonical: `/${lang}/cv`,
      languages: { [HREFLANG.fr]: "/fr/cv", [HREFLANG.en]: "/en/cv", "x-default": "/cv" },
    },
    openGraph: { url: `/${lang}/cv`, title },
  };
}

export default function CvPage() {
  return <CvDocument />;
}
