'use client';

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Briefcase, LayoutGrid, Sparkles, Tag, User, Workflow, type LucideIcon } from 'lucide-react';
import { useContact } from './Providers';

const ITEMS: { id: string; label: string; icon: LucideIcon }[] = [
  { id: 'work', label: 'Work', icon: LayoutGrid },
  { id: 'services', label: 'Services', icon: Sparkles },
  { id: 'about', label: 'About', icon: User },
  { id: 'pricing', label: 'Pricing', icon: Tag },
  { id: 'process', label: 'Process', icon: Workflow },
  { id: 'experience', label: 'Experience', icon: Briefcase },
];

/**
 * Desktop-only floating vertical dock on the right edge. Round icons jump to a
 * section; the active one is highlighted and follows the section in view. The
 * top navbar and the mobile bottom bar are unaffected.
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
      className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-1 rounded-full p-1.5 lg:flex tabbar-surface ring-1 ring-white/10 shadow-[0_14px_40px_-10px_rgba(0,0,0,0.6)]"
    >
      {ITEMS.map((it) => {
        const Icon = it.icon;
        const on = active === it.id;
        return (
          <button
            key={it.id}
            onClick={() => go(it.id)}
            aria-label={it.label}
            aria-current={on}
            className="group relative grid h-11 w-11 place-items-center rounded-full"
          >
            {on && (
              <motion.span
                layoutId="dock-active"
                className="absolute inset-0 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 shadow-[0_6px_16px_-4px_rgba(139,44,245,0.9)]"
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
              />
            )}
            <Icon size={18} className={`relative transition-colors ${on ? 'text-white' : 'text-white/55 group-hover:text-white'}`} />
            <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-lg bg-fg px-2.5 py-1 text-xs font-medium text-bg opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
              {it.label}
            </span>
          </button>
        );
      })}

      <span aria-hidden className="my-1 h-px w-6 bg-white/10" />

      <button
        onClick={() => openContact()}
        aria-label="Start a project"
        className="group relative grid h-11 w-11 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/15"
      >
        <ArrowUpRight size={18} className="relative text-white" />
        <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-lg bg-fg px-2.5 py-1 text-xs font-medium text-bg opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
          Start a project
        </span>
      </button>
    </aside>
  );
}
