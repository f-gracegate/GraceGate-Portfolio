'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import { ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight, Code, Maximize2, Play, X } from 'lucide-react';
import Link from 'next/link';
import { CASE_STUDIES, CATEGORY_SERVICE, PORTFOLIO_GALLERIES, PORTFOLIO_GALLERY_CAPTIONS } from '@/lib/data';
import { PORTFOLIO_CATEGORIES, type PortfolioItem } from '@/lib/types';
import { useContact } from './Providers';
import { EASE, SectionHeading } from './ui/motion';
import { useFocusTrap } from './ui/useFocusTrap';

// Which portfolio items have a full case-study page.
const CASE_STUDY_SLUG = new Map(CASE_STUDIES.map((c) => [c.id, c.slug]));

type Filter = 'All' | (typeof PORTFOLIO_CATEGORIES)[number];
const FILTERS: Filter[] = ['All', ...PORTFOLIO_CATEGORIES];

// Category order for the "All" view only (the filter tabs keep their own order).
// Leads with the strongest, most visual work; items within each category keep
// their curated order (sort_order), so each category's best piece comes first.
const ALL_VIEW_ORDER: (typeof PORTFOLIO_CATEGORIES)[number][] = [
  'Websites & Apps',
  'UI/UX Design',
  '3D & Visualization',
  'Motion Graphics',
  'Logos & Branding',
  'Flyers',
  'Cybersecurity',
];

// Interleave the categories one at a time ("round-robin") so the All view opens
// with the best piece from each category in turn, instead of a solid block of
// one category, and keeps cycling until every piece is placed.
function interleaveByCategory(all: PortfolioItem[]): PortfolioItem[] {
  const buckets = new Map<string, PortfolioItem[]>();
  for (const item of all) {
    const list = buckets.get(item.category);
    if (list) list.push(item);
    else buckets.set(item.category, [item]);
  }
  // Order the buckets: known categories by ALL_VIEW_ORDER, any others after.
  const rank = new Map(ALL_VIEW_ORDER.map((c, i) => [c, i]));
  const ordered = [...buckets.entries()].sort(
    (a, b) => (rank.get(a[0] as (typeof PORTFOLIO_CATEGORIES)[number]) ?? 99) - (rank.get(b[0] as (typeof PORTFOLIO_CATEGORIES)[number]) ?? 99),
  );
  const result: PortfolioItem[] = [];
  const max = Math.max(0, ...ordered.map(([, list]) => list.length));
  for (let round = 0; round < max; round++) {
    for (const [, list] of ordered) {
      if (round < list.length) result.push(list[round]);
    }
  }
  return result;
}

const DESIGN_CATEGORIES = new Set(['Flyers', 'Logos & Branding', 'Motion Graphics']);

/**
 * Muted, looping preview that plays only while it is on screen. To avoid
 * unnecessary downloads, nothing about the video is fetched up front: the
 * poster is an optimized, lazy-loaded image, the <video> uses `preload="none"`,
 * and its source is attached only when the card nears the viewport. Playback
 * starts on intersection and pauses when it leaves. The video fades in over the
 * thumbnail once it begins playing.
 */
function PreviewVideo({ item, className }: { item: PortfolioItem; className: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video || !item.video) return;
    video.muted = true; // React doesn't set `muted` server-side; autoplay needs it.
    let attached = false;
    let cancelled = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!attached) {
            video.src = item.video as string; // attach the source only when needed
            attached = true;
          }
          video.play().then(() => { if (!cancelled) setPlaying(true); }).catch(() => {});
        } else {
          video.pause();
          setPlaying(false); // fall back to the poster instead of freezing a frame
        }
      },
      // Attach/play a little before the card is fully visible for smooth playback,
      // while still skipping videos the visitor never scrolls near.
      { threshold: 0.4, rootMargin: '150px 0px' },
    );
    io.observe(video);
    return () => {
      cancelled = true;
      io.disconnect();
    };
  }, [item.video]);

  return (
    <div className={`relative ${className}`}>
      <Image
        src={item.src}
        alt={`${item.title} for ${item.client}`}
        fill
        sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
        className="object-contain"
      />
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        aria-label={`${item.title} for ${item.client}`}
        onError={() => setPlaying(false)}
        className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-500 ${playing ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  );
}

function Card({ item, index, onOpen }: { item: PortfolioItem; index: number; onOpen: () => void }) {
  const contain = item.fit === 'contain';
  const portrait = item.height > item.width;
  const caseSlug = CASE_STUDY_SLUG.get(item.id);
  const hasFooterLink = Boolean(item.repoUrl || caseSlug);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
      transition={{ duration: 0.55, delay: Math.min(index, 8) * 0.04, ease: EASE }}
      className="relative h-full"
    >
      <button
        type="button"
        onClick={onOpen}
        aria-label={`View ${item.title}`}
        className="group flex h-full w-full flex-col overflow-hidden rounded-3xl border border-contrast/[0.07] bg-surface/70 text-left transition-colors hover:border-brand-500/40"
      >
        <motion.div
          layoutId={`portfolio-${item.id}`}
          className={`relative aspect-[4/3] overflow-hidden ${contain || (item.video && !portrait) ? 'bg-white' : portrait ? (item.video ? 'bg-bg' : 'bg-[#eef0ec]') : 'bg-surface-2'}`}
        >
          {item.video ? (
            <PreviewVideo
              item={item}
              className="h-full w-full transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
            />
          ) : (
            <Image
              src={item.src}
              alt={`${item.title} for ${item.client}`}
              fill
              sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
              className={`transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] ${
                contain ? 'object-contain p-8' : 'object-cover object-top'
              }`}
            />
          )}
          <div className="absolute inset-0 bg-bg/0 transition-colors duration-500 group-hover:bg-bg/25" />
          <span className="absolute right-4 top-4 grid h-10 w-10 scale-75 place-items-center rounded-full bg-fg text-bg opacity-0 shadow-lg transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
            <Maximize2 size={16} />
          </span>
          {item.video && (
            <span className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-bg/80 px-3 py-1.5 text-[11px] font-medium text-fg backdrop-blur-md">
              <Play size={11} className="fill-white" /> {item.hasAudio ? 'Play with sound' : 'Motion'}
            </span>
          )}
        </motion.div>

        <div className={`flex flex-1 flex-col p-5 sm:p-6 ${hasFooterLink ? 'pb-16 sm:pb-[4.25rem]' : ''}`}>
          <div className="flex min-w-0 flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
            <span className="min-w-0 break-words text-xs font-medium text-accent-weak">{item.tag}</span>
            <span className="min-w-0 truncate text-[11px] text-fg/65">{item.client}</span>
          </div>
          <h3 className="mt-2 break-words font-display text-lg font-semibold leading-snug text-fg">{item.title}</h3>
          {item.technologies && (
            <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
              {item.technologies.map((t) => (
                <span key={t} className="rounded-md border border-contrast/[0.07] bg-contrast/[0.03] px-2 py-1 text-[11px] text-fg/70">
                  {t}
                </span>
              ))}
            </div>
          )}
        </div>
      </button>
      {item.repoUrl && (
        <a
          href={item.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View code for ${item.title} on GitHub`}
          className="absolute bottom-5 left-5 inline-flex items-center gap-1.5 rounded-full border border-contrast/15 px-3.5 py-1.5 text-xs font-medium text-fg/80 transition-colors hover:border-brand-400/60 hover:bg-brand-600/20 hover:text-fg sm:bottom-6 sm:left-6"
        >
          <Code size={13} /> View code
        </a>
      )}
      {caseSlug && (
        <Link
          href={`/work/${caseSlug}`}
          aria-label={`Read the case study for ${item.title}`}
          className="absolute bottom-5 right-5 inline-flex items-center gap-1.5 rounded-full border border-contrast/15 px-3.5 py-1.5 text-xs font-medium text-fg/80 transition-colors hover:border-brand-400/60 hover:bg-brand-600/20 hover:text-fg sm:bottom-6 sm:right-6"
        >
          Case study <ArrowUpRight size={13} />
        </Link>
      )}
    </motion.article>
  );
}

function Lightbox({
  items,
  index,
  onClose,
  onStep,
}: {
  items: PortfolioItem[];
  index: number;
  onClose: () => void;
  onStep: (d: number) => void;
}) {
  const item = items[index];
  const { openContact } = useContact();
  const dialogRef = useFocusTrap<HTMLDivElement>(true);
  // Close on a genuine tap of the backdrop, but not when a swipe (to navigate)
  // happens to start over it — otherwise swiping near the image dismisses it.
  const backdropDown = useRef<{ x: number; y: number } | null>(null);
  const contain = item.fit === 'contain';
  const isDesign = DESIGN_CATEGORIES.has(item.category);
  const ratio = item.width > 0 && item.height > 0 ? item.width / item.height : 1;
  const width = `min(88vw, calc((100svh - ${contain ? 340 : 290}px) * ${ratio}))`;

  // Items with a gallery show multiple swipeable screens inside the lightbox.
  const gallery = PORTFOLIO_GALLERIES[item.id] ?? null;
  const inGallery = !!gallery && gallery.length > 0;
  const captions = PORTFOLIO_GALLERY_CAPTIONS[item.id] ?? null;
  const [g, setG] = useState(0);
  const caption = captions && captions[g] ? captions[g] : null;
  // Reset the gallery index when the open item changes (adjust-state-in-render).
  const [galleryItemId, setGalleryItemId] = useState(item.id);
  if (galleryItemId !== item.id) {
    setGalleryItemId(item.id);
    setG(0);
  }
  const nav = (d: number) => {
    if (inGallery && gallery) setG((v) => Math.min(Math.max(v + d, 0), gallery.length - 1));
    else onStep(d);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') nav(1);
      if (e.key === 'ArrowLeft') nav(-1);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    // Arm content protection's focus/blur veil only while a full-size preview is
    // open, so normal browsing stays uninterrupted (no-op if protection is off).
    document.documentElement.setAttribute('data-cp-armed', '');
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      document.documentElement.removeAttribute('data-cp-armed');
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onClose, onStep, inGallery, gallery]);

  return (
    <motion.div
      ref={dialogRef}
      tabIndex={-1}
      className="fixed inset-0 z-[80] flex flex-col bg-bg/90 backdrop-blur-xl focus:outline-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
    >
      <div
        className="absolute inset-0"
        aria-hidden
        onPointerDown={(e) => {
          backdropDown.current = { x: e.clientX, y: e.clientY };
        }}
        onPointerUp={(e) => {
          const d = backdropDown.current;
          backdropDown.current = null;
          if (d && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 10) onClose();
        }}
      />

      <div className="relative z-20 flex items-center justify-between px-5 py-4 sm:px-8">
        <span className="font-mono text-xs text-fg/65">
          {inGallery && gallery
            ? `${item.title}${caption ? ` · ${caption}` : ''} · ${String(g + 1).padStart(2, '0')} / ${String(gallery.length).padStart(2, '0')}`
            : `${item.category} · ${String(index + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`}
        </span>
        <button
          onClick={onClose}
          aria-label="Close"
          className="grid h-10 w-10 place-items-center rounded-full border border-contrast/15 text-fg/80 transition-all hover:rotate-90 hover:text-fg"
        >
          <X size={18} />
        </button>
      </div>

      <div className="pointer-events-none relative z-10 flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
        {inGallery && gallery ? (
          <motion.div
            key={`gallery-${item.id}`}
            className="pointer-events-auto relative h-[60svh] w-[88vw] max-w-5xl overflow-hidden rounded-2xl"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.25}
            onDragEnd={(_, info) => {
              if (info.offset.x < -80) nav(1);
              else if (info.offset.x > 80) nav(-1);
            }}
          >
            <Image
              key={g}
              src={gallery[g]}
              alt={caption ? `${item.title} — ${caption}` : `${item.title} — screen ${g + 1}`}
              fill
              sizes="90vw"
              loading="eager"
              draggable={false}
              className="select-none object-contain"
            />
            {caption && (
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-4 pb-4 pt-10 text-center">
                <span className="text-sm font-medium text-white sm:text-base">{caption}</span>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key={item.id}
            layoutId={`portfolio-${item.id}`}
            className={`pointer-events-auto relative max-w-full overflow-hidden rounded-2xl shadow-2xl shadow-black/60 ${contain ? 'bg-white p-4 sm:p-8' : ''}`}
            transition={{ type: 'spring', stiffness: 220, damping: 30 }}
            drag={item.video ? false : 'x'}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.25}
            onDragEnd={(_, info) => {
              if (info.offset.x < -80) onStep(1);
              else if (info.offset.x > 80) onStep(-1);
            }}
          >
            {item.video ? (
              <video
                key={item.video}
                src={item.video}
                poster={item.src}
                autoPlay
                controls
                playsInline
                loop
                aria-label={`${item.title} for ${item.client}`}
                className="block h-auto max-w-full bg-white"
                style={{ width }}
              />
            ) : (
              <Image
                src={item.src}
                alt={`${item.title} for ${item.client}`}
                width={item.width}
                height={item.height}
                sizes="90vw"
                loading="eager"
                draggable={false}
                className="block h-auto max-w-full select-none"
                style={{ width }}
              />
            )}
          </motion.div>
        )}

        <button
          onClick={() => nav(-1)}
          disabled={inGallery && g === 0}
          aria-label={inGallery ? 'Previous screen' : 'Previous item'}
          className="pointer-events-auto absolute left-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-contrast/15 bg-surface/70 text-fg/80 transition-colors hover:bg-brand-600 hover:text-white disabled:pointer-events-none disabled:opacity-30 sm:left-6 sm:grid"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          onClick={() => nav(1)}
          disabled={inGallery && !!gallery && g === gallery.length - 1}
          aria-label={inGallery ? 'Next screen' : 'Next item'}
          className="pointer-events-auto absolute right-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-contrast/15 bg-surface/70 text-fg/80 transition-colors hover:bg-brand-600 hover:text-white disabled:pointer-events-none disabled:opacity-30 sm:right-6 sm:grid"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {inGallery && gallery && (
        <div className="relative z-10 mx-auto flex max-w-full items-center gap-2 overflow-x-auto px-5 py-3 sm:px-8">
          {gallery.map((src, i) => (
            <button
              key={src}
              onClick={() => setG(i)}
              aria-label={`Screen ${i + 1}`}
              aria-current={i === g}
              className={`relative h-12 w-16 shrink-0 overflow-hidden rounded-lg border transition-all ${
                i === g ? 'border-brand-500 ring-1 ring-brand-500' : 'border-contrast/15 opacity-55 hover:opacity-100'
              }`}
            >
              <Image src={src} alt="" fill sizes="64px" className="object-cover" />
            </button>
          ))}
        </div>
      )}

      <AnimatePresence mode="wait">
        <motion.div
          key={item.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, delay: 0.1 }}
          className="relative z-10 mx-auto flex w-full max-w-4xl flex-col gap-4 px-5 py-5 sm:flex-row sm:items-end sm:justify-between sm:px-8 sm:py-7"
        >
          <div>
            <p className="text-sm font-medium text-accent-weak">
              {item.tag} · {item.client}
            </p>
            <h3 className="mt-1.5 font-display text-xl font-semibold text-fg sm:text-2xl">{item.title}</h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-fg/70">{item.description}</p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-2 self-start sm:self-auto">
            {item.repoUrl && (
              <a
                href={item.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-contrast/20 px-5 py-2.5 text-sm font-semibold text-fg transition-colors hover:bg-contrast/10"
              >
                <Code size={15} /> View code
              </a>
            )}
            <button
              onClick={() => {
                onClose();
                openContact(CATEGORY_SERVICE[item.category]);
              }}
              className="group inline-flex items-center gap-1.5 rounded-full bg-fg px-5 py-2.5 text-sm font-semibold text-bg"
            >
              {isDesign ? 'Order a design' : 'Start a similar project'}
              <ArrowUpRight size={15} className="transition-transform group-hover:rotate-45" />
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}

export default function Work({ allItems }: { allItems: PortfolioItem[] }) {
  const [filter, setFilter] = useState<Filter>('All');
  const [open, setOpen] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const INITIAL = 9;

  const filtered = useMemo(() => {
    if (filter !== 'All') return allItems.filter((p) => p.category === filter);
    // In the "All" view, interleave the categories round-robin so the grid opens
    // with the best piece from each category in turn (see interleaveByCategory).
    return interleaveByCategory(allItems);
  }, [filter, allItems]);
  const items = showAll || filtered.length <= INITIAL ? filtered : filtered.slice(0, INITIAL);
  const hidden = filtered.length - items.length;
  const counts = useMemo(() => {
    const c: Record<string, number> = { All: allItems.length };
    allItems.forEach((p) => (c[p.category] = (c[p.category] ?? 0) + 1));
    return c;
  }, [allItems]);

  // Let other sections (e.g. the Graphic Design service card) jump here and
  // pre-select a category.
  useEffect(() => {
    const onFilter = (e: Event) => {
      const cat = (e as CustomEvent).detail;
      if (typeof cat === 'string' && (cat === 'All' || (PORTFOLIO_CATEGORIES as readonly string[]).includes(cat))) {
        setFilter(cat as Filter);
        setShowAll(false);
      }
    };
    window.addEventListener('work:filter', onFilter);
    return () => window.removeEventListener('work:filter', onFilter);
  }, []);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)),
    [items.length],
  );

  // Keep the selected category centred in the scrollable tab row. We scroll
  // only the tab row itself (never the page) and skip the initial mount, so a
  // page refresh doesn't jump down to this section.
  const tablistRef = useRef<HTMLDivElement>(null);
  const didMountTabs = useRef(false);
  useEffect(() => {
    if (!didMountTabs.current) {
      didMountTabs.current = true;
      return;
    }
    const list = tablistRef.current;
    const selected = list?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (!list || !selected) return;
    const offset = selected.getBoundingClientRect().left - list.getBoundingClientRect().left;
    const left = list.scrollLeft + offset - (list.clientWidth - selected.clientWidth) / 2;
    list.scrollTo({ left, behavior: 'smooth' });
  }, [filter]);

  // Soft edge-fade on the category row when more categories can be scrolled to
  // (mainly on mobile), so they're discoverable instead of hidden off-screen.
  const [tabEdges, setTabEdges] = useState({ l: false, r: false });
  useEffect(() => {
    const el = tablistRef.current;
    if (!el) return;
    const update = () => setTabEdges({ l: el.scrollLeft > 4, r: el.scrollLeft + el.clientWidth < el.scrollWidth - 4 });
    update();
    el.addEventListener('scroll', update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      el.removeEventListener('scroll', update);
      ro.disconnect();
    };
  }, []);
  const tabFade =
    tabEdges.l && tabEdges.r
      ? 'linear-gradient(to right, transparent, #000 28px, #000 calc(100% - 28px), transparent)'
      : tabEdges.r
        ? 'linear-gradient(to right, #000 calc(100% - 28px), transparent)'
        : tabEdges.l
          ? 'linear-gradient(to right, transparent, #000 28px)'
          : undefined;

  return (
    <section id="work" className="relative scroll-mt-24 bg-surface/30 py-20 sm:py-28">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-contrast/10 to-transparent" />
      <div className="container-x">
        <SectionHeading
          index="01" eyebrow="Portfolio"
          title="Selected work."
          highlight={['work.']}
          description="Flyers, logos, websites, motion graphics, 3D visualization and security work. Pick a category or open any piece to see it full size."
        />

        <LayoutGroup>
          {/* Mobile: a dropdown so every category is reachable without horizontal scrolling. */}
          <div className="relative mx-auto mt-12 max-w-sm sm:hidden">
            <label htmlFor="work-filter-select" className="sr-only">
              Filter projects by category
            </label>
            <select
              id="work-filter-select"
              value={filter}
              onChange={(e) => {
                setFilter(e.target.value as Filter);
                setShowAll(false);
              }}
              className="w-full appearance-none rounded-full border border-contrast/[0.12] bg-surface/70 py-3 pl-5 pr-12 text-sm font-medium text-fg outline-none transition-colors focus:border-brand-400/60 focus:ring-4 focus:ring-brand-500/10"
            >
              {FILTERS.map((c) => (
                <option key={c} value={c}>
                  {c} ({counts[c] ?? 0})
                </option>
              ))}
            </select>
            <ChevronDown size={18} aria-hidden className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-fg/60" />
          </div>

          {/* Desktop: the full pill row. */}
          <div className="mt-12 hidden justify-center sm:flex">
            <div
              ref={tablistRef}
              role="tablist"
              aria-label="Portfolio categories"
              className="isolate flex max-w-full gap-1 overflow-x-auto rounded-full border border-contrast/[0.08] bg-contrast/[0.02] p-1.5 [scrollbar-width:none]"
              style={{ WebkitMaskImage: tabFade, maskImage: tabFade }}
            >
              {FILTERS.map((c) => (
                <button
                  key={c}
                  role="tab"
                  aria-selected={filter === c}
                  onClick={() => {
                    setFilter(c);
                    setShowAll(false);
                  }}
                  className={`relative flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm transition-colors ${
                    filter === c ? 'text-white' : 'text-fg/65 hover:text-fg/80'
                  }`}
                >
                  {filter === c && (
                    <motion.span
                      layoutId="work-filter"
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-brand-500 to-brand-700 shadow-[0_4px_20px_-4px_rgba(139,44,245,0.8)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative">{c}</span>
                  <span
                    className={`relative rounded-full px-1.5 font-mono text-[10px] ${
                      filter === c ? 'bg-contrast/20 text-fg' : 'bg-contrast/[0.06] text-fg/70'
                    }`}
                  >
                    {counts[c] ?? 0}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <motion.div layout className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {items.map((p, i) => (
                <Card key={p.id} item={p} index={i} onOpen={() => setOpen(i)} />
              ))}
            </AnimatePresence>
          </motion.div>

          {items.length === 0 && (
            <p className="mt-12 text-center text-sm text-fg/65">
              No {filter === 'All' ? '' : `${filter.toLowerCase()} `}pieces here yet — check back soon, or{' '}
              <button onClick={() => setFilter('All')} className="font-medium text-accent-weak underline-offset-4 hover:underline">
                view all work
              </button>
              .
            </p>
          )}

          {hidden > 0 && (
            <motion.div layout className="mt-10 flex justify-center">
              <button
                onClick={() => setShowAll(true)}
                className="group inline-flex items-center gap-2 rounded-full border border-contrast/15 bg-contrast/[0.03] px-7 py-3.5 text-sm font-semibold text-fg transition-colors hover:border-brand-400/50 hover:bg-brand-500/10"
              >
                View all {filtered.length} pieces
                <span className="rounded-full bg-contrast/10 px-2 py-0.5 font-mono text-[11px] text-fg/70">+{hidden}</span>
              </button>
            </motion.div>
          )}

          {showAll && filtered.length > INITIAL && (
            <motion.div layout className="mt-10 flex justify-center">
              <button
                onClick={() => {
                  setShowAll(false);
                  document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group inline-flex items-center gap-2 rounded-full border border-contrast/15 bg-contrast/[0.03] px-7 py-3.5 text-sm font-semibold text-fg transition-colors hover:border-brand-400/50 hover:bg-brand-500/10"
              >
                Show less
              </button>
            </motion.div>
          )}
        </LayoutGroup>
      </div>

      <AnimatePresence>
        {open !== null && items[open] && <Lightbox items={items} index={open} onClose={close} onStep={step} />}
      </AnimatePresence>
    </section>
  );
}
