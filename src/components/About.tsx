"use client";

import { useEffect, useRef } from "react";
import { animate, motion, useInView, useMotionValue, useTransform } from "motion/react";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { openProject } from "@/lib/projectLink";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const FLAGSHIP_ID = "jd-market-v2";

/**
 * Stat value with a short count-up the first time it scrolls into view.
 * The server HTML and screen readers get the final value; nothing moves when
 * the tile is already on screen or reduced motion is on.
 */
function StatValue({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const target = parseInt(value.replace(/\D/g, ""), 10) || 0;
  const suffix = value.replace(/[0-9]/g, "");
  const count = useMotionValue(target);
  const text = useTransform(count, (v) => String(Math.round(v)));
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const armed = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) return;
    armed.current = true;
    count.set(0);
  }, [count]);

  useEffect(() => {
    if (!inView || !armed.current) return;
    armed.current = false;
    const controls = animate(count, target, { duration: 0.9, ease: [0.22, 1, 0.36, 1] });
    return () => controls.stop();
  }, [inView, count, target]);

  return (
    <span ref={ref}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">
        <motion.span>{text}</motion.span>
        {suffix}
      </span>
    </span>
  );
}

function StatTile({ label, value, href }: { label: string; value: string; href?: string }) {
  const body = (
    <>
      <span className="text-sm text-fg-muted">{label}</span>
      <span className="mt-auto flex items-end justify-between gap-2 pt-6">
        <span className="text-5xl font-semibold leading-none tracking-[-0.02em] text-fg">
          <StatValue value={value} />
        </span>
        {href && <ArrowRight className="mb-1 h-5 w-5 text-link transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />}
      </span>
    </>
  );
  const cls = "card flex h-full min-h-36 flex-col p-5";
  return href ? (
    <a href={href} className={cn(cls, "card-hover group")}>
      {body}
    </a>
  ) : (
    <div className={cls}>{body}</div>
  );
}

const IN_PROGRESS = /\s*\((in progress|en cours)\)\s*$/i;

export function About() {
  const { t, ui, site } = useI18n();
  const flagship = site.projects.find((p) => p.id === FLAGSHIP_ID);
  const [years, projects] = site.stats;

  return (
    <section id="about" tabIndex={-1} className="mx-auto max-w-6xl px-4 py-20 outline-none sm:px-6 sm:py-28">
      <SectionHeading eyebrow={ui("aboutEyebrow")} heading={t(site.about.heading)} />

      <Reveal>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <div className="card col-span-2 p-6 sm:p-7 lg:row-span-2">
            <p className="text-base leading-relaxed text-fg-muted sm:text-[17px]">{t(site.about.body)}</p>
          </div>

          <StatTile label={t(years.label)} value={years.value} />
          <StatTile label={t(projects.label)} value={projects.value} href="#projects" />

          {flagship && (
            <div className="card col-span-2 flex flex-col p-5 sm:p-6">
              <p className="flex items-center gap-2 text-sm text-fg-muted">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-ok" />
                {ui("inProduction")}
              </p>
              <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <p className="font-display text-2xl font-bold tracking-[-0.01em] text-fg">{flagship.name}</p>
                <button
                  type="button"
                  onClick={() => openProject(flagship.id)}
                  className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-link hover:underline"
                >
                  {ui("caseStudy")}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <p className="mt-1 text-sm leading-relaxed text-fg-muted">{t(flagship.tagline)}</p>
              {flagship.links && flagship.links.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {flagship.links.map((l) => (
                    <li key={l.href}>
                      <a
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-1.5 rounded-[10px] border border-border px-3 text-sm text-fg transition-colors hover:border-border-strong hover:bg-surface-2"
                      >
                        {l.label}
                        <ArrowUpRight className="h-3.5 w-3.5 text-fg-dim" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          <div className="card col-span-2 p-5 sm:p-6 md:col-span-1 lg:col-span-2">
            <h3 className="text-sm text-fg-muted">{ui("certsHeading")}</h3>
            <ul className="mt-3 space-y-2.5">
              {site.certifications.map((c) => {
                const label = t(c);
                const pending = IN_PROGRESS.test(label);
                return (
                  <li key={c.en} className="flex items-center gap-2.5 text-[15px] text-fg">
                    {pending ? (
                      <span aria-hidden="true" className="mx-[3px] h-2 w-2 shrink-0 rounded-full bg-warn" />
                    ) : (
                      <Check className="h-3.5 w-3.5 shrink-0 text-ok" aria-hidden="true" />
                    )}
                    <span>{label.replace(IN_PROGRESS, "")}</span>
                    {pending && <span className="text-sm text-fg-muted">· {ui("statusInProgress").toLowerCase()}</span>}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="card col-span-2 p-5 sm:p-6 md:col-span-1 lg:col-span-2">
            <h3 className="text-sm text-fg-muted">{ui("cvLanguages")}</h3>
            <ul className="mt-3 space-y-2.5">
              {site.identity.languages.map((l) => {
                const [name, level] = t(l).split(" — ");
                return (
                  <li key={l.en} className="flex items-baseline justify-between gap-3 text-[15px]">
                    <span className="text-fg">{name}</span>
                    {level && <span className="text-sm text-fg-muted">{level}</span>}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
