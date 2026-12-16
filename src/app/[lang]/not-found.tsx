"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { buttonClass } from "@/components/ui";
import { useI18n } from "@/lib/i18n";

export default function NotFound() {
  const { locale, ui } = useI18n();
  return (
    <main id="main" className="mx-auto flex min-h-screen max-w-xl flex-col items-start justify-center gap-5 px-6">
      <p className="font-mono text-sm text-link">404</p>
      <h1 className="font-display text-3xl font-bold tracking-[-0.02em] text-fg sm:text-4xl">{ui("notFoundTitle")}</h1>
      <p className="text-base leading-relaxed text-fg-muted">{ui("notFoundBody")}</p>
      <Link href={`/${locale}`} className={buttonClass("primary", "px-5")}>
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        {ui("notFoundHome")}
      </Link>
    </main>
  );
}
