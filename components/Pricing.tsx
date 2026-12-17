'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import type { PricingContent } from '@/lib/siteContentShared';
import { ECOMMERCE_BREAKDOWN } from '@/lib/data';
import { useContact } from './Providers';
import { EASE, SectionHeading } from './ui/motion';

export default function Pricing({ pricing }: { pricing: PricingContent }) {
  const { openContact } = useContact();
  const { tiers, cards } = pricing;
  const [tab, setTab] = useState(cards[0]?.id ?? '');
  const [showBreakdown, setShowBreakdown] = useState(false);
  const card = cards.find((c) => c.id === tab) ?? cards[0];
  if (!card) return null;

  return (
    <section id="pricing" className="relative scroll-mt-24 py-20 sm:py-28">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            align="left"
            index="06"
            eyebrow="Pricing"
            title="Rate card 2026."
            highlight={['2026.']}
            description="Starting prices in Ghana cedis (GHS). I quote and invoice in USD for international clients on request. The final figure depends on project size and timeline."
          />
          <div role="tablist" aria-label="Price list" className="flex w-fit gap-1 rounded-full border border-white/10 p-1">
            {cards.map((c) => (
              <button
                key={c.id}
                role="tab"
                aria-selected={tab === c.id}
                onClick={() => setTab(c.id)}
                className={`rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                  tab === c.id ? 'bg-white text-ink-950' : 'text-white/72 hover:text-white'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="mt-12"
          >
            {/* Desktop / tablet: table */}
            <div className="hidden overflow-hidden rounded-3xl border border-white/[0.08] md:block">
              <table className="w-full text-left">
                <caption className="sr-only">{card.label} prices by client type</caption>
                <thead>
                  <tr className="border-b border-white/[0.08] bg-white/[0.03] text-sm text-white/65">
                    <th scope="col" className="px-6 py-4 font-medium">Package</th>
                    {tiers.map((t) => (
                      <th key={t} scope="col" className="px-6 py-4 text-right font-medium">
                        {t}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {card.packages.map((p) => (
                    <tr key={p.name} className="border-b border-white/[0.06] last:border-0 transition-colors hover:bg-white/[0.02]">
                      <th scope="row" className="px-6 py-5 font-normal">
                        <span className="block font-display text-lg font-semibold text-white">{p.name}</span>
                        <span className="mt-0.5 block text-sm text-white/70">{p.detail}</span>
                      </th>
                      {p.prices.map((price, i) => (
                        <td
                          key={i}
                          className={`px-6 py-5 text-right font-display text-lg font-semibold tabular-nums ${
                            i === tiers.length - 1 ? 'text-brand-300' : 'text-white'
                          } ${price === 'Quote' ? 'text-base font-medium text-brand-300' : ''}`}
                        >
                          {price}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Phones: one card per package */}
            <ul className="space-y-3 md:hidden">
              {card.packages.map((p) => (
                <li key={p.name} className="rounded-2xl border border-white/[0.08] p-5">
                  <p className="font-display text-lg font-semibold text-white">{p.name}</p>
                  <p className="mt-0.5 text-sm text-white/70">{p.detail}</p>
                  <dl className="mt-4 space-y-2 border-t border-white/[0.06] pt-4 text-sm">
                    {tiers.map((t, i) => (
                      <div key={t} className="flex items-baseline justify-between">
                        <dt className="text-white/65">{t}</dt>
                        <dd className={`font-display font-semibold tabular-nums ${i === tiers.length - 1 ? 'text-brand-300' : 'text-white'}`}>
                          {p.prices[i] ?? '—'}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </li>
              ))}
            </ul>

            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {card.extras.map((box) => (
                <div key={box.title} className="rounded-3xl border border-white/[0.08] p-6">
                  <h3 className="font-display text-base font-semibold text-white">{box.title}</h3>
                  <dl className="mt-4 space-y-3 text-sm">
                    {box.items.map(([k, v]) => (
                      <div key={k} className="flex items-baseline justify-between gap-4">
                        <dt className="text-white/72">{k}</dt>
                        <dd className="shrink-0 font-semibold tabular-nums text-white">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>

            {card.id === 'websites' && (
              <div className="mt-5 overflow-hidden rounded-3xl border border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => setShowBreakdown((v) => !v)}
                  aria-expanded={showBreakdown}
                  className="flex w-full items-center justify-between gap-4 p-6 text-left transition-colors hover:bg-white/[0.02]"
                >
                  <span>
                    <span className="font-display text-base font-semibold text-white">{ECOMMERCE_BREAKDOWN.title}</span>
                    <span className="mt-1 block text-sm text-white/65">See exactly where your budget goes on a full online store.</span>
                  </span>
                  <ChevronDown size={18} aria-hidden className={`shrink-0 text-white/60 transition-transform duration-300 ${showBreakdown ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence initial={false}>
                  {showBreakdown && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-white/[0.08] p-6">
                        <p className="max-w-2xl text-sm leading-relaxed text-white/70">{ECOMMERCE_BREAKDOWN.intro}</p>
                        <ol className="mt-6 space-y-5">
                          {ECOMMERCE_BREAKDOWN.items.map((it, i) => {
                            const pct = Math.round((it.cost / ECOMMERCE_BREAKDOWN.total) * 100);
                            return (
                              <li key={it.name}>
                                <div className="flex items-baseline justify-between gap-4">
                                  <span className="font-medium text-white">
                                    <span className="mr-2 font-mono text-xs text-brand-300">{String(i + 1).padStart(2, '0')}</span>
                                    {it.name}
                                  </span>
                                  <span className="shrink-0 font-display font-semibold tabular-nums text-white">
                                    {ECOMMERCE_BREAKDOWN.currency} {it.cost.toLocaleString()}
                                  </span>
                                </div>
                                <div aria-hidden className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                                  <div className="h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-700" style={{ width: `${pct}%` }} />
                                </div>
                                <p className="mt-2 text-sm leading-relaxed text-white/65">{it.covers}</p>
                              </li>
                            );
                          })}
                        </ol>
                        <div className="mt-6 flex items-baseline justify-between gap-4 border-t border-white/[0.08] pt-4">
                          <span className="font-display text-base font-semibold text-white">Total</span>
                          <span className="font-display text-lg font-semibold tabular-nums text-white">
                            {ECOMMERCE_BREAKDOWN.currency} {ECOMMERCE_BREAKDOWN.total.toLocaleString()}
                          </span>
                        </div>
                        <p className="mt-4 text-xs leading-relaxed text-white/60">{ECOMMERCE_BREAKDOWN.note}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-white/65">{card.terms.join(' · ')}</p>
              <button
                onClick={() => openContact(card.service)}
                className="group inline-flex w-fit items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-500"
              >
                Get a free quote
                <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
