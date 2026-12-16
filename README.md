# Amine Hamane — Portfolio

Bilingual (French and English) portfolio and CV of **Amine Hamane**, Systems Administrator | Microsoft 365 & Azure | Automation, DevOps & AI.

**Live:** [amine-hamane.vercel.app](https://amine-hamane.vercel.app) (French at `/fr`, English at `/en`)

The site presents IT operations work first, then automation and AI. Every project says where it was done (employer, client, own product, personal lab or course) and how far it went (in production, delivered, closed test, prototype, in progress). Lab case studies list the status of each item (implemented and tested, implemented with limitations, in progress, planned, conceptual) and where it was exercised (trial tenant, local simulation or offline code).

## Features

- **French and English routes.** `/` redirects to `/fr` or `/en`: a saved choice first, then French for visitors in Québec, then the browser language. The choice is kept in a cookie.
- **Featured work**, a case study for every project (deep link `/<lang>#project/<id>`), and two interactive demos that run in the browser on synthetic data: a data-reconciliation reconstruction and a permission-aware document assistant.
- **Experience with computed totals.** Durations come from the dates. Overlapping months are counted once, and Microsoft 365 and Azure experience are shown separately from total IT experience.
- **Skill explorer.** Each skill lists the jobs and projects behind it and its context: professional, in production, lab or course, or still being learned. No percentages.
- **CV**, generated from the same content: `/<lang>/cv` on screen, plus `public/Amine_Hamane_CV_FR.pdf` and `public/Amine_Hamane_CV_EN.pdf`.
- **Built-in pieces:** search palette (Ctrl/⌘K), light and dark themes, structured data (schema.org ProfilePage), generated social preview images, a sitemap with hreflang alternates, and robots.txt. The site works by keyboard and respects reduced motion.

## Stack

Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS v4, Motion, lucide-react. `next.config.ts` sets `output: "standalone"`.

## Develop

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm run start
```

## Content

All content lives in `src/content/` and is typed in `types.ts`:

| File | Holds |
| --- | --- |
| `profile.ts` | identity, jobs (with dates), education, certifications, languages; durations computed from the dates |
| `projects.ts` | every project and case study, with origin, status and per-item lab status |
| `skills.ts` | skill groups; a skill must be backed by a job or a project, or be marked as being learned |
| `site.ts` | page text, CV summary and every interface string, in both languages |
| `consoleDemo.ts` | the illustrative console scenarios in the hero |
| `demos/` | synthetic data for the two interactive demos |

`src/lib/skillIndex.ts` computes the evidence for each skill and fails the build if a skill has no evidence and is not marked as being learned, or names an unknown job or project.

## CV PDFs

With the site running (`npm run build && npm run start -- -p 3210`):

```bash
python scripts/build-cv-pdfs.py --base-url http://localhost:3210
python scripts/check-cv-pdfs.py
```

The check fails if a PDF is longer than two pages or misses its key text and links.

## Deploy

The Vercel project is deployed from the command line (`vercel` / `vercel --prod`); see the Vercel CLI documentation. A `Dockerfile` and `docker-compose.yml` are included for self-hosting.

---

© Amine Hamane.
