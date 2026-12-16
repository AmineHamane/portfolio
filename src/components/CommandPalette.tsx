"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState, useSyncExternalStore, type ComponentType } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useIsPresent, useReducedMotion } from "motion/react";
import { CornerDownLeft, Download, FileText, FolderOpen, Hash, Languages, Mail, Moon, Search, Sun, Wrench } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { lockPage, restoreFocus } from "@/lib/modal";
import { goToSection, onPaletteRequest } from "@/lib/palette";
import { openProject } from "@/lib/projectLink";
import { ORIGIN_UI, STATUS_UI } from "@/lib/projectMeta";
import { SECTIONS } from "@/lib/sections";
import { CONTEXT_UI, requestSkill, skillIndex, skillLabel } from "@/lib/skillIndex";
import { setTheme, useTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";
import { GithubIcon } from "./icons";
import { Kbd } from "./ui";

type Group = "sections" | "projects" | "skills" | "actions";
type Item = {
  key: string;
  group: Group;
  label: string;
  hint?: string;
  /** Normalised text the query is matched against. */
  search: string;
  icon: ComponentType<{ className?: string }>;
  run: () => void;
};

const GROUPS: Group[] = ["sections", "projects", "skills", "actions"];
const MAX_SKILLS = 8;

/** Lower case, accents removed: "competences" finds "Compétences". */
const norm = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

function score(item: Item, q: string, tokens: string[]): number | null {
  if (!tokens.length) return 0;
  if (!tokens.every((t) => item.search.includes(t))) return null;
  const label = norm(item.label);
  if (label.startsWith(q)) return 0;
  if (label.includes(q)) return 1;
  if (tokens.every((t) => label.includes(t))) return 2;
  return 3;
}

const noSubscribe = () => () => {};

const CV_PDF = { fr: "/Amine_Hamane_CV_FR.pdf", en: "/Amine_Hamane_CV_EN.pdf" } as const;

/** Start a file download without leaving the page. */
function downloadFile(href: string) {
  const a = document.createElement("a");
  a.href = href;
  a.download = "";
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  // New key on every open: reopening during the close animation starts fresh
  // instead of bringing the closing palette (and its old query) back.
  const [session, setSession] = useState(0);
  const openRef = useRef(false);
  const returnTo = useRef<Element | null>(null);
  const restoreAfter = useRef(true);
  const mounted = useSyncExternalStore(noSubscribe, () => true, () => false);

  const show = useCallback(() => {
    if (openRef.current) return;
    returnTo.current = document.activeElement;
    restoreAfter.current = true;
    openRef.current = true;
    setSession((n) => n + 1);
    setOpen(true);
  }, []);

  const hide = useCallback((restore: boolean) => {
    if (!openRef.current) return;
    restoreAfter.current = restore;
    openRef.current = false;
    setOpen(false);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey || e.key.toLowerCase() !== "k") return;
      e.preventDefault();
      if (openRef.current) hide(true);
      else show();
    };
    window.addEventListener("keydown", onKey);
    const off = onPaletteRequest(show);
    return () => {
      window.removeEventListener("keydown", onKey);
      off();
    };
  }, [show, hide]);

  // The page behind is inert while open; focus goes back on close unless the
  // chosen action moved it (a case study, a section).
  useEffect(() => {
    if (!open) return;
    const unlock = lockPage();
    return () => {
      unlock();
      if (restoreAfter.current) restoreFocus(returnTo.current);
    };
  }, [open]);

  if (!mounted) return null;
  return createPortal(<AnimatePresence>{open && <PaletteDialog key={`palette-${session}`} onClose={hide} />}</AnimatePresence>, document.body);
}

function PaletteDialog({ onClose }: { onClose: (restoreFocus: boolean) => void }) {
  const { ui, t, toggle, site, locale } = useI18n();
  const theme = useTheme();
  const router = useRouter();
  const reduce = useReducedMotion();
  const present = useIsPresent();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const baseId = useId();
  const listId = `${baseId}-list`;
  const titleId = `${baseId}-title`;
  const optionId = (i: number) => `${baseId}-opt-${i}`;

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const items = useMemo<Item[]>(() => {
    const list: Item[] = [];
    for (const s of SECTIONS) {
      list.push({
        key: `section-${s.id}`,
        group: "sections",
        label: ui(s.key),
        search: norm(`${ui(s.key)} ${s.id}`),
        icon: Hash,
        run: () => {
          onClose(false);
          goToSection(s.id, !reduce);
        },
      });
    }
    for (const p of site.projects) {
      const origin = ui(ORIGIN_UI[p.origin]);
      const status = ui(STATUS_UI[p.status]);
      list.push({
        key: `project-${p.id}`,
        group: "projects",
        label: t(p.name),
        hint: `${origin} · ${status}`,
        search: norm([t(p.name), t(p.tagline), origin, status, ...p.techStack].join(" ")),
        icon: FolderOpen,
        run: () => {
          onClose(false);
          openProject(p.id);
        },
      });
    }
    for (const e of skillIndex.values()) {
      const parts = [ui(CONTEXT_UI[e.context])];
      if (e.projects) parts.push(`${e.projects} ${e.projects === 1 ? ui("projectOne") : ui("projectMany")}`);
      if (e.jobs) parts.push(`${e.jobs} ${e.jobs === 1 ? ui("roleOne") : ui("roleMany")}`);
      list.push({
        key: `skill-${e.skill.name}`,
        group: "skills",
        label: skillLabel(e.skill, locale),
        hint: parts.join(" · "),
        search: norm([e.skill.name, e.skill.fr ?? "", ...(e.skill.aliases ?? [])].join(" ")),
        icon: Wrench,
        run: () => {
          onClose(false);
          requestSkill(e.skill.name);
          goToSection("skills", !reduce);
        },
      });
    }
    list.push(
      {
        key: "action-cv-fr",
        group: "actions",
        label: ui("cvPdfFr"),
        hint: "PDF",
        search: norm(`${ui("downloadCv")} ${ui("cvPdfFr")} cv resume pdf francais french`),
        icon: Download,
        run: () => {
          onClose(true);
          downloadFile(CV_PDF.fr);
        },
      },
      {
        key: "action-cv-en",
        group: "actions",
        label: ui("cvPdfEn"),
        hint: "PDF",
        search: norm(`${ui("downloadCv")} ${ui("cvPdfEn")} cv resume pdf anglais english`),
        icon: Download,
        run: () => {
          onClose(true);
          downloadFile(CV_PDF.en);
        },
      },
      {
        key: "action-cv-online",
        group: "actions",
        label: ui("cvOnline"),
        hint: `/${locale}/cv`,
        search: norm(`${ui("cvOnline")} cv resume en ligne online`),
        icon: FileText,
        run: () => {
          onClose(false);
          router.push(`/${locale}/cv`);
        },
      },
      {
        key: "action-lang",
        group: "actions",
        label: ui("actLangSwitch"),
        hint: "FR / EN",
        search: norm(`${ui("actLangSwitch")} langue language francais english`),
        icon: Languages,
        run: () => {
          toggle();
          onClose(true);
        },
      },
      {
        key: "action-theme",
        group: "actions",
        label: theme === "dark" ? ui("themeToLight") : ui("themeToDark"),
        search: norm(`${ui("themeToLight")} ${ui("themeToDark")} theme`),
        icon: theme === "dark" ? Sun : Moon,
        run: () => {
          setTheme(theme === "dark" ? "light" : "dark");
          onClose(true);
        },
      },
      {
        key: "action-email",
        group: "actions",
        label: ui("emailMe"),
        hint: site.identity.email,
        search: norm(`${ui("emailMe")} email courriel contact ${site.identity.email}`),
        icon: Mail,
        run: () => {
          onClose(true);
          window.location.href = `mailto:${site.identity.email}`;
        },
      },
      {
        key: "action-github",
        group: "actions",
        label: ui("actGithub"),
        hint: `github.com/${site.identity.github}`,
        search: norm(`${ui("actGithub")} github code`),
        icon: GithubIcon,
        run: () => {
          onClose(true);
          window.open(site.identity.githubUrl, "_blank", "noopener,noreferrer");
        },
      },
    );
    return list;
  }, [ui, t, toggle, site, locale, theme, router, reduce, onClose]);

  const q = norm(query.trim());
  const groups = useMemo(() => {
    const tokens = q.split(/\s+/).filter(Boolean);
    return GROUPS.map((group) => {
      if (!tokens.length && group === "skills") return { group, rows: [] as Item[] };
      const scored = items
        .filter((i) => i.group === group)
        .map((i) => ({ i, s: score(i, q, tokens) }))
        .filter((r): r is { i: Item; s: number } => r.s !== null)
        .sort((a, b) => a.s - b.s);
      const rows = scored.map((r) => r.i);
      return { group, rows: group === "skills" ? rows.slice(0, MAX_SKILLS) : rows };
    }).filter((g) => g.rows.length);
  }, [items, q]);

  const flat = useMemo(() => groups.flatMap((g) => g.rows), [groups]);
  const activeIndex = flat.length ? Math.min(active, flat.length - 1) : -1;

  useEffect(() => {
    if (activeIndex >= 0) document.getElementById(optionId(activeIndex))?.scrollIntoView({ block: "nearest" });
    // optionId only depends on the stable baseId
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex]);

  const groupLabel = (g: Group) =>
    g === "sections" ? ui("palSections") : g === "projects" ? ui("navProjects") : g === "skills" ? ui("navSkills") : ui("palActions");

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      onClose(true);
      return;
    }
    if (e.key === "Tab") {
      // The search field is the only stop inside the dialog.
      e.preventDefault();
      inputRef.current?.focus();
      return;
    }
    if (!flat.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((activeIndex + 1) % flat.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((activeIndex - 1 + flat.length) % flat.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      flat[activeIndex]?.run();
    }
  };

  return (
    // While it fades out, a closing palette can no longer be used or focused.
    <div inert={!present} className="fixed inset-0 z-[100] flex items-start justify-center p-3 pt-[10vh] sm:p-4 sm:pt-[12vh]" onKeyDown={onKeyDown}>
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 bg-black/60"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.1 } }}
        transition={{ duration: 0.15 }}
        onClick={() => onClose(true)}
      />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        initial={{ opacity: 0, y: reduce ? 0 : -8, scale: reduce ? 1 : 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.1 } }}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className="card relative w-full max-w-xl overflow-hidden shadow-pop outline-none"
      >
        <h2 id={titleId} className="sr-only">
          {ui("paletteTitle")}
        </h2>
        <div className="flex items-center gap-3 border-b border-border px-4">
          <Search className="h-4 w-4 shrink-0 text-fg-dim" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded={flat.length > 0}
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={activeIndex >= 0 ? optionId(activeIndex) : undefined}
            aria-label={ui("paletteTitle")}
            placeholder={ui("palettePlaceholder")}
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            className="h-14 min-w-0 flex-1 bg-transparent text-base text-fg outline-none placeholder:text-fg-dim"
          />
          <Kbd className="hidden sm:inline-flex">Esc</Kbd>
        </div>

        {flat.length ? (
          <div
            id={listId}
            role="listbox"
            aria-label={ui("paletteTitle")}
            onMouseDown={(e) => e.preventDefault()}
            className="max-h-[min(58vh,26rem)] overflow-y-auto overscroll-contain p-2"
          >
            {groups.map(({ group, rows }) => (
              <div key={group} role="group" aria-labelledby={`${baseId}-group-${group}`}>
                <div id={`${baseId}-group-${group}`} className="px-3 pb-1 pt-3 font-mono text-xs uppercase tracking-[0.14em] text-fg-dim">
                  {groupLabel(group)}
                </div>
                {rows.map((item) => {
                  const index = flat.indexOf(item);
                  const on = index === activeIndex;
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.key}
                      id={optionId(index)}
                      role="option"
                      aria-selected={on}
                      onMouseMove={() => !on && setActive(index)}
                      onClick={() => item.run()}
                      className={cn(
                        "flex min-h-11 cursor-pointer items-center gap-3 rounded-[10px] px-3 py-2 text-sm",
                        on ? "bg-accent-soft text-fg" : "text-fg-muted",
                      )}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span className="min-w-0 flex-1 truncate">{item.label}</span>
                      {item.hint && (
                        <span className="hidden max-w-[48%] shrink-0 truncate font-mono text-xs text-fg-dim sm:block">{item.hint}</span>
                      )}
                      <CornerDownLeft className={cn("h-4 w-4 shrink-0 text-link", on ? "opacity-100" : "opacity-0")} aria-hidden="true" />
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        ) : (
          <p role="status" className="px-4 py-10 text-center text-sm text-fg-muted">
            {ui("paletteEmpty")}
          </p>
        )}

        <div className="hidden border-t border-border px-4 py-2.5 font-mono text-xs text-fg-dim sm:block">{ui("paletteHint")}</div>
      </motion.div>
    </div>
  );
}
