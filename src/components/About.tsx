"use client";

import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function About() {
  const { t, tl, ui, site } = useI18n();
  const body = tl(site.about.body);
  const last = body.length - 1;

  return (
    <section id="about" tabIndex={-1} className="mx-auto max-w-6xl px-4 py-20 outline-none sm:px-6 sm:py-28">
      <SectionHeading eyebrow={ui("aboutEyebrow")} heading={t(site.about.heading)} />

      <Reveal>
        <div className="max-w-3xl space-y-5">
          {body.map((p, i) => (
            <p
              key={i}
              className={cn(
                "text-base leading-relaxed sm:text-[17px]",
                // The last paragraph says what has not been done in production: it stays as visible as the rest.
                i === last ? "border-l-2 border-accent pl-4 text-fg" : "text-fg-muted",
              )}
            >
              {p}
            </p>
          ))}
        </div>
      </Reveal>

      <Reveal className="mt-14 sm:mt-16">
        <h3 className="font-display text-2xl font-bold tracking-[-0.01em] text-fg">{t(site.aiPractice.heading)}</h3>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-fg-muted">{t(site.aiPractice.intro)}</p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {site.aiPractice.points.map((p, i) => (
            <li key={i} className="card p-5">
              <h4 className="font-display text-base font-semibold text-fg">{t(p.title)}</h4>
              <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">{t(p.body)}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
