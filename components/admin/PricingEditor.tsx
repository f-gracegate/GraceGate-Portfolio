'use client';

import { useState } from 'react';
import type { SupabaseClient } from '@supabase/supabase-js';
import { Plus, Trash2 } from 'lucide-react';
import type { PricingCard, PricingContent, PricingExtra, PricingPackage } from '@/lib/siteContentShared';
import { AddButton, Block, SaveBar, StringList, Text, fieldCls, labelCls, useSection } from './contentFields';

export default function PricingEditor({ supabase }: { supabase: SupabaseClient }) {
  const { data, setData, loading, error, saving, saved, dirty, save, reset } = useSection<PricingContent>(supabase, 'pricing');
  const [active, setActive] = useState(0);

  if (loading) return <p className="text-sm text-white/70">Loading…</p>;
  if (!data) return <p className="text-sm text-white/70">No data to edit.</p>;

  const tiers = data.tiers ?? [];
  const cards = data.cards ?? [];
  const ci = Math.min(active, Math.max(0, cards.length - 1));
  const card: PricingCard | undefined = cards[ci];

  const setCards = (next: PricingCard[]) => setData({ ...data, cards: next });

  // Changing the tier columns pads/truncates every package's price row to match.
  const setTiers = (next: string[]) => {
    const n = next.length;
    const fixed = cards.map((c) => ({
      ...c,
      packages: c.packages.map((p) => {
        const prices = [...p.prices];
        while (prices.length < n) prices.push('');
        return { ...p, prices: prices.slice(0, n) };
      }),
    }));
    setData({ tiers: next, cards: fixed });
  };

  const updateCard = (patch: Partial<PricingCard>) => setCards(cards.map((c, j) => (j === ci ? { ...c, ...patch } : c)));

  const addCard = () => {
    setCards([
      ...cards,
      {
        id: `c_${crypto.randomUUID().slice(0, 8)}`,
        label: 'New tab',
        service: '',
        packages: [{ name: '', detail: '', prices: tiers.map(() => '') }],
        extras: [],
        terms: [],
      },
    ]);
    setActive(cards.length);
  };

  const removeCard = () => {
    if (!window.confirm(`Remove the “${card?.label || 'this'}” price tab?`)) return;
    setCards(cards.filter((_, j) => j !== ci));
    setActive(0);
  };

  const setPackages = (next: PricingPackage[]) => updateCard({ packages: next });
  const setExtras = (next: PricingExtra[]) => updateCard({ extras: next });

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-semibold sm:text-3xl">Pricing</h1>
          <p className="mt-1 text-sm text-white/72">Rate cards shown in the Pricing section. Each tab is one price list.</p>
        </div>
        <AddButton onClick={addCard}>Add price tab</AddButton>
      </div>

      {/* Tier columns */}
      <div className="mt-6 rounded-2xl border border-white/[0.08] bg-ink-900 p-4 sm:p-5">
        <StringList
          label="Columns (client types)"
          items={tiers}
          onChange={setTiers}
          placeholder="e.g. Individuals"
          addLabel="Add column"
        />
      </div>

      {/* Card tabs */}
      {cards.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-1.5">
          {cards.map((c, j) => (
            <button
              key={c.id}
              onClick={() => setActive(j)}
              aria-pressed={j === ci}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${j === ci ? 'border-brand-400 bg-brand-500/20 text-white' : 'border-white/10 text-white/65 hover:border-white/25'}`}
            >
              {c.label || `Tab ${j + 1}`}
            </button>
          ))}
        </div>
      )}

      {card && (
        <div className="mt-5 space-y-5">
          <div className="rounded-2xl border border-white/[0.08] bg-ink-900 p-4 sm:p-5">
            <div className="grid gap-3 sm:grid-cols-2">
              <Text label="Tab label" value={card.label} onChange={(v) => updateCard({ label: v })} placeholder="Websites" />
              <Text label="Service (pre-fills the quote form)" value={card.service} onChange={(v) => updateCard({ service: v })} placeholder="Website Development" />
            </div>
            <div className="mt-4 flex justify-end">
              <button type="button" onClick={removeCard} className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-white/70 hover:bg-red-500/10 hover:text-red-200">
                <Trash2 size={13} /> Remove this tab
              </button>
            </div>
          </div>

          {/* Packages */}
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-lg font-semibold text-white">Packages</h2>
            <AddButton onClick={() => setPackages([...card.packages, { name: '', detail: '', prices: tiers.map(() => '') }])}>Add package</AddButton>
          </div>
          <div className="space-y-3">
            {card.packages.map((p, pi) => {
              const updatePkg = (patch: Partial<PricingPackage>) => setPackages(card.packages.map((x, j) => (j === pi ? { ...x, ...patch } : x)));
              const movePkg = (d: -1 | 1) => {
                const j = pi + d;
                if (j < 0 || j >= card.packages.length) return;
                const next = [...card.packages];
                [next[pi], next[j]] = [next[j], next[pi]];
                setPackages(next);
              };
              const setPrice = (ti: number, v: string) => {
                const prices = [...p.prices];
                while (prices.length < tiers.length) prices.push('');
                prices[ti] = v;
                updatePkg({ prices });
              };
              return (
                <Block
                  key={pi}
                  title={p.name || `Package ${pi + 1}`}
                  onUp={() => movePkg(-1)}
                  onDown={() => movePkg(1)}
                  upDisabled={pi === 0}
                  downDisabled={pi === card.packages.length - 1}
                  onRemove={() => setPackages(card.packages.filter((_, j) => j !== pi))}
                >
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Text label="Name" value={p.name} onChange={(v) => updatePkg({ name: v })} />
                    <Text label="Detail" value={p.detail} onChange={(v) => updatePkg({ detail: v })} />
                  </div>
                  <div>
                    <label className={labelCls}>Price per column</label>
                    <div className="grid gap-2 sm:grid-cols-3">
                      {tiers.map((t, ti) => (
                        <div key={ti}>
                          <span className="mb-1 block text-xs text-white/45">{t || `Column ${ti + 1}`}</span>
                          <input className={fieldCls} value={p.prices[ti] ?? ''} onChange={(e) => setPrice(ti, e.target.value)} placeholder="GHS 0 or Quote" />
                        </div>
                      ))}
                    </div>
                  </div>
                </Block>
              );
            })}
          </div>

          {/* Extra boxes */}
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-lg font-semibold text-white">Extra boxes</h2>
            <AddButton onClick={() => setExtras([...card.extras, { title: '', items: [] }])}>Add box</AddButton>
          </div>
          <div className="space-y-3">
            {card.extras.map((box, bi) => {
              const updateBox = (patch: Partial<PricingExtra>) => setExtras(card.extras.map((x, j) => (j === bi ? { ...x, ...patch } : x)));
              const setItem = (ii: number, which: 0 | 1, v: string) =>
                updateBox({ items: box.items.map((it, j) => (j === ii ? ((which === 0 ? [v, it[1]] : [it[0], v]) as [string, string]) : it)) });
              return (
                <Block key={bi} title={box.title || `Box ${bi + 1}`} onRemove={() => setExtras(card.extras.filter((_, j) => j !== bi))}>
                  <Text label="Box title" value={box.title} onChange={(v) => updateBox({ title: v })} placeholder="Add-ons" />
                  <div>
                    <label className={labelCls}>Rows (label and value)</label>
                    <ul className="space-y-2">
                      {box.items.map((it, ii) => (
                        <li key={ii} className="flex items-center gap-1.5">
                          <input className={fieldCls} value={it[0]} onChange={(e) => setItem(ii, 0, e.target.value)} placeholder="Label" />
                          <input className={fieldCls} value={it[1]} onChange={(e) => setItem(ii, 1, e.target.value)} placeholder="Value" />
                          <button type="button" aria-label="Remove row" onClick={() => updateBox({ items: box.items.filter((_, j) => j !== ii) })} className="shrink-0 rounded-lg p-1.5 text-white/70 hover:bg-red-500/10 hover:text-red-200">
                            <Trash2 size={14} />
                          </button>
                        </li>
                      ))}
                    </ul>
                    <button type="button" onClick={() => updateBox({ items: [...box.items, ['', '']] })} className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-xs font-medium text-white/70 hover:border-white/25">
                      <Plus size={13} /> Add row
                    </button>
                  </div>
                </Block>
              );
            })}
          </div>

          {/* Terms */}
          <div className="rounded-2xl border border-white/[0.08] bg-ink-900 p-4 sm:p-5">
            <StringList label="Terms (shown under the table)" items={card.terms ?? []} onChange={(v) => updateCard({ terms: v })} placeholder="e.g. 50% deposit to start" addLabel="Add term" />
          </div>
        </div>
      )}

      <SaveBar dirty={dirty} saving={saving} saved={saved} error={error} onSave={save} onReset={reset} />
    </div>
  );
}
