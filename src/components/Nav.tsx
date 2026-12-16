"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { ChevronDown, Download, FileText, Menu, Moon, Search, Sun, X } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { openPalette } from "@/lib/palette";
import { SECTIONS } from "@/lib/sections";
import { setTheme, useTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";
import { CommandPalette } from "./CommandPalette";
import { Kbd, buttonClass, iconButtonClass } from "./ui";

const noSubscribe = () => () => {};
/** ⌘ on Apple keyboards, Ctrl elsewhere. Known only after mount. */
function useIsApple() {
  return useSyncExternalStore(noSubscribe, () => /Mac|iPhone|iPad|iPod/.test(navigator.userAgent), () => false);
}

function LanguageSwitch({ className }: { className?: string }) {
  const { ui, locale, setLocale } = useI18n();
  return (
    <div role="group" aria-label={ui("langGroup")} className={cn("flex h-11 rounded-[10px] border border-border bg-surface p-0.5", className)}>
      {(["fr", "en"] as const).map((l) => (
        <button
          key={l}
          type="button"
          aria-pressed={locale === l}
          aria-label={l === "en" ? ui("langEnglish") : ui("langFrench")}
          onClick={() => setLocale(l)}
          className={cn(
            // 38px pill; the ::before stretches the hit area over the group's full 44px.
            "relative inline-flex min-w-11 items-center justify-center rounded-[8px] px-2 font-mono text-xs font-semibold transition-colors before:absolute before:inset-x-0 before:-inset-y-[3px]",
            locale === l ? "bg-surface-3 text-fg" : "text-fg-muted hover:text-fg",
          )}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

const CV_PDF = { fr: "/Amine_Hamane_CV_FR.pdf", en: "/Amine_Hamane_CV_EN.pdf" } as const;

/** The CV files, current language first: [href, label key, is a PDF download]. */
function useCvLinks() {
  const { ui, locale } = useI18n();
  const first = locale === "fr" ? "fr" : "en";
  const second = first === "fr" ? "en" : "fr";
  const label = (l: "fr" | "en") => ui(l === "fr" ? "cvPdfFr" : "cvPdfEn");
  return [
    { href: CV_PDF[first], label: label(first), pdf: true },
    { href: CV_PDF[second], label: label(second), pdf: true },
    { href: `/${locale}/cv`, label: ui("cvOnline"), pdf: false },
  ];
}

const cvItemClass =
  "flex min-h-11 items-center gap-2 rounded-[8px] px-3 text-sm text-fg-muted transition-colors hover:bg-surface-2 hover:text-fg";

/** Desktop "CV" control: a button that opens the two PDFs and the online CV. */
function CvMenu() {
  const { ui } = useI18n();
  const links = useCvLinks();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      wrapRef.current?.querySelector("button")?.focus();
    };
    const onDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <div ref={wrapRef} className="relative hidden sm:block">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={ui("downloadCv")}
        className={buttonClass("primary", "px-3.5")}
      >
        <Download className="h-4 w-4" aria-hidden="true" />
        CV
        <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", open && "rotate-180")} aria-hidden="true" />
      </button>
      {open && (
        <ul id={panelId} className="card absolute right-0 top-full z-10 mt-2 w-64 p-1.5 shadow-pop">
          {links.map((l) => (
            <li key={l.href}>
              {l.pdf ? (
                <a href={l.href} download onClick={() => setOpen(false)} className={cvItemClass}>
                  <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {l.label}
                </a>
              ) : (
                <Link href={l.href} onClick={() => setOpen(false)} className={cvItemClass}>
                  <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {l.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function Nav() {
  const { ui } = useI18n();
  const cvLinks = useCvLinks();
  const theme = useTheme();
  const apple = useIsApple();
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section in the middle of the screen; none while on the hero.
  useEffect(() => {
    const ids = ["top", ...SECTIONS.map((s) => s.id)];
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id === "top" ? null : e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenuOpen(false);
      document.getElementById("menu-button")?.focus();
    };
    // A tap anywhere outside the header closes the menu.
    const onDown = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    wide.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
      wide.removeEventListener("change", onWide);
    };
  }, [menuOpen]);

  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "light" ? "#f6f7f9" : "#0c0e12");
  }, [theme]);

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  return (
    <>
      <a href="#main" className="skip-link rounded-[10px] bg-accent px-4 py-3 text-sm font-semibold text-accent-fg">
        {ui("skipToContent")}
      </a>

      <header
        ref={headerRef}
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200",
          // Opaque while the menu is open, so nothing shows through behind the links.
          menuOpen ? "border-border bg-bg" : scrolled ? "nav-blur border-border" : "border-transparent",
        )}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-4 sm:px-6">
          <a
            href="#top"
            aria-label={`AH — ${ui("navHome")}`}
            className="mr-1 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] border border-accent font-mono text-sm font-semibold text-link transition-colors hover:bg-accent-soft"
          >
            AH
          </a>

          <nav aria-label={ui("mainNav")} className="hidden lg:block">
            <ul className="flex items-center">
              {SECTIONS.map((s) => {
                const on = active === s.id;
                return (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      aria-current={on ? "location" : undefined}
                      className={cn(
                        "relative inline-flex h-11 items-center px-3 text-sm transition-colors",
                        on ? "text-fg" : "text-fg-muted hover:text-fg",
                      )}
                    >
                      {ui(s.key)}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute inset-x-3 bottom-1 h-0.5 rounded-full bg-accent transition-opacity duration-200",
                          on ? "opacity-100" : "opacity-0",
                        )}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              onClick={openPalette}
              aria-keyshortcuts={apple ? "Meta+K" : "Control+K"}
              className={buttonClass("secondary", "px-3 text-fg-muted max-sm:w-11 max-sm:px-0")}
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <span className="max-sm:sr-only">{ui("searchOpen")}</span>
              <Kbd className="hidden xl:inline-flex">{apple ? "⌘K" : "Ctrl K"}</Kbd>
            </button>

            <LanguageSwitch className="hidden sm:flex" />

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? ui("themeToLight") : ui("themeToDark")}
              className={iconButtonClass()}
            >
              {theme === "dark" ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
            </button>

            <CvMenu />

            <button
              id="menu-button"
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={ui("menuToggle")}
              className={iconButtonClass("lg:hidden")}
            >
              {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        <motion.div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-accent"
          style={{ scaleX: reduce ? scrollYProgress : smoothProgress }}
        />

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              id="mobile-nav"
              aria-label={ui("mainNav")}
              initial={{ opacity: 0, y: reduce ? 0 : -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.12 } }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="border-t border-border lg:hidden"
            >
              <ul className="mx-auto max-w-6xl px-4 py-3 sm:px-6">
                {SECTIONS.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      onClick={() => setMenuOpen(false)}
                      aria-current={active === s.id ? "location" : undefined}
                      className={cn(
                        "flex min-h-12 items-center rounded-[10px] px-3 text-base transition-colors",
                        active === s.id ? "bg-surface-2 text-fg" : "text-fg-muted hover:bg-surface-2 hover:text-fg",
                      )}
                    >
                      {ui(s.key)}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mx-auto max-w-6xl border-t border-hairline px-4 py-3 sm:px-6">
                <p className="mono-label px-3 pb-1">{ui("downloadCv")}</p>
                <ul>
                  {cvLinks.map((l) => (
                    <li key={l.href}>
                      {l.pdf ? (
                        <a href={l.href} download onClick={() => setMenuOpen(false)} className={cn(cvItemClass, "min-h-12 text-base")}>
                          <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                          {l.label}
                        </a>
                      ) : (
                        <Link href={l.href} onClick={() => setMenuOpen(false)} className={cn(cvItemClass, "min-h-12 text-base")}>
                          <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                          {l.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mx-auto max-w-6xl px-4 pb-4 sm:hidden">
                <LanguageSwitch />
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <CommandPalette />
    </>
  );
}
