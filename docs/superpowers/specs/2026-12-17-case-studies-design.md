# Case studies — design

**Date:** 2026-12-17
**Status:** approved (approach confirmed with owner)

## Intent / why
Give serious business clients deeper proof than a lightbox image: dedicated,
indexable pages that tell the story of a build — the brief, the approach, what
was built, and the tech — so a visitor weighing a GH₵5k+ project can see how
GraceGate works and what it delivers. Also adds indexable `/work/<slug>` routes
(the single-page site currently has only `/`), which helps SEO.

## Goals
- 2–3 dedicated case-study pages for the strongest builds.
- Each reads as a real story drawn **only from existing, true information**.
- Linked from the matching "Selected work" cards; included in the sitemap.
- Consistent with the current brand, motion, accessibility and perf posture.

## Non-goals / anti-goals
- **No invented results, metrics, clients, or testimonials.** Where no real
  outcome exists, the page simply omits a "results" block — it does not fabricate one.
- Not a CMS/admin editor for case studies (content is static in code for now;
  can be moved to the DB later).
- Not a redesign of the Work gallery or lightbox.

## Chosen projects
Picked by me (owner delegated), for spread + rich, caveat-free descriptions:
1. **GraceGate Portfolio & CMS** (`w2`) — full-stack design/build/security flagship.
2. **PRAM Store online shop** (`w4`) — international e-commerce.
3. **Kele Bites operations dashboard** (`w7`) — business operations software.

## Content approach
Draft honest case studies from each project's existing one-paragraph
`description` and `technologies`, restructured into sections — adding no facts
the description doesn't already state. Each page:
- **Hero:** project name, client, category/tag, one-line summary; "View code"
  link only if a `repoUrl` exists; "Start a project" CTA.
- **The brief:** the goal/problem, phrased from the description.
- **Approach:** how it was tackled, from the description.
- **What I built:** key features as a list, from the description.
- **Tech:** the `technologies` tags.
- **Visual:** the project's screenshot (device-framed), reusing the existing image.
- **Results:** omitted unless a real outcome is on record (none at present).
- **Back to all work** + bottom CTA.

## Approaches considered
- **A — dedicated `/work/<slug>` pages (chosen):** new dynamic route rendering a
  case-study template from a static `CASE_STUDIES` map keyed to portfolio ids;
  matching Work cards link through; slugs added to the sitemap. Indexable, best
  for SEO and depth.
- **B — expand the existing lightbox** with more copy: cheaper, but not
  indexable (no SEO win) and cramped for a real narrative. Rejected.
- **C — one combined "case studies" section on the homepage:** adds length to an
  already-long page and isn't per-project indexable. Rejected.

## Constraints
- Content static in `lib/data.ts` (`CASE_STUDIES`), reusing `PORTFOLIO_ITEMS`
  for image/title/client/tech; no DB/schema change this project.
- Commits authored by the owner only; no Claude attribution.
- No unit-test harness: verify with `tsc`, `npm run lint`, production build, and
  browser screenshots + console-error checks.
- `/work/<slug>` must `notFound()` for unknown slugs; pages statically generated
  (`generateStaticParams`) and included in `app/sitemap.ts`.

## Left to the builder
- Exact section copy (kept strictly to what each description states).
- Page layout/spacing within the brand system; device-frame treatment for the shot.
- Slug strings for the three projects.
