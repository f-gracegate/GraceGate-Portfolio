'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import type { SupabaseClient } from '@supabase/supabase-js';
import { ArrowDown, ArrowUp, Eye, EyeOff, Pencil, Plus, RefreshCw, Trash2 } from 'lucide-react';
import * as Sentry from '@sentry/nextjs';
import { PORTFOLIO_CATEGORIES } from '@/lib/types';
import type { PortfolioRow } from '@/lib/portfolioShared';
import PortfolioForm from './PortfolioForm';

const BUCKET_MARKER = '/storage/v1/object/public/portfolio/';

/** If a URL points at our storage bucket, return the object path so we can delete it. */
function bucketPath(url: string | null): string | null {
  if (!url) return null;
  const i = url.indexOf(BUCKET_MARKER);
  return i === -1 ? null : decodeURIComponent(url.slice(i + BUCKET_MARKER.length));
}

export default function PortfolioManager({ supabase }: { supabase: SupabaseClient }) {
  const [rows, setRows] = useState<PortfolioRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState<string>('All');
  const [editing, setEditing] = useState<PortfolioRow | 'new' | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    const { data, error } = await supabase.from('portfolio_items').select('*').order('sort_order', { ascending: true });
    if (error) {
      setError('Could not load items. Please try again.');
      Sentry.captureException(error, { tags: { area: 'admin', action: 'portfolio-load' } });
    }
    setRows((data as PortfolioRow[]) ?? []);
    setLoading(false);
  }, [supabase]);

  useEffect(() => {
    load();
  }, [load]);

  const visible = useMemo(
    () => (filter === 'All' ? rows : rows.filter((r) => r.category === filter)),
    [rows, filter],
  );

  const togglePublish = async (row: PortfolioRow) => {
    const prev = rows;
    setRows((rs) => rs.map((r) => (r.id === row.id ? { ...r, published: !r.published } : r)));
    const { error } = await supabase.from('portfolio_items').update({ published: !row.published }).eq('id', row.id);
    if (error) {
      setRows(prev);
      setError('Could not update. Please try again.');
      Sentry.captureException(error, { tags: { area: 'admin', action: 'portfolio-toggle-publish' }, extra: { id: row.id } });
    }
  };

  // Swap sort_order with the neighbour in the full list (ignores the active filter).
  const move = async (row: PortfolioRow, dir: -1 | 1) => {
    const idx = rows.findIndex((r) => r.id === row.id);
    const j = idx + dir;
    if (idx < 0 || j < 0 || j >= rows.length) return;
    const other = rows[j];
    const a = row.sort_order;
    const b = other.sort_order;
    const next = [...rows];
    next[idx] = { ...row, sort_order: b };
    next[j] = { ...other, sort_order: a };
    next.sort((x, y) => x.sort_order - y.sort_order);
    setRows(next);
    const [u1, u2] = await Promise.all([
      supabase.from('portfolio_items').update({ sort_order: b }).eq('id', row.id),
      supabase.from('portfolio_items').update({ sort_order: a }).eq('id', other.id),
    ]);
    if (u1.error || u2.error) {
      setError('Could not reorder. Refreshing.');
      Sentry.captureException(u1.error ?? u2.error, { tags: { area: 'admin', action: 'portfolio-reorder' }, extra: { id: row.id } });
      load();
    }
  };

  const remove = async (row: PortfolioRow) => {
    if (!window.confirm(`Delete “${row.title}”? This can't be undone.`)) return;
    const prev = rows;
    setRows((rs) => rs.filter((r) => r.id !== row.id));
    const { error } = await supabase.from('portfolio_items').delete().eq('id', row.id);
    if (error) {
      setRows(prev);
      setError('Could not delete. Please try again.');
      Sentry.captureException(error, { tags: { area: 'admin', action: 'portfolio-delete' }, extra: { id: row.id } });
      return;
    }
    // Best effort: remove uploaded files that belonged only to this item.
    const paths = [bucketPath(row.src), bucketPath(row.video)].filter(Boolean) as string[];
    if (paths.length) await supabase.storage.from('portfolio').remove(paths).catch(() => {});
  };

  const nextOrder = rows.length ? Math.max(...rows.map((r) => r.sort_order)) + 10 : 10;
  const counts = useMemo(() => {
    const c: Record<string, number> = { All: rows.length };
    rows.forEach((r) => (c[r.category] = (c[r.category] ?? 0) + 1));
    return c;
  }, [rows]);

  return (
    <div>
      <section className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold sm:text-3xl">Portfolio</h1>
          <p className="mt-1 text-sm text-fg/72">{rows.length} items · {rows.filter((r) => !r.published).length} hidden. Changes appear on the site within a minute.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={load} className="inline-flex items-center gap-1.5 rounded-full border border-contrast/10 px-3 py-2 text-xs font-medium text-fg/75 hover:border-contrast/25">
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} /> Refresh
          </button>
          <button onClick={() => setEditing('new')} className="inline-flex items-center gap-1.5 rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-500">
            <Plus size={16} /> Add work
          </button>
        </div>
      </section>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {['All', ...PORTFOLIO_CATEGORIES].map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            aria-pressed={filter === c}
            className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${filter === c ? 'border-brand-400 bg-brand-500/20 text-fg' : 'border-contrast/10 text-fg/65 hover:border-contrast/25'}`}
          >
            {c} <span className="text-fg/45">{counts[c] ?? 0}</span>
          </button>
        ))}
      </div>

      {error && <p role="alert" className="mt-5 rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">{error}</p>}

      <ul className="mt-6 space-y-2.5">
        {!loading && visible.length === 0 && (
          <li className="rounded-2xl border border-dashed border-contrast/10 px-6 py-14 text-center text-sm text-fg/70">No items here yet. Use &ldquo;Add work&rdquo; to create one.</li>
        )}
        {visible.map((row, i) => (
          <li key={row.id} className={`flex items-center gap-3 rounded-2xl border border-contrast/[0.08] bg-surface p-3 ${row.published ? '' : 'opacity-60'}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={row.src} alt="" width={56} height={56} className="h-14 w-14 shrink-0 rounded-lg object-cover" style={{ background: '#fff' }} loading="lazy" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-fg">{row.title}</p>
              <p className="truncate text-xs text-fg/70">{row.category} · {row.client}{row.video ? ' · video' : ''}</p>
            </div>
            {!row.published && <span className="rounded-full border border-contrast/15 px-2 py-0.5 text-[11px] text-fg/72">Hidden</span>}
            <div className="flex items-center gap-0.5">
              <button onClick={() => move(row, -1)} disabled={filter !== 'All' || i === 0} aria-label="Move up" className="rounded-lg p-1.5 text-fg/70 hover:bg-contrast/10 hover:text-fg disabled:opacity-25"><ArrowUp size={15} /></button>
              <button onClick={() => move(row, 1)} disabled={filter !== 'All' || i === visible.length - 1} aria-label="Move down" className="rounded-lg p-1.5 text-fg/70 hover:bg-contrast/10 hover:text-fg disabled:opacity-25"><ArrowDown size={15} /></button>
              <button onClick={() => togglePublish(row)} aria-label={row.published ? 'Hide' : 'Show'} className="rounded-lg p-1.5 text-fg/70 hover:bg-contrast/10 hover:text-fg">{row.published ? <Eye size={15} /> : <EyeOff size={15} />}</button>
              <button onClick={() => setEditing(row)} aria-label="Edit" className="rounded-lg p-1.5 text-fg/70 hover:bg-contrast/10 hover:text-fg"><Pencil size={15} /></button>
              <button onClick={() => remove(row)} aria-label="Delete" className="rounded-lg p-1.5 text-fg/70 hover:bg-red-500/10 hover:text-red-200"><Trash2 size={15} /></button>
            </div>
          </li>
        ))}
      </ul>

      {filter !== 'All' && visible.length > 1 && (
        <p className="mt-3 text-xs text-fg/40">Switch to &ldquo;All&rdquo; to reorder items.</p>
      )}

      {editing && (
        <PortfolioForm
          supabase={supabase}
          row={editing === 'new' ? null : editing}
          nextOrder={nextOrder}
          onClose={(saved) => {
            setEditing(null);
            if (saved) load();
          }}
        />
      )}
    </div>
  );
}
