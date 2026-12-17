# Homepage Restructure Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans or superpowers:subagent-driven-development to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restructure the homepage to lead with proof for serious business clients, shipped as small verified increments.

**Architecture:** The homepage is a single server component (`app/page.tsx`) composing section components. Increment 1 is a pure reorder of that composition — no component internals change. Later increments consolidate sections, add hero proof, and trim the deck.

**Tech Stack:** Next.js 16 (App Router), React 19, Tailwind v4, motion/react, Supabase (content), Vercel.

**Spec:** `docs/superpowers/specs/2026-12-17-homepage-restructure-design.md`

## Global Constraints
- Commits authored by the owner only: `git -c user.name=GraceGate -c user.email=f.gracegate@gmail.com`, no Claude attribution.
- No invented content (testimonials, clients, metrics). Keep brand identity, accessibility, and perf posture.
- No broken/empty live state between deploys.
- No unit-test harness exists; verification per task = `tsc` clean, `npm run lint` 0 errors, production build succeeds, and a browser screenshot + console-error check.
- Build env: export `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SITE_URL`.

## Review Focus
- **Section order on first load** — a visitor should reach real work within the first ~2 sections; verify by screenshot after reorder.
- **No duplicate `id=` or broken anchors** — the Navbar scroll-spy and `#work`/`#pricing` deep links must still resolve after reordering (ids live on the sections, so order change is safe, but confirm the nav still highlights correctly).
- **No hydration/console errors** after the reorder.
- **Mobile order** matches desktop (single column) — check at 390px.
- **`scroll-mt`/anchor offsets** still land sections below the fixed navbar.

---

### Task 1: Reorder homepage sections to lead with work

**Files:**
- Modify: `app/page.tsx`

**Interfaces:**
- Consumes: existing section components and their props (unchanged).
- Produces: new visual/section order (no API change).

New order (all sections kept this increment):
Hero → DeckShowcase → Work → ToolMarquee → Services → Capabilities → About → FactCards → Pricing → Process → WhyChoose → Experience → Testimonials(cond) → CTA → Footer.
(Key move: `Work` from ~8th up to 3rd, right after the deck showcase; deep `Experience` moves below the supporting sections.)

- [ ] **Step 1: Edit `app/page.tsx`** to the order above, keeping every component's props exactly as they are (`Work allItems={items}`, `About about=... portfolioCount=...`, the Testimonials conditional, etc.).
- [ ] **Step 2: Typecheck + lint** — `npx tsc --noEmit` (expect exit 0) and `npm run lint` (expect 0 errors).
- [ ] **Step 3: Build** — `npm run build` with env exported (expect success).
- [ ] **Step 4: Visual + behavior verify** — serve on 3456; screenshot desktop (1280) and mobile (390); confirm Work appears near the top, no layout breakage, and 0 console errors (ignoring the known `/favicon.ico` 404); confirm the Navbar still highlights sections and `/#work` still resolves.
- [ ] **Step 5: Commit** (GraceGate author) and open a PR titled around "Lead the homepage with work (reorder)".

---

## Later tasks (planned when we reach them; not this PR)
- **Task 2 — Consolidate sections:** merge Capabilities → Services, FactCards → About, Why-choose highlights → Process; move deep credentials into About. Reduces ~14 → ~9.
- **Task 3 — Hero proof:** replace the promo flyer with a real-work showcase. Mock for approval first, then build.
- **Task 4 — Trim/retire DeckShowcase + tidy credentials placement.**
