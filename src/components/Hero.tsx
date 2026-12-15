"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { ArrowRight, Download } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { openPalette } from "@/lib/palette";
import { GithubIcon } from "./icons";
import { OpsConsole } from "./OpsConsole";
import { Kbd, buttonClass, iconButtonClass } from "./ui";

const noSubscribe = () => () => {};

export function Hero() {
  const { t, ui, site } = useI18n();
  const apple = useSyncExternalStore(noSubscribe, () => /Mac|iPhone|iPad|iPod/.test(navigator.userAgent), () => false);
  const city = t(site.identity.location).split(" · ")[0];

  return (
    <section id="top" tabIndex={-1} className="relative overflow-hidden outline-none">
      <div
        aria-hidden="true"
        className="dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_30%_0%,black_25%,transparent_70%)]"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:pb-24 lg:pt-36">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-xs text-fg-muted">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-ok" />
            {ui("openToWork")} · {city}
          </p>

          {/* A no-break space before each "·" keeps separators at line ends, never at a line start. */}
          <p className="mono-label mt-7">{t(site.hero.eyebrow).replace(/ · /g, "\u00a0· ")}</p>
          <h1 className="mt-3 font-display text-[clamp(2.75rem,8vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.03em] text-fg lg:text-[clamp(2.75rem,5.6vw,4.5rem)]">
            {site.identity.name}
          </h1>
          <p className="mt-3 font-display text-lg font-medium leading-snug text-fg sm:text-[22px]">{t(site.identity.title)}</p>

          <p className="mt-6 max-w-xl text-lg leading-snug text-fg">{t(site.hero.headline)}</p>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-fg-muted">{t(site.hero.subhead)}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className={buttonClass("primary", "group px-5")}>
              {t(site.hero.ctaPrimary)}
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
            <Link href="/cv" className={buttonClass("secondary", "px-5")}>
              <Download className="h-4 w-4" aria-hidden="true" />
              {ui("downloadCv")}
            </Link>
            <a
              href={site.identity.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className={iconButtonClass("h-12 w-12")}
            >
              <GithubIcon className="h-5 w-5" />
            </a>
          </div>

          <button
            type="button"
            onClick={openPalette}
            className="mt-5 hidden min-h-11 items-center gap-2 rounded-[8px] text-sm text-fg-dim transition-colors hover:text-fg md:inline-flex"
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
