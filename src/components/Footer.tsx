"use client";

import { ArrowUp, Download, Mail } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { GithubIcon } from "./icons";
import { buttonClass, iconButtonClass } from "./ui";

const CV_PDF = { fr: "/Amine_Hamane_CV_FR.pdf", en: "/Amine_Hamane_CV_EN.pdf" } as const;

export function Footer() {
  const { ui, site } = useI18n();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row sm:px-6">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-accent font-mono text-sm font-semibold text-link"
          >
            AH
          </span>
          <div className="text-sm">
            <p className="font-medium text-fg">{site.identity.name}</p>
            <p className="text-xs text-fg-dim">
              © {year} · {ui("rights")}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <a href={CV_PDF.fr} download className={buttonClass("ghost")}>
            <Download className="h-4 w-4" aria-hidden="true" />
            {ui("cvPdfFr")}
          </a>
          <a href={CV_PDF.en} download className={buttonClass("ghost")}>
            <Download className="h-4 w-4" aria-hidden="true" />
            {ui("cvPdfEn")}
          </a>
          <a href={`mailto:${site.identity.email}`} aria-label={ui("emailMe")} className={iconButtonClass()}>
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>
          <a href={site.identity.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={iconButtonClass()}>
            <GithubIcon className="h-4 w-4" />
          </a>
          <a href="#top" className={buttonClass("secondary", "text-fg-muted")}>
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
            {ui("backToTop")}
          </a>
        </div>
      </div>
      <p className="border-t border-hairline py-4 text-center font-mono text-xs text-fg-dim">{ui("builtWith")}</p>
    </footer>
  );
}
