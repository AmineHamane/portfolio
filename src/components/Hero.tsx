"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { Download } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { openPalette } from "@/lib/palette";
import { OpsConsole } from "./OpsConsole";
import { Kbd, buttonClass } from "./ui";

const noSubscribe = () => () => {};

const CV_PDF = { fr: "/Amine_Hamane_CV_FR.pdf", en: "/Amine_Hamane_CV_EN.pdf" } as const;

export function Hero() {
  const { t, ui, site, locale } = useI18n();
  const apple = useSyncExternalStore(noSubscribe, () => /Mac|iPhone|iPad|iPod/.test(navigator.userAgent), () => false);
  const city = t(site.identity.location).split(" · ")[0];
  const other = locale === "fr" ? "en" : "fr";
  const pdfLabel = (l: "fr" | "en") => ui(l === "fr" ? "cvPdfFr" : "cvPdfEn");

  return (
    <section id="top" tabIndex={-1} className="relative overflow-hidden outline-none">
      <div
        aria-hidden="true"
        className="dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_30%_0%,black_25%,transparent_70%)]"
      />
      <div className="relative mx-auto grid max-w-6xl items-start gap-10 px-4 pb-14 pt-24 sm:px-6 sm:pt-28 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:pb-24 lg:pt-32">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-xs text-fg-muted">
            <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-ok" />
            <span>
              {ui("openToWork")} · {city}
            </span>
          </p>

          {/* A no-break space before each "·" keeps separators at line ends, never at a line start. */}
          <p className="mono-label mt-5 sm:mt-6">{t(site.hero.eyebrow).replace(/ · /g, "\u00a0· ")}</p>
          <h1 className="mt-2 font-display text-[clamp(2.5rem,8vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.03em] text-fg lg:text-[clamp(2.75rem,5.6vw,4.5rem)]">
            {site.identity.name}
          </h1>
          <p className="mt-3 max-w-xl font-display text-lg font-medium leading-snug text-fg sm:text-[22px]">{t(site.identity.title)}</p>

          <p className="mt-4 max-w-xl text-base leading-snug text-fg sm:text-lg">{t(site.hero.headline)}</p>

          <dl className="mt-5 grid max-w-xl gap-2 sm:grid-cols-3">
            {site.hero.facts.map((f, i) => (
              <div key={i} className="card grid grid-cols-[4.5rem_1fr] items-baseline gap-x-3 px-3 py-2.5 sm:block sm:p-3.5">
                <dt className="font-display text-xl font-bold leading-tight text-fg sm:text-2xl">{t(f.value)}</dt>
                <dd className="text-xs leading-snug text-fg-muted sm:mt-1.5">{t(f.label)}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a href={CV_PDF[locale]} download className={buttonClass("primary", "px-5")}>
              <Download className="h-4 w-4" aria-hidden="true" />
              {pdfLabel(locale)}
            </a>
            <a href={CV_PDF[other]} download className={buttonClass("secondary", "px-5")}>
              <Download className="h-4 w-4" aria-hidden="true" />
              {pdfLabel(other)}
            </a>
          </div>
          <div className="-ml-3 mt-1 flex flex-wrap items-center gap-x-1">
            <Link href={`/${locale}/cv`} className={buttonClass("ghost")}>
              {ui("cvOnline")}
            </Link>
            <a href="#featured" className={buttonClass("ghost")}>
              {ui("ctaFeatured")}
            </a>
            <a href="#contact" className={buttonClass("ghost")}>
              {ui("ctaContact")}
            </a>
          </div>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-fg-muted">{t(site.hero.subhead)}</p>

          <button
            type="button"
            onClick={openPalette}
            className="mt-4 hidden min-h-11 items-center gap-2 rounded-[8px] text-sm text-fg-dim transition-colors hover:text-fg md:inline-flex"
          >
            <Kbd>{apple ? "⌘K" : "Ctrl K"}</Kbd>
            {ui("paletteTip")}
          </button>
        </div>

        <div className="min-w-0">
          <OpsConsole />
        </div>
      </div>
    </section>
  );
}
