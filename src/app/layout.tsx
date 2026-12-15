import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { I18nProvider } from "@/lib/i18n";
import { THEME_SCRIPT } from "@/lib/theme-script";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const jetbrainsMono = JetBrains_Mono({ variable: "--font-jetbrains-mono", subsets: ["latin"], display: "swap" });
const spaceGrotesk = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"], display: "swap" });

const SITE_URL = "https://amine-hamane.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Amine Hamane — Python · Automation & AI · Microsoft 365 / Azure",
    template: "%s · Amine Hamane",
  },
  description:
    "Python developer with 5+ years in enterprise IT: Microsoft 365 and Windows administration, automation, AI agents, and web and mobile products in production.",
  keywords: [
    "Amine Hamane", "Python Developer", "Data Scientist", "Machine Learning Engineer",
    "Data Engineer", "Systems Administrator", "Microsoft 365", "Azure", "PowerShell", "FastAPI", "AI agents", "Montreal", "Brossard", "Quebec",
  ],
  authors: [{ name: "Amine Hamane" }],
  creator: "Amine Hamane",
  openGraph: {
    type: "website",
    title: "Amine Hamane — Python · Automation & AI · Microsoft 365 / Azure",
    description:
      "Microsoft 365 administration, automation, AI agents, and products running in production.",
    siteName: "Amine Hamane",
  },
  twitter: {
    card: "summary_large_image",
    title: "Amine Hamane — Python · Automation & AI · Microsoft 365 / Azure",
    description: "Microsoft 365 administration, automation and AI agents.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0c0e12",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable} ${spaceGrotesk.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-bg text-fg">
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  );
}
