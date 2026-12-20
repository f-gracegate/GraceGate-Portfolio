'use client';

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Briefcase, LayoutGrid, Sparkles, Tag, User, Workflow, type LucideIcon } from 'lucide-react';
import { useContact } from './Providers';

type Item = { id: string; label: string; icon: LucideIcon; color: string; arc: number };

// `arc` is a decorative ring fraction (0–1) to echo the reference's look — not data.
const ITEMS: Item[] = [
  { id: 'work', label: 'Work', icon: LayoutGrid, color: '#ff6a3d', arc: 0.72 },
  { id: 'services', label: 'Services', icon: Sparkles, color: '#37d67a', arc: 0.5 },
  { id: 'about', label: 'About', icon: User, color: '#c6f23d', arc: 0.84 },
  { id: 'pricing', label: 'Pricing', icon: Tag, color: '#a970ff', arc: 0.44 },
  { id: 'process', label: 'Process', icon: Workflow, color: '#4da3ff', arc: 0.66 },
  { id: 'experience', label: 'Experience', icon: Briefcase, color: '#ff5db1', arc: 0.58 },
];

const R = 22;
const C = 2 * Math.PI * R;

function Ring({ item, on }: { item: Item; on: boolean }) {
  const Icon = item.icon;
  const frac = on ? 1 : item.arc;
  return (
    <span className="relative grid h-[52px] w-[52px] place-items-center">
      <svg viewBox="0 0 52 52" className="absolute inset-0 h-full w-full -rotate-90">
        <circle cx="26" cy="26" r={R} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="3" />
        <circle
          cx="26"
          cy="26"
          r={R}
          fill="none"
          stroke={item.color}
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={`${frac * C} ${C}`}
          style={{ opacity: on ? 1 : 0.7, filter: on ? `drop-shadow(0 0 6px ${item.color})` : 'none', transition: 'stroke-dasharray .4s ease, opacity .3s' }}
        />
      </svg>
      <span
        className="grid h-9 w-9 place-items-center rounded-full bg-white/[0.06] transition-colors"
        style={on ? { backgroundColor: `${item.color}26` } : undefined}
      >
        <Icon size={17} style={{ color: on ? item.color : 'rgba(255,255,255,0.65)' }} />
      </span>
    </span>
  );
}

/**
 * Desktop-only floating vertical dock on the right edge: dark circular icons
 * ringed with a glowing accent arc and a label, plus a detached CTA button —
 * modelled on the reference. The ring arcs are decorative, not data.
 */
export default function SideDock() {
  const { openContact } = useContact();
  const [active, setActive] = useState('');

  useEffect(() => {
    const ids = ['top', ...ITEMS.map((i) => i.id)];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const best = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (best) setActive(best.target.id === 'top' ? '' : best.target.id);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const go = (id: string) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
  };

  return (
    <aside
      aria-label="Section navigation"
      className="fixed right-0 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 lg:flex"
    >
      <div className="tabbar-surface flex flex-col items-center gap-3 rounded-l-[36px] rounded-r-none py-4 pl-3.5 pr-2.5 shadow-[0_18px_50px_-12px_rgba(0,0,0,0.65)] ring-1 ring-white/10">
        {ITEMS.map((it) => {
          const on = active === it.id;
          return (
            <button
              key={it.id}
              onClick={() => go(it.id)}
              aria-label={it.label}
              aria-current={on}
              className="flex flex-col items-center gap-1 outline-none"
            >
              <Ring item={it} on={on} />
              <span
                className="text-[10px] font-medium leading-none transition-colors"
                style={{ color: on ? '#fff' : 'rgba(255,255,255,0.5)' }}
              >
                {it.label}
              </span>
            </button>
          );
        })}
      </div>

      <button
        onClick={() => openContact()}
        aria-label="Start a project"
        className="tabbar-surface mr-3 grid h-14 w-14 place-items-center rounded-full shadow-[0_14px_40px_-10px_rgba(0,0,0,0.6)] ring-1 ring-white/10 transition-transform hover:scale-105"
      >
        <ArrowUpRight size={20} className="text-white" />
      </button>
    </aside>
  );
}
