'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Site-wide content protection, toggled from the admin dashboard.
 *
 * What it does when enabled:
 *  - blocks text selection, copy, cut, right-click, drag and the usual
 *    save / view-source / devtools keyboard shortcuts (outside form fields, so
 *    the contact form still works);
 *  - veils the page whenever the window loses focus, the tab is hidden, or a
 *    print is triggered — a deterrent that fires during many screenshot and
 *    screen-recording tools.
 *
 * Important: a website cannot truly block OS screenshots or screen/video
 * recording — no browser exposes that. This raises the effort required and
 * discourages casual copying; it is not foolproof. The /admin area is never
 * affected, so the owner can always manage the site.
 */
export default function ContentProtection({ enabled }: { enabled: boolean }) {
  const pathname = usePathname();
  const [veiled, setVeiled] = useState(false);
  const active = enabled && !pathname?.startsWith('/admin');

  useEffect(() => {
    if (!active) return;

    const inField = (t: EventTarget | null) => {
      const n = t as HTMLElement | null;
      return !!n?.closest?.('input, textarea, select, [contenteditable=""], [contenteditable="true"]');
    };

    // Block copy/cut/context-menu/drag/selection everywhere except form fields.
    const block = (e: Event) => {
      if (!inField(e.target)) e.preventDefault();
    };

    const onKey = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      const field = inField(e.target);
      // Devtools / view-source / save / print — always blocked.
      if (k === 'f12') return e.preventDefault();
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && ['i', 'j', 'c', 'k', 's'].includes(k)) return e.preventDefault();
      if ((e.ctrlKey || e.metaKey) && ['u', 's', 'p'].includes(k)) return e.preventDefault();
      // Copy / cut / select-all — blocked outside form fields.
      if ((e.ctrlKey || e.metaKey) && ['c', 'x', 'a'].includes(k) && !field) e.preventDefault();
    };

    // Best-effort: wipe the clipboard after a Print Screen press.
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'PrintScreen') {
        navigator.clipboard?.writeText('').catch(() => {});
      }
    };

    const veil = () => setVeiled(true);
    const unveil = () => setVeiled(false);
    const onVis = () => (document.hidden ? veil() : unveil());

    document.addEventListener('copy', block);
    document.addEventListener('cut', block);
    document.addEventListener('contextmenu', block);
    document.addEventListener('dragstart', block);
    document.addEventListener('selectstart', block);
    document.addEventListener('keydown', onKey);
    document.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', veil);
    window.addEventListener('focus', unveil);
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('beforeprint', veil);
    window.addEventListener('afterprint', unveil);
    document.documentElement.classList.add('cp-on');

    return () => {
      document.removeEventListener('copy', block);
      document.removeEventListener('cut', block);
      document.removeEventListener('contextmenu', block);
      document.removeEventListener('dragstart', block);
      document.removeEventListener('selectstart', block);
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', veil);
      window.removeEventListener('focus', unveil);
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('beforeprint', veil);
      window.removeEventListener('afterprint', unveil);
      document.documentElement.classList.remove('cp-on');
      setVeiled(false);
    };
  }, [active]);

  if (!active || !veiled) return null;

  return (
    <div aria-hidden className="cp-veil">
      <div className="cp-veil-inner">
        <span className="cp-veil-badge">Protected content</span>
        <p>This page is hidden while it isn&rsquo;t in focus.</p>
      </div>
    </div>
  );
}
