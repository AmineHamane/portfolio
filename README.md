# Amine Hamane — Portfolio

A modern, bilingual (EN/FR), animated portfolio for **Amine Hamane** — Python Developer · Automation & AI · Microsoft 365 / Azure.

**🌐 Live:** [amine-hamane.vercel.app](https://amine-hamane.vercel.app)

An "operations console" design, dark by default with a light theme: a live console demo in the hero, a linkable case study for every project (`/#project/<id>`), a skill explorer that shows where each skill was used (projects and jobs), a Ctrl/⌘K search palette, and a print-ready CV page. Keyboard-accessible and reduced-motion aware.

## Stack

- **Next.js 16** (App Router, Turbopack) + **React 19** + **TypeScript**
- **Tailwind CSS v4** (design tokens via `@theme`)
- **Motion** (`motion/react`) for animation
- **lucide-react** icons
- Static export–friendly; runs as a standalone Node server in Docker

## Develop

```bash
npm install
npm run dev
# http://localhost:3000
```

## Production build

```bash
npm run build
npm run start
```

`next.config.ts` sets `output: "standalone"`, so the build emits a self-contained server in `.next/standalone`.

## Run with Docker (self-host)

```bash
# Build + run with compose
docker compose up --build -d
# → http://localhost:3000

# or plain Docker
docker build -t amine-portfolio .
docker run -p 3000:3000 amine-portfolio
```

The image is multi-stage and ships only the standalone server + static assets (small, non-root user, healthcheck included).

## Deploy to Vercel (optional)

Push to GitHub and import the repo at [vercel.com/new](https://vercel.com/new). Zero config — Next.js is auto-detected.

## Project structure

```
src/
├─ app/
│  ├─ layout.tsx        # fonts, metadata, i18n provider
│  ├─ page.tsx          # single-page composition
│  ├─ globals.css       # design system (Tailwind v4 @theme + utilities)
│  └─ cv/page.tsx       # print-ready bilingual CV (Print → Save as PDF)
├─ components/          # Nav, Hero (+OpsConsole), About, Skills, Projects (+ProjectCard, CaseStudy, Pipeline), Experience, Contact, Footer, CommandPalette
├─ content/
│  ├─ types.ts          # content model types
│  ├─ site.ts           # ⭐ single source of truth (bilingual content + projects)
│  ├─ recentProjects.ts # 2026 projects, imported by site.ts
│  └─ consoleDemo.ts    # scripted lines for the hero console (illustrative data)
└─ lib/
   ├─ i18n.tsx          # locale context (EN/FR, localStorage + <html lang>)
   ├─ theme.ts          # light/dark theme (+ theme-script.ts: set before paint, no flash)
   ├─ projectLink.ts    # case-study deep links (#project/<id>) and Back-button behaviour
   ├─ skillIndex.ts     # skill → projects and jobs that used it
   ├─ palette.ts        # Ctrl/⌘K search palette events
   ├─ modal.ts          # page lock + focus return for dialogs
   └─ projectMeta.ts    # status/category → UI label maps
```

## Editing content

Everything a recruiter sees lives in [`src/content/site.ts`](src/content/site.ts) and [`src/content/recentProjects.ts`](src/content/recentProjects.ts). Each translatable field is an `{ en, fr }` object; tech names and metrics are language-neutral. Add a project by appending to the `projects` array — the cards, filters, case study, search palette and skill explorer pick it up automatically. Set `privateCode: true` when the source is not public (the card then shows a lock instead of a repository link), and `hideOnCv: true` to keep a project off the CV.

## The CV

Visit `/cv`, toggle **EN/FR**, and click **Print / Save as PDF**. The page is print-optimized (Letter, clean white sheet) and produces a polished one/two-page résumé that matches the site content.

---

© Amine Hamane. Built with Next.js, Tailwind & Motion.
