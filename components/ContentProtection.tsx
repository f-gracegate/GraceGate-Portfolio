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

    let unveilTimer = 0;
    const veil = () => setVeiled(true);
    const unveil = () => setVeiled(false);
    // Flash the veil on, then let the normal focus/mouse logic bring it back.
    const flashVeil = (ms = 1200) => {
      veil();
      window.clearTimeout(unveilTimer);
      unveilTimer = window.setTimeout(unveil, ms);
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
      // Screenshot shortcuts — flash the veil (best effort; the OS often
      // intercepts these before the page sees them, so this is not reliable).
      if (k === 'printscreen' || (e.metaKey && e.shiftKey && ['3', '4', '5', '6'].includes(e.key))) flashVeil();
    };

    // PrintScreen frequently only reports on keyup, so flash the veil there too.
    // (We deliberately do not touch the visitor's clipboard — that erased whatever
    // they had copied elsewhere and was unreliable anyway.)
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'PrintScreen') flashVeil();
    };

    // The focus/blur/visibility veil is "armed" only while sensitive content is
    // on screen — the full-size portfolio viewer sets data-cp-armed. This keeps
    // normal browsing uninterrupted (switching to WhatsApp, comparing tabs) while
    // still veiling the actual previews worth protecting. Explicit capture
    // attempts (print, screenshot keys) always veil, regardless of this.
    const armed = () => document.documentElement.hasAttribute('data-cp-armed');

    const onBlur = () => {
      if (armed()) veil();
    };
    const onVis = () => {
      if (document.hidden) {
        if (armed()) veil();
      } else {
        unveil();
      }
    };
    // Veil when the pointer leaves the page (e.g. reaching for a capture tool).
    const onMouseOut = (e: MouseEvent) => {
      if (!e.relatedTarget && armed()) veil();
    };
    const onMouseOver = () => unveil();

    // On touch devices a tap emits synthetic mouse events (incl. mouseout with
    // no relatedTarget), which would flash the full-screen veil over whatever
    // the user tapped — e.g. a modal's close button — and swallow the tap. The
    // "pointer left the page" heuristic only makes sense with a real mouse, so
    // skip it on coarse/touch pointers and rely on visibilitychange + blur there.
    const coarsePointer = window.matchMedia?.('(pointer: coarse)')?.matches ?? false;

    document.addEventListener('copy', block);
    document.addEventListener('cut', block);
    document.addEventListener('contextmenu', block);
    document.addEventListener('dragstart', block);
    document.addEventListener('selectstart', block);
    document.addEventListener('keydown', onKey);
    document.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);
    window.addEventListener('focus', unveil);
    document.addEventListener('visibilitychange', onVis);
    if (!coarsePointer) {
      document.addEventListener('mouseout', onMouseOut);
      document.addEventListener('mouseover', onMouseOver);
    }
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
      window.removeEventListener('blur', onBlur);
      window.removeEventListener('focus', unveil);
      document.removeEventListener('visibilitychange', onVis);
      document.removeEventListener('mouseout', onMouseOut);
      document.removeEventListener('mouseover', onMouseOver);
      window.removeEventListener('beforeprint', veil);
      window.removeEventListener('afterprint', unveil);
      window.clearTimeout(unveilTimer);
      document.documentElement.classList.remove('cp-on');
      setVeiled(false);
    };
  }, [active]);

  if (!active) return null;

  if (!veiled) return null;

  return (
    <div aria-hidden className="cp-veil">
      <div className="cp-veil-inner">
        <span className="cp-veil-badge">Protected content</span>
        <p>This page is hidden while it isn&rsquo;t in focus.</p>
      </div>
    </div>
  );
}
