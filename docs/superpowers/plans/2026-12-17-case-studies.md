# Case Studies Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans or superpowers:subagent-driven-development to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add dedicated, indexable `/work/<slug>` case-study pages for three builds, drafted honestly from existing project descriptions.

**Architecture:** A static `CASE_STUDIES` map in `lib/data.ts` adds narrative fields keyed to existing `PORTFOLIO_ITEMS`; a dynamic server route `app/work/[slug]/page.tsx` renders a case-study template (statically generated); matching Work cards link through and slugs join the sitemap.

**Tech Stack:** Next.js 16 App Router (server components), React 19, Tailwind v4, lucide-react.

**Spec:** `docs/superpowers/specs/2026-12-17-case-studies-design.md`

## Global Constraints
- No invented results, metrics, clients, or testimonials — content drawn only from each item's existing `description`/`technologies`; omit a results block (none exist).
- Commits authored by owner only: `git -c user.name=GraceGate -c user.email=f.gracegate@gmail.com`, no Claude attribution.
- Keep brand, accessibility, perf posture. No DB/schema change (content static).
- No unit-test harness: verify with `npx tsc --noEmit`, `npm run lint` (0 errors), production build, and a browser screenshot + console-error check. Build env: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SITE_URL`.
- Three projects/slugs: `w2` → `gracegate-portfolio-cms`, `w4` → `pram-store`, `w7` → `kele-bites-dashboard`.

## Review Focus
- **Unknown slug** (`/work/anything`) → must `notFound()` (404), not crash. Pinned in Task 2.
- **A case-study project missing from `PORTFOLIO_ITEMS`** (id typo) → `getCaseStudy` returns null and the page 404s rather than throwing. Pinned in Task 1/2.
- **Subpage nav** — the full scroll-spy `Navbar` uses `#id` anchors that don't exist on a subpage; the page uses a minimal header linking back to `/#work`. Pinned in Task 2.
- **Card link only on the three** — Work cards without a case study show no case-study link. Pinned in Task 3.
- **Sitemap** includes the three `/work/<slug>` URLs. Pinned in Task 3.

---

### Task 1: Case-study data + lookup

**Files:**
- Modify: `lib/data.ts`

**Interfaces:**
- Produces:
  - `interface CaseStudy { id: string; slug: string; summary: string; brief: string; approach: string; built: string[] }`
  - `const CASE_STUDIES: CaseStudy[]` — three entries (ids `w2`, `w4`, `w7`) with the slugs above; `summary`/`brief`/`approach`/`built` written **only from** that item's existing `description` (no new facts).
  - `function getCaseStudy(slug: string): { study: CaseStudy; item: PortfolioItem } | null` — finds the study by slug, then the `PORTFOLIO_ITEMS` entry by `study.id`; returns `null` if either is missing.
  - `function caseStudySlugs(): string[]` — the slugs of studies whose `id` exists in `PORTFOLIO_ITEMS`.
  - `function caseStudyIdSet(): Set<string>` — ids that have a case study (for Work card links).

- [ ] **Step 1: Add the `CaseStudy` type, `CASE_STUDIES` (3 entries), and the three helpers** in `lib/data.ts`. Copy phrasing from each item's `description`; invent nothing.
- [ ] **Step 2: Verify** `npx tsc --noEmit` passes (exit 0).
- [ ] **Step 3: Commit.**

---

### Task 2: The case-study page route

**Files:**
- Create: `app/work/[slug]/page.tsx`
- Create: `components/work/StartProjectButton.tsx` (small client component)

**Interfaces:**
- Consumes: `getCaseStudy`, `caseStudySlugs` (Task 1); existing `CTA`, `Footer` components; `CONTACT` from data.
- `StartProjectButton` is `'use client'`, uses `useContact()` to open the modal; renders a styled "Start a project" button.

- [ ] **Step 1: Implement `app/work/[slug]/page.tsx`** (server component):
  - `export async function generateStaticParams()` → `caseStudySlugs().map(slug => ({ slug }))`.
  - `export async function generateMetadata({ params })` → title `"<item.title> — Case study"`, description from `study.summary`, canonical + OG image (reuse the item image), `notFound`-safe (return minimal metadata if null).
  - Page: call `getCaseStudy(params.slug)`; if null, `notFound()`.
  - Minimal header: brand logo/name linking to `/`, and a "Back to work" link to `/#work` (do **not** render the scroll-spy `Navbar`).
  - Hero: category/tag eyebrow, `item.title`, `item.client`, `study.summary`; `StartProjectButton`; a "View code" `<a>` only if `item.repoUrl`.
  - Device-framed `item.src` screenshot (reuse the hero browser-frame style from `Hero.tsx`).
  - Sections: "The brief" (`study.brief`), "Approach" (`study.approach`), "What I built" (`study.built` as a checked list), "Tech" (`item.technologies` chips). No results block.
  - Bottom: reuse `<CTA />`, then `<Footer />`.
- [ ] **Step 2: Implement `StartProjectButton`** (client; `useContact().openContact`).
- [ ] **Step 3: Build** with env; **verify** `/work/gracegate-portfolio-cms` renders (screenshot, 0 console errors bar favicon), and `/work/does-not-exist` returns 404.
- [ ] **Step 4: Commit.**

---

### Task 3: Link Work cards to case studies + sitemap

**Files:**
- Modify: `components/Work.tsx`
- Modify: `app/sitemap.ts`

**Interfaces:**
- Consumes: `caseStudyIdSet`, `caseStudySlugs` (Task 1).

- [ ] **Step 1: In `Work.tsx`**, for a card whose `item.id` is in `caseStudyIdSet()`, add a "Case study →" link to `/work/<slug>` (same visual treatment as the existing "View code" link; resolve the slug from the item id).
- [ ] **Step 2: In `app/sitemap.ts`**, append a `/work/<slug>` entry for each `caseStudySlugs()` value.
- [ ] **Step 3: Build; verify** the three cards show a "Case study" link that routes correctly, and `/sitemap.xml` lists the three URLs.
- [ ] **Step 4: Commit.**
