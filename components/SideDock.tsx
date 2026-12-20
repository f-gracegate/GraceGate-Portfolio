'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Briefcase, LayoutGrid, Sparkles, Tag, User, Workflow, type LucideIcon } from 'lucide-react';
import { useContact } from './Providers';

type Item = { id: string; label: string; icon: LucideIcon; color: string; arc: number };

// `arc` is a decorative ring fraction (0–1) echoing the reference — not data.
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
const W = 106; // dock width; right edge sits flush on the bezel
const L = 14; // body's left edge (straight section)
const K = 82; // vertical span of each ogee (flare + scoop)

function Ring({ item, on }: { item: Item; on: boolean }) {
  const Icon = item.icon;
  const frac = on ? 1 : item.arc;
  return (
    <span className="relative grid h-11 w-11 place-items-center">
      <svg viewBox="0 0 52 52" className="absolute inset-0 h-full w-full -rotate-90">
        <circle cx="26" cy="26" r={R} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="3" />
        <circle
          cx="26"
          cy="26"
          r={R}
          fill="none"
          stroke={item.color}
          strokeWidth={on ? 3.5 : 3}
          strokeLinecap="round"
          strokeDasharray={`${frac * C} ${C}`}
          style={{
            opacity: on ? 1 : 0.65,
            filter: on ? `drop-shadow(0 0 7px ${item.color})` : 'none',
            transition: 'stroke-dasharray .45s cubic-bezier(.22,1,.36,1), opacity .3s, stroke-width .3s',
          }}
        />
      </svg>
      <span
        className="grid h-8 w-8 place-items-center rounded-full bg-white/[0.06] transition-all duration-300 group-hover:bg-white/[0.12]"
        style={on ? { backgroundColor: `${item.color}26`, boxShadow: `0 0 16px ${item.color}55` } : undefined}
      >
        <Icon size={15} style={{ color: on ? item.color : 'rgba(255,255,255,0.65)' }} className="transition-colors duration-300 group-hover:text-white" />
      </span>
    </span>
  );
}

/**
 * Desktop-only floating vertical dock on the right bezel. An organic ogee
 * silhouette (flares into the bezel, scoops toward the page) drawn as SVG, with
 * ringed icons that track the section in view and a detached FAB tucked beneath.
 */
export default function SideDock() {
  const { openContact } = useContact();
  const reduce = useReducedMotion();
  const [active, setActive] = useState('');
  const colRef = useRef<HTMLDivElement>(null);
  const [h, setH] = useState(0);

  useLayoutEffect(() => {
    const el = colRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setH(el.offsetHeight));
    ro.observe(el);
    setH(el.offsetHeight);
    return () => ro.disconnect();
  }, []);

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
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: reduce ? 'auto' : 'smooth' });
  };

  const path = h
    ? `M ${W} 0 C ${W} ${K * 0.58} ${L} ${K * 0.24} ${L} ${K} L ${L} ${h - K} C ${L} ${h - K * 0.24} ${W} ${h - K * 0.58} ${W} ${h} Z`
    : '';

  return (
    <motion.aside
      aria-label="Section navigation"
      initial={reduce ? false : { opacity: 0, x: 48 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
      className="fixed right-0 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-2 md:flex"
    >
      <div className="relative">
        {h > 0 && (
          <svg aria-hidden width={W} height={h} viewBox={`0 0 ${W} ${h}`} className="absolute right-0 top-0" style={{ filter: 'drop-shadow(0 18px 38px rgba(0,0,0,0.5))' }}>
            <defs>
              <linearGradient id="dock-sheen" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#ffffff" stopOpacity="0.07" />
                <stop offset="0.5" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={path} className="dock-fill" />
            <path d={path} fill="url(#dock-sheen)" />
          </svg>
        )}
        <div ref={colRef} className="relative flex flex-col items-center gap-3.5 pt-[54px] pb-[70px] pl-[37px] pr-[25px]">
          {ITEMS.map((it) => {
            const on = active === it.id;
            return (
              <motion.button
                key={it.id}
                onClick={() => go(it.id)}
                aria-label={it.label}
                aria-current={on}
                whileHover={reduce ? undefined : { scale: 1.09 }}
                whileTap={reduce ? undefined : { scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 400, damping: 26 }}
                className="group flex flex-col items-center gap-1 outline-none"
              >
                <Ring item={it} on={on} />
                <span
                  className="text-[9px] font-medium leading-none tracking-tight transition-colors duration-300 group-hover:text-white/80"
                  style={{ color: on ? '#fff' : 'rgba(255,255,255,0.5)' }}
                >
                  {it.label}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      <motion.button
        onClick={() => openContact()}
        aria-label="Start a project"
        whileHover={reduce ? undefined : { scale: 1.07 }}
        whileTap={reduce ? undefined : { scale: 0.94 }}
        transition={{ type: 'spring', stiffness: 400, damping: 24 }}
        className="group tabbar-surface -mt-1.5 grid h-14 w-14 place-items-center rounded-full shadow-[0_14px_40px_-10px_rgba(0,0,0,0.6)] ring-1 ring-white/10"
      >
        <ArrowUpRight size={20} className="text-white transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </motion.button>
    </motion.aside>
  );
}
