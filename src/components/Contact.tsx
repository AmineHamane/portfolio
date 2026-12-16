"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Download, Mail, MapPin, Phone } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { GithubIcon } from "./icons";
import { Reveal } from "./Reveal";
import { Eyebrow, buttonClass } from "./ui";

const CV_PDF = { fr: "/Amine_Hamane_CV_FR.pdf", en: "/Amine_Hamane_CV_EN.pdf" } as const;

export function Contact() {
  const { t, ui, site } = useI18n();
  const [copied, setCopied] = useState(false);
  const { email, phone, githubUrl } = site.identity;

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(id);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      /* clipboard unavailable: the address is shown on the button */
    }
  };

  return (
    <section id="contact" tabIndex={-1} className="mx-auto max-w-6xl px-4 py-20 outline-none sm:px-6 sm:py-28">
      <Reveal>
        <div className="card dot-grid relative overflow-hidden p-6 sm:p-10 lg:p-12">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-r from-surface via-surface/95 to-surface/60" />
          <div className="relative">
            <Eyebrow>{ui("contactEyebrow")}</Eyebrow>
            <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold tracking-[-0.02em] text-fg sm:text-4xl md:text-5xl md:leading-[1.05]">
              {ui("contactHeading")}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-fg-muted sm:text-lg">{ui("contactSub")}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href={`mailto:${email}`} className={buttonClass("primary", "max-w-full px-5")}>
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{email}</span>
              </a>
              <button type="button" onClick={copy} className={buttonClass("secondary", "px-5")}>
                {copied ? <Check className="h-4 w-4 text-ok" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                {copied ? ui("copied") : ui("copyEmail")}
              </button>
              <span aria-live="polite" className="sr-only">
                {copied ? ui("copied") : ""}
              </span>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-3">
              <a href={`tel:${phone.replace(/[^0-9+]/g, "")}`} className={buttonClass("secondary", "px-5")}>
                <Phone className="h-4 w-4" aria-hidden="true" />
                {ui("callMe")} <span className="font-mono">{phone}</span>
              </a>
              <a href={githubUrl} target="_blank" rel="noopener noreferrer" className={buttonClass("secondary", "px-5")}>
                <GithubIcon className="h-4 w-4" />
                {ui("viewGithub")}
              </a>
              <a href={CV_PDF.fr} download className={buttonClass("secondary", "px-5")}>
                <Download className="h-4 w-4" aria-hidden="true" />
                {ui("cvPdfFr")}
              </a>
              <a href={CV_PDF.en} download className={buttonClass("secondary", "px-5")}>
                <Download className="h-4 w-4" aria-hidden="true" />
                {ui("cvPdfEn")}
              </a>
            </div>

            <p className="mt-6 inline-flex min-h-11 items-center gap-2 border-t border-border pt-5 text-sm text-fg-muted sm:mt-8">
              <MapPin className="h-4 w-4 text-link" aria-hidden="true" />
              {t(site.identity.location)}
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
