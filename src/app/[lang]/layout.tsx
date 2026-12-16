import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "../globals.css";
import { site } from "@/content/site";
import { I18nProvider } from "@/lib/i18n";
import { HREFLANG, LOCALES, OG_LOCALE, SITE_URL, isLocale, otherLocale } from "@/lib/locales";
import { THEME_SCRIPT } from "@/lib/theme-script";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const jetbrainsMono = JetBrains_Mono({ variable: "--font-jetbrains-mono", subsets: ["latin"], display: "swap" });
const spaceGrotesk = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"], display: "swap" });

type Params = { params: Promise<{ lang: string }> };

/** Both languages are built ahead of time; the layout turns any other first segment into a 404. */
export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { seo } = site;
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: seo.title[lang], template: `%s · Amine Hamane` },
    description: seo.description[lang],
    keywords: seo.keywords[lang],
    applicationName: "Amine Hamane",
    authors: [{ name: site.identity.name, url: SITE_URL }],
    creator: site.identity.name,
    alternates: {
      canonical: `/${lang}`,
      languages: { [HREFLANG.fr]: "/fr", [HREFLANG.en]: "/en", "x-default": "/" },
    },
    openGraph: {
      type: "profile",
      firstName: "Amine",
      lastName: "Hamane",
      siteName: site.identity.name,
      url: `/${lang}`,
      title: seo.title[lang],
      description: seo.ogDescription[lang],
      locale: OG_LOCALE[lang],
      alternateLocale: [OG_LOCALE[otherLocale(lang)]],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title[lang],
      description: seo.ogDescription[lang],
    },
    robots: { index: true, follow: true },
    formatDetection: { telephone: false, address: false, email: false },
  };
}

export const viewport: Viewport = {
  themeColor: "#0c0e12",
};

export default async function RootLayout({ children, params }: Readonly<{ children: React.ReactNode }> & Params) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html
      lang={HREFLANG[lang]}
      data-theme="dark"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable} ${spaceGrotesk.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-bg text-fg">
        <I18nProvider locale={lang}>{children}</I18nProvider>
      </body>
    </html>
  );
}
