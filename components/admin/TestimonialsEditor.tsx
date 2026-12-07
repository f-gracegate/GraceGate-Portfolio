'use client';

import type { SupabaseClient } from '@supabase/supabase-js';
import type { TestimonialItem, TestimonialsContent } from '@/lib/siteContentShared';
import { AddButton, Area, Block, SaveBar, Text, fieldCls, labelCls, useSection } from './contentFields';

export default function TestimonialsEditor({ supabase }: { supabase: SupabaseClient }) {
  const { data, setData, loading, error, saving, saved, dirty, save, reset } = useSection<TestimonialsContent>(supabase, 'testimonials');

  if (loading) return <p className="text-sm text-white/70">Loading…</p>;
  if (!data) return <p className="text-sm text-white/70">No data to edit.</p>;

  const items = data.items ?? [];
  const setItems = (next: TestimonialItem[]) => setData({ ...data, items: next });
  const update = (i: number, patch: Partial<TestimonialItem>) => setItems(items.map((x, j) => (j === i ? { ...x, ...patch } : x)));
  const move = (i: number, d: -1 | 1) => {
    const j = i + d;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    [next[i], next[j]] = [next[j], next[i]];
    setItems(next);
  };
  const initialsFrom = (name: string) =>
    name.trim().split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase() ?? '').join('') || '—';

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold sm:text-3xl">Testimonials</h1>
      <p className="mt-1 text-sm text-white/72">Quotes from people you&rsquo;ve worked with. Add only real ones.</p>

      <div className="mt-5 rounded-2xl border border-white/[0.08] bg-ink-900 p-4 sm:p-5">
        <label className="flex items-center gap-3 text-sm text-white/80">
          <input type="checkbox" checked={data.visible} onChange={(e) => setData({ ...data, visible: e.target.checked })} className="h-4 w-4 accent-brand-500" />
          Show the testimonials section on the site
        </label>
        <p className="mt-2 text-xs text-white/45">
          {data.visible
            ? items.length === 0
              ? 'The section is on, but it stays hidden until you add at least one testimonial.'
              : 'The section is live on the home page.'
            : 'The section is hidden. Turn it on once you have a testimonial to show.'}
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <h2 className="font-display text-lg font-semibold text-white">{items.length} testimonial{items.length === 1 ? '' : 's'}</h2>
        <AddButton onClick={() => setItems([...items, { id: `t_${crypto.randomUUID().slice(0, 8)}`, rating: 5, text: '', author: '', role: '', initials: '' }])}>Add testimonial</AddButton>
      </div>

      <div className="mt-4 space-y-3">
        {items.map((t, i) => (
          <Block
            key={t.id}
            title={t.author || `Testimonial ${i + 1}`}
            onUp={() => move(i, -1)}
            onDown={() => move(i, 1)}
            upDisabled={i === 0}
            downDisabled={i === items.length - 1}
            onRemove={() => setItems(items.filter((_, j) => j !== i))}
          >
            <Area label="Quote" value={t.text} onChange={(v) => update(i, { text: v })} rows={3} />
            <div className="grid gap-3 sm:grid-cols-2">
              <Text label="Name" value={t.author} onChange={(v) => update(i, { author: v, initials: t.initials || initialsFrom(v) })} />
              <Text label="Role / company" value={t.role} onChange={(v) => update(i, { role: v })} />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelCls}>Rating</label>
                <select className={fieldCls} value={t.rating} onChange={(e) => update(i, { rating: Number(e.target.value) })}>
                  {[5, 4, 3, 2, 1].map((r) => <option key={r} value={r} className="bg-ink-900">{r} star{r === 1 ? '' : 's'}</option>)}
                </select>
              </div>
              <Text label="Initials (shown in the avatar)" value={t.initials} onChange={(v) => update(i, { initials: v.toUpperCase().slice(0, 2) })} placeholder="KO" />
            </div>
          </Block>
        ))}
        {items.length === 0 && (
          <p className="rounded-2xl border border-dashed border-white/10 px-6 py-12 text-center text-sm text-white/70">No testimonials yet. Use &ldquo;Add testimonial&rdquo; to add one.</p>
        )}
      </div>

      <SaveBar dirty={dirty} saving={saving} saved={saved} error={error} onSave={save} onReset={reset} />
    </div>
  );
}
