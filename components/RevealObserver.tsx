'use client';

import { useEffect } from 'react';

/**
 * One shared IntersectionObserver that drives every `[data-reveal]` element on
 * the page, replacing per-element framer-motion. It adds `reveal-ready` to
 * <html> only when JS runs and motion is allowed — so without JS, or with
 * prefers-reduced-motion, all content stays visible (the CSS hidden state is
 * scoped under `html.reveal-ready`). Elements already in the viewport at start
 * are revealed instantly, so above-the-fold content never hides (no flash, no
 * LCP delay). A MutationObserver picks up content added by client navigation.
 */
export default function RevealObserver() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const root = document.documentElement;
    root.classList.add('reveal-ready');

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: '-80px 0px' },
    );

    const seen = new WeakSet<Element>();
    const register = (el: Element) => {
      if (seen.has(el)) return;
      seen.add(el);
      const r = el.getBoundingClientRect();
      // Already on screen → show at once; otherwise animate it in on scroll.
      if (r.top < window.innerHeight && r.bottom > 0) el.classList.add('is-visible');
      else io.observe(el);
    };

    const scan = () => document.querySelectorAll('[data-reveal]').forEach(register);
    scan();

    // Catch sections mounted by client-side navigation.
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
