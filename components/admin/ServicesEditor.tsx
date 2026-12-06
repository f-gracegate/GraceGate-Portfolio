'use client';

import type { SupabaseClient } from '@supabase/supabase-js';
import type { ServiceItem } from '@/lib/siteContentShared';
import { SERVICE_ICON_NAMES } from '@/lib/siteContentShared';
import { AddButton, Area, Block, SaveBar, StringList, Text, fieldCls, labelCls, useSection } from './contentFields';

type Data = { items: ServiceItem[] };

export default function ServicesEditor({ supabase }: { supabase: SupabaseClient }) {
  const { data, setData, loading, error, saving, saved, dirty, save, reset } = useSection<Data>(supabase, 'services');

  if (loading) return <p className="text-sm text-white/55">Loading…</p>;
  if (!data) return <p className="text-sm text-white/55">No data to edit.</p>;

  const items = data.items ?? [];
  const setItems = (next: ServiceItem[]) => setData({ items: next });
  const update = (i: number, patch: Partial<ServiceItem>) =>
    setItems(items.map((s, j) => (j === i ? { ...s, ...patch } : s)));
  const move = (i: number, d: -1 | 1) => {
    const j = i + d;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    [next[i], next[j]] = [next[j], next[i]];
    setItems(next);
  };
  const add = () =>
    setItems([
      ...items,
      { id: `s_${crypto.randomUUID().slice(0, 8)}`, title: '', iconName: 'Palette', description: '', features: [] },
    ]);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-semibold sm:text-3xl">Services</h1>
          <p className="mt-1 text-sm text-white/60">{items.length} services shown in the &ldquo;What I can do for you&rdquo; section.</p>
        </div>
        <AddButton onClick={add}>Add service</AddButton>
      </div>

      <div className="mt-6 space-y-3">
        {items.map((s, i) => (
          <Block
            key={s.id}
            title={s.title || `Service ${i + 1}`}
            onUp={() => move(i, -1)}
            onDown={() => move(i, 1)}
            upDisabled={i === 0}
            downDisabled={i === items.length - 1}
            onRemove={() => setItems(items.filter((_, j) => j !== i))}
          >
            <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
              <Text label="Title" value={s.title} onChange={(v) => update(i, { title: v })} />
              <div>
                <label className={labelCls}>Icon</label>
                <select className={fieldCls} value={s.iconName} onChange={(e) => update(i, { iconName: e.target.value })}>
                  {SERVICE_ICON_NAMES.map((n) => (
                    <option key={n} value={n} className="bg-ink-900">{n}</option>
                  ))}
                </select>
              </div>
            </div>
            <Area label="Description" value={s.description} onChange={(v) => update(i, { description: v })} />
            <StringList
              label="Features"
              items={s.features ?? []}
              onChange={(v) => update(i, { features: v })}
              placeholder="A short feature line"
              addLabel="Add feature"
            />
          </Block>
        ))}
        {items.length === 0 && <p className="rounded-2xl border border-dashed border-white/10 px-6 py-12 text-center text-sm text-white/55">No services. Use &ldquo;Add service&rdquo; to create one.</p>}
      </div>

      <SaveBar dirty={dirty} saving={saving} saved={saved} error={error} onSave={save} onReset={reset} />
    </div>
  );
}
