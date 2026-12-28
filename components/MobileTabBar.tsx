'use client';

import { useEffect, useState } from 'react';
import { animate, motion, useMotionValue, useTransform } from 'motion/react';
import { Home, LayoutGrid, MessageCircle, Sparkles, Tag, type LucideIcon } from 'lucide-react';
import { useContact } from './Providers';

type Item = { id: string; label: string; icon: LucideIcon; action?: 'contact' };

const ITEMS: Item[] = [
  { id: 'top', label: 'Home', icon: Home },
  { id: 'work', label: 'Work', icon: LayoutGrid },
  { id: 'services', label: 'Services', icon: Sparkles },
  { id: 'pricing', label: 'Pricing', icon: Tag },
  { id: 'contact', label: 'Contact', icon: MessageCircle, action: 'contact' },
];
const N = ITEMS.length;
const pct = (i: number) => ((i + 0.5) / N) * 100;

/**
 * Mobile-only bottom navigation. The active item rises into a circular button
 * nested in a notch cut out of the bar, and the notch slides to whichever
 * section is in view. Desktop uses the top navbar instead.
 */
export default function MobileTabBar() {
  const { openContact } = useContact();
  const [active, setActive] = useState(0);

  // Slide the bar out of the way while scrolling down (so it doesn't float over
  // content), and bring it back when scrolling up or near the top of the page.
  const [hidden, setHidden] = useState(true);
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      // Hidden while at the top (the hero), so it never covers hero content;
      // then follows scroll direction once the visitor is into the page.
      if (y < 120) setHidden(true);
      else if (y > lastY + 6) setHidden(true);
      else if (y < lastY - 6) setHidden(false);
      lastY = y;
    };
    onScroll(); // set the initial state for the current scroll position
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const cx = useMotionValue(pct(0));
  useEffect(() => {
    const controls = animate(cx, pct(active), { type: 'spring', stiffness: 420, damping: 34 });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  const mask = useTransform(cx, (v) => `radial-gradient(28px 28px at ${v}% 1px, transparent 0 27px, #000 28px)`);
  const bubbleLeft = useTransform(cx, (v) => `${v}%`);

  // Follow the section in view (Home / Work / Services / Pricing).
  useEffect(() => {
    const ids = ['top', 'work', 'services', 'pricing'];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const best = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (best) {
          const i = ids.indexOf(best.target.id);
          if (i >= 0) setActive(i);
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const onTap = (it: Item, i: number) => {
    setActive(i);
    if (it.action === 'contact') {
      openContact();
      return;
    }
    const el = document.getElementById(it.id);
    if (el) {
      const y = it.id === 'top' ? 0 : el.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const ActiveIcon = ITEMS[active].icon;

  return (
    <nav
      aria-label="Primary"
      className={`fixed inset-x-4 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-50 h-[70px] transition-transform duration-300 md:hidden ${
        hidden ? 'translate-y-[200%]' : 'translate-y-0'
      }`}
    >
      <motion.div
        aria-hidden
        className="tabbar-surface absolute inset-0 rounded-[28px] shadow-[0_14px_40px_-10px_rgba(0,0,0,0.65)] ring-1 ring-white/10"
        style={{ WebkitMaskImage: mask, maskImage: mask }}
      />

      <motion.div
        aria-hidden
        className="pointer-events-none absolute top-0 -translate-x-1/2 -translate-y-1/2"
        style={{ left: bubbleLeft }}
      >
        <motion.div
          key={active}
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 22 }}
          className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-[0_8px_22px_-4px_rgba(139,44,245,0.85)]"
        >
          <ActiveIcon size={20} />
        </motion.div>
      </motion.div>

      <div className="absolute inset-0 flex items-stretch">
        {ITEMS.map((it, i) => {
          const Icon = it.icon;
          const on = i === active;
          return (
            <button
              key={it.id}
              onClick={() => onTap(it, i)}
              aria-label={it.label}
              aria-current={on}
              className="flex flex-1 flex-col items-center justify-center gap-1 text-white/60 transition-colors active:text-white"
            >
              <Icon size={19} className={`transition-opacity duration-200 ${on ? 'opacity-0' : 'opacity-100'}`} />
              <span className={`text-[10px] font-medium leading-none tracking-tight transition-colors ${on ? 'text-white' : 'text-white/55'}`}>
                {it.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
