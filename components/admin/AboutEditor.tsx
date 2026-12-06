'use client';

import type { SupabaseClient } from '@supabase/supabase-js';
import type { AboutContent, AboutFact, AboutStat } from '@/lib/siteContentShared';
import { ABOUT_ICON_NAMES } from '@/lib/siteContentShared';
import { AddButton, Area, Block, SaveBar, Text, fieldCls, labelCls, useSection } from './contentFields';

export default function AboutEditor({ supabase }: { supabase: SupabaseClient }) {
  const { data, setData, loading, error, saving, saved, dirty, save, reset } = useSection<AboutContent>(supabase, 'about');

  if (loading) return <p className="text-sm text-white/55">Loading…</p>;
  if (!data) return <p className="text-sm text-white/55">No data to edit.</p>;

  const facts = data.facts ?? [];
  const stats = data.stats ?? [];
  const setFacts = (next: AboutFact[]) => setData({ ...data, facts: next });
  const setStats = (next: AboutStat[]) => setData({ ...data, stats: next });
  const moveFact = (i: number, d: -1 | 1) => {
    const j = i + d;
    if (j < 0 || j >= facts.length) return;
    const next = [...facts];
    [next[i], next[j]] = [next[j], next[i]];
    setFacts(next);
  };

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold sm:text-3xl">About</h1>
      <p className="mt-1 text-sm text-white/60">The About heading and intro, the three fact cards, and the number tiles beside them.</p>

      <div className="mt-6 space-y-4">
        <div className="rounded-2xl border border-white/[0.08] bg-ink-900 p-4 sm:p-5 space-y-3">
          <Text label="Heading" value={data.title} onChange={(v) => setData({ ...data, title: v })} />
          <Text
            label="Highlighted words"
            value={(data.highlight ?? []).join(', ')}
            onChange={(v) => setData({ ...data, highlight: v.split(',').map((x) => x.trim()).filter(Boolean) })}
            placeholder="secure"
          />
          <p className="-mt-1 text-xs text-white/40">Comma-separated words from the heading to show in brand purple.</p>
          <Area label="Intro paragraph" value={data.description} onChange={(v) => setData({ ...data, description: v })} rows={5} />
        </div>

        {/* Fact cards */}
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-lg font-semibold text-white">Fact cards</h2>
          <AddButton onClick={() => setFacts([...facts, { iconName: 'ShieldCheck', title: '', text: '' }])}>Add card</AddButton>
        </div>
        <div className="space-y-3">
          {facts.map((f, i) => (
            <Block
              key={i}
              title={f.title || `Card ${i + 1}`}
              onUp={() => moveFact(i, -1)}
              onDown={() => moveFact(i, 1)}
              upDisabled={i === 0}
              downDisabled={i === facts.length - 1}
              onRemove={() => setFacts(facts.filter((_, j) => j !== i))}
            >
              <div className="grid gap-3 sm:grid-cols-[auto_1fr]">
                <div>
                  <label className={labelCls}>Icon</label>
                  <select className={fieldCls} value={f.iconName} onChange={(e) => setFacts(facts.map((x, j) => (j === i ? { ...x, iconName: e.target.value } : x)))}>
                    {ABOUT_ICON_NAMES.map((n) => <option key={n} value={n} className="bg-ink-900">{n}</option>)}
                  </select>
                </div>
                <Text label="Title" value={f.title} onChange={(v) => setFacts(facts.map((x, j) => (j === i ? { ...x, title: v } : x)))} />
              </div>
              <Text label="Subtitle" value={f.text} onChange={(v) => setFacts(facts.map((x, j) => (j === i ? { ...x, text: v } : x)))} />
            </Block>
          ))}
        </div>

        {/* Number tiles */}
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-lg font-semibold text-white">Number tiles</h2>
          <AddButton onClick={() => setStats([...stats, { label: '', value: 0, suffix: '' }])}>Add tile</AddButton>
        </div>
        <div className="space-y-3">
          {stats.map((s, i) => {
            const auto = s.label === 'Portfolio pieces';
            return (
              <Block key={i} title={s.label || `Tile ${i + 1}`} onRemove={() => setStats(stats.filter((_, j) => j !== i))}>
                <div className="grid gap-3 sm:grid-cols-3">
                  <Text label="Label" value={s.label} onChange={(v) => setStats(stats.map((x, j) => (j === i ? { ...x, label: v } : x)))} />
                  <div>
                    <label className={labelCls}>Number</label>
                    <input
                      type="number"
                      className={fieldCls}
                      value={s.value}
                      disabled={auto}
                      onChange={(e) => setStats(stats.map((x, j) => (j === i ? { ...x, value: Number(e.target.value) || 0 } : x)))}
                    />
                  </div>
                  <Text label="Suffix" value={s.suffix} onChange={(v) => setStats(stats.map((x, j) => (j === i ? { ...x, suffix: v } : x)))} placeholder="+" />
                </div>
                {auto && <p className="text-xs text-white/40">This tile counts your published portfolio items automatically.</p>}
              </Block>
            );
          })}
        </div>
      </div>

      <SaveBar dirty={dirty} saving={saving} saved={saved} error={error} onSave={save} onReset={reset} />
    </div>
  );
}
