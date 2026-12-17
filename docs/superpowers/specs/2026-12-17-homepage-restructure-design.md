# Homepage restructure — design

**Date:** 2026-12-17
**Status:** proposed (awaiting approval)

## Intent / why
Reposition the GraceGate homepage to win **serious business clients paying GH₵5k+**
for websites and e-commerce. Today the site *tells* a lot before it *shows*:
the Work gallery sits ~7–8th of ~14 sections, and the hero leads with a
self-promotional flyer rather than real client work. The redesign makes the
first screen prove quality and leads with proof, with a premium "founder-led
studio" feel. Keep ~70% of the current visual identity (purple/dark brand,
typography).

## Goals
- A serious business client sees real, high-quality work within the first
  screen or two.
- Fewer, tighter sections (~14 → ~9); less redundancy.
- Scope-based pricing and transparent value (already shipped) stay prominent.
- Premium, credible, founder-led positioning.

## Non-goals (this project)
- Case-study pages and service landing pages (next project).
- Custom domain / email, testimonials collection flow (later).
- Replacing the brand/visual identity — this is a restructure, not a reskin.
- Changing pricing numbers (done separately).

## Anti-goals
- A hero that looks like an advertisement.
- Inventing testimonials, clients, or metrics.

## Approaches considered
- **A — reorder + trim only:** lead with proof via ordering, consolidate
  sections, keep the current hero flyer. Lowest risk, smaller win.
- **B — reorder + trim + hero proof (chosen):** A, plus the hero leads with
  real work instead of the promo flyer. Biggest win for the chosen audience;
  trade-off is it changes the current hero.
- **C — B + dedicated proof pages now:** biggest scope; case studies belong in
  their own next project, so not folded in here.

Chosen: **B**, with case studies as the following project.

## Target structure (~9 sections)
1. **Hero** — keep the headline ("Design it. Build it. Animate it. Secure
   it.") and a client-focused subline; CTAs ("Start a project", "See my
   work"); a compact trust strip (CEH · KNUST · Accra/remote). The promo
   flyer is replaced by a **work showcase** of real builds (e.g. the
   e-commerce store, a dashboard, a site on a device frame).
2. **Featured work** — the Work gallery, moved up to #2, leading with proof.
3. **Services** — consolidated (Capabilities merged in): what clients can buy.
4. **About (Francis)** — compact bio with the fact cards merged in; credibility.
5. **Pricing** — the scope-based pricing + e-commerce tiers (already shipped).
6. **Process** — how working together goes (Why-choose highlights merged in).
7. **Testimonials** — only when real ones exist (kept authentic).
8. **CTA** — strong closing conversion block.
9. **Footer.**

Deep credentials (full certification list, detailed experience timeline) move
into About or a compact strip, rather than a large standalone block ahead of
the proof. The `DeckShowcase` (a 300vh scroll-stage of work) is either
repurposed as the hero's showcase or trimmed/removed, since the real Work
gallery now leads — this also shortens the very long page.

## Constraints
- Content is DB-backed (Supabase) + static fallback; moves must keep both in
  step and must not leave the live site in a broken/empty state between deploys.
- Keep accessibility (focus, reduced-motion) and the perf posture already in place.
- All commits authored by the site owner only; no invented content.

## How it ships (safe increments, each its own verified PR)
1. **Reorder + consolidate** sections (page.tsx + merges). Structural win,
   lowest risk, keeps the current hero.
2. **Hero proof** — replace the flyer with a work showcase. **Mocked for
   approval first** (it's the sensitive, subjective part), then built.
3. **Trim/retire `DeckShowcase`** and tidy credentials placement.

## Left to the builder
- Exact copy tweaks for the hero subline and section intros (kept factual).
- Which specific projects feature in the hero showcase and their framing.
- Whether `DeckShowcase` is repurposed vs removed (decide during increment 3,
  informed by the new hero).
