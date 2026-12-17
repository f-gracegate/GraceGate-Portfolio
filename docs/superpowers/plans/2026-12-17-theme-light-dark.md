# Light & Dark Mode — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans
> to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax.

**Goal:** Add a first-class light theme alongside the existing dark one, with a
system-default + persistent navbar toggle and no flash on load, keeping dark
mode visually identical.

**Architecture:** Semantic CSS-variable color tokens surfaced to Tailwind v4
`@theme`; their base color flips per theme while opacity suffixes keep working.
Theme resolved by a CSS cascade (dark base → `prefers-color-scheme` → explicit
`data-theme`), set before paint by an inline script and flipped by a client
toggle.

**Tech Stack:** Next.js 16 App Router, Tailwind v4 (`@theme` in CSS), React 19,
lucide-react, TypeScript. No new dependencies.

**Spec:** docs/superpowers/specs/2026-12-17-theme-light-dark-design.md

## Global Constraints

- No layout/copy changes; colors and surfaces only.
- Dark theme must stay pixel-identical to today.
- No theming library; inline script + CSS variables only.
- Commit authorship: `GraceGate <f.gracegate@gmail.com>`, no AI attribution.
- Verify with `npx tsc --noEmit`, `npm run lint` (baseline 8 warnings / 0
  errors), `npm run build` (env vars per project README).

## Review Focus

- Flash on load with a stored theme → inline script must set `data-theme`
  before paint (Task 1).
- Unmigrated bare `white`/`ink` becomes invisible in the opposite theme (Task 3).
- Pale accent text (`brand-300/400`) unreadable on white → `text-accent` (Task 3).
- Solid white CTAs vanishing on light → invert to `bg-fg text-bg` (Task 3).
- Live OS theme change with no stored choice → toggle listens to `matchMedia`
  (Task 2); CSS cascade already covers rendering.

---

### Task 1: Token system, theme cascade, chrome, no-flash

**Files:**
- Modify: `app/globals.css`
- Modify: `app/layout.tsx`

- [ ] **Step 1:** In `app/globals.css` `@theme`, add semantic color tokens
  referencing variables: `--color-bg`, `--color-surface`, `--color-surface-2`,
  `--color-surface-3`, `--color-fg`, `--color-body`, `--color-contrast`,
  `--color-accent` (so `bg-bg`, `text-fg`, `border-contrast/[x]`, `text-accent`,
  etc. exist). Keep `--color-ink-*` and `--color-brand-*` as they are.
- [ ] **Step 2:** Define the variable values via the cascade from the spec:
  dark values on `:root`; light values under
  `@media (prefers-color-scheme: light){ :root:not([data-theme="dark"]) }`,
  `:root[data-theme="light"]`; dark values under `:root[data-theme="dark"]`.
  Each block sets `color-scheme` (`dark`/`light`). Values exactly as the spec's
  token table.
- [ ] **Step 3:** Replace the hardcoded `html{color-scheme:dark}` and
  `body{background-color;color}` with variable-driven (`background: var(--color-bg)`,
  `color: var(--color-body)`); migrate `.glass`, `.grid-bg`, `.noise`,
  scrollbar, `::selection`, `.legal-prose` hardcoded white/`#fff`/`ink` to
  `--color-contrast` / `--color-fg` / surface tokens with the same opacities.
- [ ] **Step 4:** In `app/layout.tsx` add a synchronous inline `<script>` in
  `<head>` (not a module): read `localStorage.theme`; if `"light"`/`"dark"`, set
  `document.documentElement.dataset.theme`. Wrap in try/catch. Keep it tiny.
- [ ] **Step 5:** `npx tsc --noEmit` and `npm run build`. Expected: pass.
- [ ] **Step 6:** Serve; confirm default (no stored theme) still renders the
  current dark look, and emulating `prefers-color-scheme: light` shows light
  page bg/text (components not yet migrated — only chrome changes so far).
- [ ] **Step 7:** Commit.

### Task 2: ThemeToggle component + navbar

**Files:**
- Create: `components/ThemeToggle.tsx`
- Modify: `components/Navbar.tsx`

**Interfaces:**
- Produces: `export default function ThemeToggle(): JSX.Element` — a client
  component; no props.

- [ ] **Step 1:** Create `components/ThemeToggle.tsx` (`'use client'`). On mount,
  compute effective theme: `localStorage.theme` if set, else
  `matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'`; store
  in state for the icon. Render a `<button>` with lucide `Sun`/`Moon`,
  `aria-label` "Switch to light theme"/"Switch to dark theme", `aria-pressed`.
- [ ] **Step 2:** On click: compute next theme, set
  `document.documentElement.dataset.theme = next`, `localStorage.theme = next`
  (try/catch), update state. Add a `matchMedia` `change` listener that updates
  the icon only while no explicit choice is stored; clean up on unmount. Guard
  all `window`/`localStorage` access for SSR.
- [ ] **Step 3:** Mount `<ThemeToggle/>` in `components/Navbar.tsx` — in the
  desktop action area and in the mobile menu — without disturbing existing
  layout/order.
- [ ] **Step 4:** `npx tsc --noEmit`, `npm run build`. Expected: pass.
- [ ] **Step 5:** Serve; click the toggle → `data-theme` flips, page recolors
  (chrome + any migrated parts), choice persists across reload (no flash).
- [ ] **Step 6:** Commit.

### Task 3: Component color-token migration

**Files:**
- Modify: `components/**/*.tsx`, `app/**/*.tsx` (excluding already-done files)

- [ ] **Step 1:** Identify explicit-dark chrome to leave on `ink-*` (dark
  browser-frame mockups): `components/Hero.tsx`, `app/work/[slug]/page.tsx`,
  `components/showcase/*`. Note each frame wrapper so migration skips it.
- [ ] **Step 2:** Apply the mechanical mapping from the spec across the files,
  working in small groups and checking each: `bg-ink-950→bg-bg`,
  `bg-ink-900→bg-surface`, `bg-ink-800→bg-surface-2`, `bg-ink-700→bg-surface-3`,
  `text-white→text-fg`, `text-white/<x>→text-fg/<x>`,
  `border-white/<x>→border-contrast/<x>`, `bg-white/<x>→bg-contrast/<x>`,
  `from/via/to-white→…-fg`.
- [ ] **Step 3:** Judgment cases: solid white CTAs `bg-white text-ink-950` →
  `bg-fg text-bg`; accent **text/icon** `text-brand-300/400/500` → `text-accent`
  (leave decorative `brand-*` in gradients/glows/borders); keep flagged dark
  mockup chrome on `ink-*`.
- [ ] **Step 4:** Grep to confirm no stray `text-white`, `bg-ink-`,
  `border-white/`, `bg-white/` remain except intentional dark-chrome; `tsc` +
  `build`. Expected: pass, lint at baseline.
- [ ] **Step 5:** Commit.

### Task 4: Light-mode decorative tuning + full verification

**Files:**
- Modify: `app/globals.css`, glow/background sections in `components/Hero.tsx`,
  `components/CTA.tsx`, and any section with radial/aurora backdrops.

- [ ] **Step 1:** Scope the neon glow/aurora/radial backgrounds and heavy black
  shadows with the theme cascade (or theme-aware variables) so light mode gets
  lower-opacity, soft-tint values instead of a wash; verify `.text-gradient`
  start (`from-fg`) reads on light.
- [ ] **Step 2:** Serve and screenshot **both themes** (toggle + emulated
  `prefers-color-scheme`): homepage sections, a case-study page, privacy/terms.
  Check for invisible text, readable accents, sensible glows, and that dark is
  unchanged.
- [ ] **Step 3:** Load with a stored `light` choice and confirm **no flash**.
- [ ] **Step 4:** `npx tsc --noEmit`, `npm run lint`, `npm run build`. Expected:
  all pass, lint at baseline.
- [ ] **Step 5:** Commit.
