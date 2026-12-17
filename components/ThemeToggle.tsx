'use client';

import { useSyncExternalStore } from 'react';
import { Moon, Sun } from 'lucide-react';

type Theme = 'light' | 'dark';

// Subscribers are notified on OS changes and on our own toggle (same-tab
// localStorage writes don't fire the `storage` event, so we emit manually).
const listeners = new Set<() => void>();
function emit() {
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const mq = window.matchMedia('(prefers-color-scheme: dark)');
  mq.addEventListener('change', cb);
  return () => {
    listeners.delete(cb);
    mq.removeEventListener('change', cb);
  };
}

function getSnapshot(): Theme {
  const ds = document.documentElement.dataset.theme;
  if (ds === 'light' || ds === 'dark') return ds;
  try {
    const stored = localStorage.getItem('theme');
    if (stored === 'light' || stored === 'dark') return stored;
  } catch {
    /* storage unavailable */
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

// Server render (and first hydration pass) assume the dark default.
const getServerSnapshot = (): Theme => 'dark';

/**
 * Light/dark switch. Reads the effective theme (explicit choice on
 * <html data-theme>, else stored, else OS) and, while no explicit choice is
 * stored, follows OS changes live. A click sets and persists an explicit choice.
 */
export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggle = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* ignore */
    }
    emit();
  };

  const label = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      aria-pressed={theme === 'light'}
      className="grid h-10 w-10 place-items-center rounded-full border border-contrast/10 text-fg transition-colors hover:border-contrast/25"
    >
      {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
    </button>
  );
}
