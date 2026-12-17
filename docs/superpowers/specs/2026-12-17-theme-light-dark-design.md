# Light & Dark Mode — Design

**Status:** proposed
**Date:** 2026-12-17

## Intent & why

The site is currently dark-only by design. Add a first-class **light theme**
alongside the existing dark one, so visitors get a daytime-friendly, more
accessible look and the site respects each person's system preference, with a
manual override they can set and that is remembered.

The signature GraceGate look (deep near-black, neon-purple accents, soft
glows) must still read as *the same brand* in light mode — a deliberate light
palette, not a plain inversion.

## Goals

- A complete light theme covering every page and component.
- Default to the visitor's OS `prefers-color-scheme`; a navbar toggle overrides
  and persists the choice (localStorage).
- No flash of the wrong theme on first paint.
- Dark theme stays visually identical to today.
- Accessible contrast in both themes (body text ≥ 4.5:1, large text ≥ 3:1).

## Non-goals

- No layout, copy, or component-structure changes — colors/surfaces only.
- No new brand hue; purple stays the accent in both themes.
- No per-component bespoke light designs beyond the shared palette + the small
  set of hand-tuned decorative areas listed below.
- No theming library (e.g. next-themes); a tiny inline script + CSS variables
  is enough and avoids a dependency.

## Approaches considered

1. **Redefine the existing raw tokens per theme** (keep `text-white`,
   `bg-ink-900`, `border-white/[x]` as-is, swap their values). Rejected: the
   dark design leans on *white-at-low-opacity* for borders/fills, which is
   invisible on a light background, and Tailwind's `white` is a fixed literal.
   You cannot make these patterns work by only swapping values.
2. **Semantic color tokens that flip base color while keeping opacity**
   (chosen). Introduce a small set of semantic tokens whose *base* color
   inverts between themes; existing opacity suffixes (`/70`, `/[0.07]`) keep
   working because opacity is theme-independent. This preserves the whole
   existing styling vocabulary with a mechanical migration.
3. **Per-component bespoke light styling.** Rejected: ~50 files, far more work
   and inconsistency risk than a token system, for no benefit.

## Token system

Defined as CSS variables, surfaced to Tailwind v4 via `@theme` so classes like
`bg-bg`, `text-fg`, `text-fg/70`, `border-contrast/[0.08]`, `bg-surface`,
`text-accent` exist. Opacity suffixes keep working because each token is a
solid color.

| Semantic token    | Role                                   | Dark value        | Light value        |
|-------------------|----------------------------------------|-------------------|--------------------|
| `--color-bg`      | page background                        | `#05030a`         | `#f6f4fb`          |
| `--color-surface` | cards / raised panels                  | `#0a0714`         | `#ffffff`          |
| `--color-surface-2`| nested surfaces                       | `#110c1f`         | `#f0ebf9`          |
| `--color-surface-3`| deepest nested                        | `#1a1330`         | `#e6ddf4`          |
| `--color-fg`      | primary text / "white" base           | `#ffffff`         | `#140d24`          |
| `--color-body`    | default body text                      | `#d9d3e8`         | `#2e2740`          |
| `--color-contrast`| base for hairline borders & faint fills (replaces bare `white/x`) | `#ffffff` | `#140d24` |
| `--color-accent`  | accent text/icons (replaces accent uses of `brand-300/400/500`) | `#a970ff` | `#7414e0` |

Unchanged: `--color-brand-300…800` keep their current values and stay in use
for **decorative** gradients, glows, borders and fills (not accent *text*).
`--color-ink-*` remain defined for any explicit dark-chrome that must stay dark
in both themes (e.g. dark device-frame mockups), but general `bg-ink-*` usage
migrates to the surface tokens.

### Theme resolution (cascade)

```
:root { /* dark values — the default base */ }
@media (prefers-color-scheme: light) {
  :root:not([data-theme="dark"]) { /* light values */ }
}
:root[data-theme="light"] { /* light values */ }
:root[data-theme="dark"]  { /* dark values */ }
```

So: no stored choice → follows the OS; an explicit `data-theme` wins. Each
block also sets `color-scheme` (`dark`/`light`) so native form controls,
scrollbars and the UA match. The hardcoded `color-scheme: dark` on `html` and
the fixed `background-color`/`color` on `body` move to these variable-driven
blocks.

### No-flash script

A tiny synchronous inline script in `<head>` (before first paint), added in
`app/layout.tsx`, reads `localStorage.theme`; if it is `"light"` or `"dark"`
it sets `document.documentElement.dataset.theme` accordingly. If absent, it
does nothing and the CSS `prefers-color-scheme` block handles it. The script is
inlined (not a module) so it runs before the body renders — no flash.

## Toggle UI

A new `ThemeToggle` client component in the navbar (desktop bar + mobile menu):

- Shows a sun/moon icon (lucide `Sun` / `Moon`) reflecting the **current
  effective** theme.
- On click: flips to the opposite theme, sets `document.documentElement
  .dataset.theme`, writes `localStorage.theme`, and updates its icon.
- On mount it reads the effective theme (stored value, else
  `matchMedia('(prefers-color-scheme: dark)')`) to render the right icon, and
  listens for OS changes while no explicit choice is stored.
- Accessible: real `<button>`, `aria-label` ("Switch to light/dark theme"),
  `aria-pressed` reflects state; keyboard-focusable (inherits global
  focus-visible ring).

## Component migration (mechanical rules)

Applied across `components/**` and `app/**`, verified per file:

| From                         | To                        |
|------------------------------|---------------------------|
| `bg-ink-950`                 | `bg-bg`                   |
| `bg-ink-900`                 | `bg-surface`              |
| `bg-ink-800`                 | `bg-surface-2`            |
| `bg-ink-700`                 | `bg-surface-3`            |
| `text-white` (exact)         | `text-fg`                 |
| `text-white/<x>`             | `text-fg/<x>`             |
| `border-white/<x>`           | `border-contrast/<x>`     |
| `bg-white/<x>`               | `bg-contrast/<x>`         |
| `from/via/to-white`          | `from/via/to-fg`          |
| accent **text/icon** `text-brand-300/400/500` | `text-accent` |

**Judgment cases (not blind replace):**

- `bg-white text-ink-950` buttons (solid white CTA): → `bg-fg text-bg`. In dark
  this is unchanged (white button, dark label); in light it becomes a dark
  button with light label — a deliberate high-contrast primary. Confirm each.
- Decorative `brand-*` in gradients/glows/borders **stays** `brand-*`.
- Explicit-dark chrome that should stay dark in both themes (dark browser-frame
  mockups around screenshots) keeps `ink-*` / `bg-ink-900`. Identify these
  before migrating (`components/Hero.tsx`, `app/work/[slug]/page.tsx`,
  `components/showcase/*`).
- `text-brand-300` used purely as decoration (on a dark panel that stays dark)
  keeps `brand-300`.

## Hand-tuned decorative areas (per-theme)

These use raw colors/opacity tuned for a dark canvas and need light-mode
values (usually lower opacity, or an accent tint instead of white):

- `.grid-bg`, `.noise`, custom scrollbar, `.glass` in `globals.css` → use
  `--color-contrast` with opacity so they flip.
- Radial/aurora glow backgrounds (Hero, CTA, section backdrops) using
  `rgba(116,20,224,…)` / white glows → reduce opacity in light so they read as
  a soft tint, not a wash. Scope them with the theme cascade.
- `.text-gradient` (`from-white via-brand-300 to-brand-500`) → `from-fg` so the
  start is readable on light; verify the purple stops have contrast.
- `::selection`, `.legal-prose` hardcoded `#fff` → `var(--color-fg)`.
- Heavy black drop shadows (`rgba(0,0,0,0.9)`) → softer in light.

## Review focus (likely-to-bite cases)

- **Flash on load** when an explicit theme is stored — the inline script must
  run before paint and set `data-theme` before CSS applies.
- **Invisible elements**: any bare `white`/`ink` left unmigrated becomes
  invisible in the opposite theme (white text on white, dark border on dark).
- **Accent text contrast** on light (`brand-300/400` is too pale on white) —
  must resolve to `--color-accent` (brand-600).
- **Solid white CTAs** disappearing on a light page if not inverted.
- **System-preference change** while the site is open and no explicit choice is
  stored — should follow the OS live.

## Verification

- `tsc --noEmit`, `npm run lint` (baseline 8 warnings / 0 errors), `npm run
  build`.
- Serve and screenshot **both themes** (toggle + `prefers-color-scheme`
  emulation) across the homepage sections, a case-study page, and privacy/terms
  — checking no invisible text, readable accents, and sensible glows.
- Confirm no-flash by loading with a stored `light` choice.

## Files touched (overview)

- `app/globals.css` — token definitions, theme cascade, migrate hardcoded
  chrome.
- `app/layout.tsx` — inline no-flash script; drop fixed `themeColor` to a
  theme-aware pair if practical.
- `components/ThemeToggle.tsx` — new.
- `components/Navbar.tsx` — mount the toggle (desktop + mobile).
- `components/**`, `app/**` — mechanical color-token migration + judgment cases.
