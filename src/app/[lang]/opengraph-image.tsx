import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { isLocale, type Locale } from "@/lib/locales";

/**
 * Social preview for /fr and /en (Next.js file convention "opengraph-image").
 * Built at build time from the same content as the page: name, title, the
 * three hero facts and the site address. No photo, no logo of any employer.
 */
export const alt = "Amine Hamane — Systems Administrator · Administrateur systèmes";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const C = {
  bg: "#0c0e12",
  surface: "#14171d",
  border: "#262b35",
  fg: "#eceef2",
  muted: "#a3aab5",
  dim: "#858d99",
  accent: "#5b8cff",
  link: "#7da6ff",
};

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "en";
  const { identity, hero } = site;
  const titleParts = identity.title[locale].split("|").map((s) => s.trim());

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 72px",
          background: C.bg,
          color: C.fg,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 24, letterSpacing: 4, textTransform: "uppercase", color: C.link }}>
            {hero.eyebrow[locale]}
          </div>
          <div style={{ display: "flex", marginTop: 22, fontSize: 72, letterSpacing: -1 }}>{identity.name}</div>
          <div style={{ display: "flex", marginTop: 14, fontSize: 36, color: C.fg }}>{titleParts[0]}</div>
          <div style={{ display: "flex", marginTop: 6, fontSize: 26, color: C.link }}>{titleParts.slice(1).join("  ·  ")}</div>
        </div>

        <div style={{ display: "flex", gap: 20 }}>
          {hero.facts.map((fact) => (
            <div
              key={fact.value.en}
              style={{
                display: "flex",
                flexDirection: "column",
                flex: 1,
                padding: "18px 22px",
                background: C.surface,
                border: `1px solid ${C.border}`,
                borderRadius: 16,
              }}
            >
              <div style={{ display: "flex", fontSize: 36, color: C.fg }}>{fact.value[locale]}</div>
              <div style={{ display: "flex", marginTop: 6, fontSize: 19, lineHeight: 1.3, color: C.muted }}>{fact.label[locale]}</div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: C.dim }}>
          <div style={{ display: "flex" }}>{identity.siteUrl.replace(/^https?:\/\//, "")}</div>
          <div style={{ display: "flex" }}>{identity.location[locale]}</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
