'use client';

import type { SupabaseClient } from '@supabase/supabase-js';
import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import type { HeroContent, HeroLine, HeroMetric } from '@/lib/siteContentShared';
import { AddButton, Area, Block, SaveBar, Text, fieldCls, labelCls, useSection } from './contentFields';

export default function HeroEditor({ supabase }: { supabase: SupabaseClient }) {
  const { data, setData, loading, error, saving, saved, dirty, save, reset } = useSection<HeroContent>(supabase, 'hero');

  if (loading) return <p className="text-sm text-white/55">Loading…</p>;
  if (!data) return <p className="text-sm text-white/55">No data to edit.</p>;

  const lines = data.lines ?? [];
  const metrics = data.metrics ?? [];
  const setLines = (next: HeroLine[]) => setData({ ...data, lines: next });
  const setMetrics = (next: HeroMetric[]) => setData({ ...data, metrics: next });
  const moveLine = (i: number, d: -1 | 1) => {
    const j = i + d;
    if (j < 0 || j >= lines.length) return;
    const next = [...lines];
    [next[i], next[j]] = [next[j], next[i]];
    setLines(next);
  };

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold sm:text-3xl">Hero</h1>
      <p className="mt-1 text-sm text-white/60">The top of the home page: the status line, the big headline, the intro and the three small figures.</p>

      <div className="mt-6 space-y-4">
        <div className="rounded-2xl border border-white/[0.08] bg-ink-900 p-4 sm:p-5">
          <Text label="Status line" value={data.pill} onChange={(v) => setData({ ...data, pill: v })} placeholder="Available for new projects" />
        </div>

        {/* Headline lines */}
        <div className="rounded-2xl border border-white/[0.08] bg-ink-900 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <label className={labelCls}>Headline lines</label>
            <button type="button" onClick={() => setLines([...lines, { text: '', highlight: false }])} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-xs font-medium text-white/70 hover:border-white/25">
              <Plus size={13} /> Add line
            </button>
          </div>
          <ul className="mt-2 space-y-2">
            {lines.map((line, i) => (
              <li key={i} className="flex items-center gap-2">
                <input className={fieldCls} value={line.text} onChange={(e) => setLines(lines.map((x, j) => (j === i ? { ...x, text: e.target.value } : x)))} placeholder="Line text" />
                <label className="flex shrink-0 items-center gap-1.5 text-xs text-white/70">
                  <input type="checkbox" checked={line.highlight} onChange={(e) => setLines(lines.map((x, j) => (j === i ? { ...x, highlight: e.target.checked } : x)))} className="h-4 w-4 accent-brand-500" />
                  Highlight
                </label>
                <button type="button" aria-label="Move up" onClick={() => moveLine(i, -1)} disabled={i === 0} className="rounded-lg p-1.5 text-white/55 hover:bg-white/10 hover:text-white disabled:opacity-25"><ArrowUp size={14} /></button>
                <button type="button" aria-label="Move down" onClick={() => moveLine(i, 1)} disabled={i === lines.length - 1} className="rounded-lg p-1.5 text-white/55 hover:bg-white/10 hover:text-white disabled:opacity-25"><ArrowDown size={14} /></button>
                <button type="button" aria-label="Remove" onClick={() => setLines(lines.filter((_, j) => j !== i))} className="rounded-lg p-1.5 text-white/55 hover:bg-red-500/10 hover:text-red-200"><Trash2 size={14} /></button>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-white/40">Tick &ldquo;Highlight&rdquo; to show a line in the brand purple.</p>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-ink-900 p-4 sm:p-5">
          <Area label="Intro paragraph" value={data.description} onChange={(v) => setData({ ...data, description: v })} rows={4} />
        </div>

        {/* Figures */}
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-lg font-semibold text-white">Figures</h2>
          <AddButton onClick={() => setMetrics([...metrics, { value: '', label: '' }])}>Add figure</AddButton>
        </div>
        <div className="space-y-3">
          {metrics.map((m, i) => (
            <Block key={i} title={m.value || `Figure ${i + 1}`} onRemove={() => setMetrics(metrics.filter((_, j) => j !== i))}>
              <div className="grid gap-3 sm:grid-cols-2">
                <Text label="Value" value={m.value} onChange={(v) => setMetrics(metrics.map((x, j) => (j === i ? { ...x, value: v } : x)))} placeholder="CEHv11" />
                <Text label="Label" value={m.label} onChange={(v) => setMetrics(metrics.map((x, j) => (j === i ? { ...x, label: v } : x)))} placeholder="Certified ethical hacker" />
              </div>
            </Block>
          ))}
        </div>
      </div>

      <SaveBar dirty={dirty} saving={saving} saved={saved} error={error} onSave={save} onReset={reset} />
    </div>
  );
}
