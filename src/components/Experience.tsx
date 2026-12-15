"use client";

import { useRef } from "react";
import { motion, useScroll } from "motion/react";
import { GraduationCap } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useReduced } from "@/lib/useHydrated";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  const { t, tl, tp, ui, site } = useI18n();
  const reduce = useReduced();
  const railRef = useRef<HTMLOListElement>(null);
  // The rail fills as the timeline scrolls past the middle of the screen.
  const { scrollYProgress } = useScroll({ target: railRef, offset: ["start 70%", "end 55%"] });

  return (
    <section id="experience" tabIndex={-1} className="mx-auto max-w-6xl px-4 py-20 outline-none sm:px-6 sm:py-28">
      <SectionHeading eyebrow={ui("experienceEyebrow")} heading={ui("experienceHeading")} />

      <div className="relative">
        <div aria-hidden="true" className="absolute bottom-3 left-[9px] top-3 w-0.5 rounded-full bg-border" />
        <motion.div
          aria-hidden="true"
          className="absolute bottom-3 left-[9px] top-3 w-0.5 origin-top rounded-full bg-accent"
          style={{ scaleY: reduce ? 1 : scrollYProgress }}
        />
        <ol ref={railRef} className="space-y-6">
          {site.experience.map((job, i) => (
            <li key={i} id={`job-${i}`} tabIndex={-1} data-anchor className="group relative pl-9 outline-none sm:pl-11">
              <span
                aria-hidden="true"
                className="absolute left-[3px] top-6 h-3.5 w-3.5 rounded-full border-2 border-accent bg-bg"
              />
              <Reveal>
                <div className="card p-5 transition-colors group-focus:border-accent sm:p-6">
                  <p className="font-mono text-xs text-link">{tp(job.period)}</p>
                  <h3 className="mt-2 font-display text-xl font-bold tracking-[-0.01em] text-fg">{t(job.role)}</h3>
                  <p className="mt-0.5 text-sm text-fg-muted">
                    {t(job.company)} · {job.location}
                  </p>
                  <ul className="mt-4 max-w-[75ch] space-y-2.5">
                    {tl(job.bullets).map((b, bi) => (
                      <li key={bi} className="flex gap-3 text-[15px] leading-relaxed text-fg-muted">
                        <span aria-hidden="true" className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-fg-dim" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>

      <Reveal className="mt-10">
        <h3 className="flex items-center gap-2 text-sm text-fg-muted">
          <GraduationCap className="h-4 w-4 text-link" aria-hidden="true" />
          {ui("educationHeading")}
        </h3>
        <ul className="mt-3 grid gap-4 md:grid-cols-2">
          {site.education.map((e, i) => (
            <li key={i} className="card p-5 sm:p-6">
              <p className="font-display text-lg font-semibold text-fg">{t(e.degree)}</p>
              <p className="text-sm text-fg-muted">{e.school}</p>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">{t(e.detail)}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
