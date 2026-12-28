'use client';

import { useEffect, useId, useState } from 'react';
import type { SupabaseClient } from '@supabase/supabase-js';
import { ArrowDown, ArrowUp, Check, Loader2, Plus, Trash2 } from 'lucide-react';
import * as Sentry from '@sentry/nextjs';

export const fieldCls =
  'w-full rounded-xl border border-contrast/10 bg-contrast/[0.04] px-3.5 py-2.5 text-sm text-fg placeholder:text-fg/35 focus:border-brand-400 focus:outline-none';
export const labelCls = 'mb-1.5 block text-sm font-medium text-fg/75';

export function Text({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className={labelCls}>{label}</label>
      <input id={id} className={fieldCls} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

export function Area({
  label,
  value,
  onChange,
  rows = 3,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
  placeholder?: string;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className={labelCls}>{label}</label>
      <textarea id={id} className={fieldCls} rows={rows} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

/** Edit a list of plain strings: add, remove and reorder. */
export function StringList({
  label,
  items,
  onChange,
  placeholder,
  addLabel = 'Add',
}: {
  label: string;
  items: string[];
  onChange: (v: string[]) => void;
  placeholder?: string;
  addLabel?: string;
}) {
  const set = (i: number, v: string) => onChange(items.map((x, j) => (j === i ? v : x)));
  const add = () => onChange([...items, '']);
  const remove = (i: number) => onChange(items.filter((_, j) => j !== i));
  const move = (i: number, d: -1 | 1) => {
    const j = i + d;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };
  return (
    <div>
      <label className={labelCls}>{label}</label>
      <ul className="space-y-2">
        {items.map((v, i) => (
          <li key={i} className="flex items-start gap-1.5">
            <textarea
              className={fieldCls}
              rows={1}
              value={v}
              placeholder={placeholder}
              onChange={(e) => set(i, e.target.value)}
            />
            <div className="flex shrink-0 items-center">
              <IconBtn label="Move up" onClick={() => move(i, -1)} disabled={i === 0}><ArrowUp size={14} /></IconBtn>
              <IconBtn label="Move down" onClick={() => move(i, 1)} disabled={i === items.length - 1}><ArrowDown size={14} /></IconBtn>
              <IconBtn label="Remove" onClick={() => remove(i)} danger><Trash2 size={14} /></IconBtn>
            </div>
          </li>
        ))}
      </ul>
      <button type="button" onClick={add} className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-contrast/10 px-3 py-1.5 text-xs font-medium text-fg/70 hover:border-contrast/25">
        <Plus size={13} /> {addLabel}
      </button>
    </div>
  );
}

function IconBtn({
  label,
  onClick,
  disabled,
  danger,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  danger?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className={`rounded-lg p-1.5 text-fg/70 hover:bg-contrast/10 hover:text-fg disabled:opacity-25 ${danger ? 'hover:bg-red-500/10 hover:text-red-200' : ''}`}
    >
      {children}
    </button>
  );
}

/** A card wrapper for a repeatable block (a service, a package, a job…). */
export function Block({
  title,
  onRemove,
  onUp,
  onDown,
  upDisabled,
  downDisabled,
  children,
}: {
  title: string;
  onRemove?: () => void;
  onUp?: () => void;
  onDown?: () => void;
  upDisabled?: boolean;
  downDisabled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-contrast/[0.08] bg-surface p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-fg/45">{title}</span>
        <div className="flex items-center">
          {onUp && <IconBtn label="Move up" onClick={onUp} disabled={upDisabled}><ArrowUp size={14} /></IconBtn>}
          {onDown && <IconBtn label="Move down" onClick={onDown} disabled={downDisabled}><ArrowDown size={14} /></IconBtn>}
          {onRemove && <IconBtn label="Remove" onClick={onRemove} danger><Trash2 size={14} /></IconBtn>}
        </div>
      </div>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

export function AddButton({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" onClick={onClick} className="inline-flex items-center gap-1.5 rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-500">
      <Plus size={15} /> {children}
    </button>
  );
}

/** Sticky save/reset bar shown at the bottom of each editor. */
export function SaveBar({
  dirty,
  saving,
  saved,
  error,
  onSave,
  onReset,
}: {
  dirty: boolean;
  saving: boolean;
  saved: boolean;
  error: string;
  onSave: () => void;
  onReset: () => void;
}) {
  return (
    <div className="sticky bottom-0 z-10 -mx-4 mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-contrast/10 bg-bg/90 px-4 py-4 backdrop-blur sm:-mx-6 sm:px-6">
      <p className="text-sm text-fg/70" role="status">
        {error ? <span className="text-red-300">{error}</span> : saved ? <span className="inline-flex items-center gap-1.5 text-emerald-300"><Check size={15} /> Saved. The site updates within a minute.</span> : dirty ? 'Unsaved changes.' : 'All changes saved.'}
      </p>
      <div className="flex gap-2">
        <button type="button" onClick={onReset} disabled={!dirty || saving} className="rounded-full border border-contrast/15 px-4 py-2 text-sm font-semibold text-fg/80 hover:border-contrast/30 disabled:opacity-40">
          Reset
        </button>
        <button type="button" onClick={onSave} disabled={!dirty || saving} className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-2 text-sm font-semibold text-white hover:bg-brand-500 disabled:opacity-50">
          {saving && <Loader2 size={15} className="animate-spin" />}
          {saving ? 'Saving…' : 'Save changes'}
        </button>
      </div>
    </div>
  );
}

/** Loads one site_content row, tracks edits, and saves it back. */
export function useSection<T>(supabase: SupabaseClient, key: string) {
  const [loaded, setLoaded] = useState<T | null>(null);
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    let on = true;
    (async () => {
      setLoading(true);
      setError('');
      const { data: row, error } = await supabase.from('site_content').select('data').eq('key', key).maybeSingle();
      if (!on) return;
      if (error) {
        setError('Could not load this section. Please refresh.');
        Sentry.captureException(error, { tags: { area: 'admin', action: 'content-load' }, extra: { key } });
      }
      const d = (row?.data as T) ?? null;
      setLoaded(d);
      setData(d);
      setLoading(false);
    })();
    return () => {
      on = false;
    };
  }, [supabase, key]);

  const dirty = loaded != null && data != null && JSON.stringify(loaded) !== JSON.stringify(data);

  const save = async () => {
    if (data == null) return;
    setSaving(true);
    setError('');
    setSaved(false);
    const { error } = await supabase.from('site_content').upsert({ key, data }, { onConflict: 'key' });
    setSaving(false);
    if (error) {
      setError('Could not save. Please try again.');
      Sentry.captureException(error, { tags: { area: 'admin', action: 'content-save' }, extra: { key } });
      return;
    }
    setLoaded(data);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const reset = () => loaded != null && setData(loaded);

  return { data, setData, loading, error, saving, saved, dirty, save, reset };
}
