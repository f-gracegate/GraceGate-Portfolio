'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, ChevronDown, MessageCircle } from 'lucide-react';
import type { PricingContent } from '@/lib/siteContentShared';
import { ECOMMERCE_BREAKDOWN, ECOMMERCE_TIERS } from '@/lib/data';
import { whatsappLink, composePackageMessage } from '@/lib/whatsapp';
import { useContact } from './Providers';
import { EASE, SectionHeading } from './ui/motion';

export default function Pricing({ pricing }: { pricing: PricingContent }) {
  const { openContact } = useContact();
  const { tiers, cards } = pricing;
  const [tab, setTab] = useState(cards[0]?.id ?? '');
  // Two independent disclosures can appear on the same (Websites) tab, so they
  // need separate state; both collapse when the tab changes.
  const [showBudget, setShowBudget] = useState(false);
  const [showEcom, setShowEcom] = useState(false);
  const selectTab = (id: string) => {
    setTab(id);
    setShowBudget(false);
    setShowEcom(false);
  };
  const card = cards.find((c) => c.id === tab) ?? cards[0];
  if (!card) return null;
  // E-commerce has its own dedicated block below the table, so keep it out of
  // the client-type table on the Websites tab.
  const tablePackages = card.id === 'websites' ? card.packages.filter((p) => !/e-commerce/i.test(p.name)) : card.packages;
  const bd = card.breakdown;

  return (
    <section id="pricing" className="relative scroll-mt-24 py-20 sm:py-28">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-contrast/10 to-transparent" />
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            align="left"
            index="05"
            eyebrow="Pricing"
            title="Rate card 2026."
            highlight={['2026.']}
            description="Starting prices in Ghana cedis (GHS). I quote and invoice in USD for international clients on request. The final figure depends on project size and timeline."
          />
          <div role="tablist" aria-label="Price list" className="flex w-fit gap-1 rounded-full border border-contrast/10 p-1">
            {cards.map((c) => (
              <button
                key={c.id}
                role="tab"
                aria-selected={tab === c.id}
                onClick={() => selectTab(c.id)}
                className={`rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                  tab === c.id ? 'bg-fg text-bg' : 'text-fg/72 hover:text-fg'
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
            {card.blurb && (
              <p className="mb-8 max-w-3xl text-sm leading-relaxed text-fg/70 sm:text-base">{card.blurb}</p>
            )}

            {/* Desktop / tablet: table */}
            <div className="hidden overflow-hidden rounded-3xl border border-contrast/[0.08] md:block">
              <table className="w-full text-left">
                <caption className="sr-only">{card.label} prices by client type</caption>
                <thead>
                  <tr className="border-b border-contrast/[0.08] bg-contrast/[0.03] text-sm text-fg/65">
                    <th scope="col" className="px-6 py-4 font-medium">Package</th>
                    {tiers.map((t) => (
                      <th key={t} scope="col" className="px-6 py-4 text-right font-medium">
                        {t}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tablePackages.map((p) => (
                    <tr key={p.name} className="border-b border-contrast/[0.06] last:border-0 transition-colors hover:bg-contrast/[0.02]">
                      <th scope="row" className="px-6 py-5 font-normal">
                        <span className="block font-display text-lg font-semibold text-fg">{p.name}</span>
                        <span className="mt-0.5 block text-sm text-fg/70">{p.detail}</span>
                      </th>
                      {tiers.map((_, i) => {
                        const price = p.prices[i] ?? '—';
                        return (
                          <td
                            key={i}
                            className={`px-6 py-5 text-right font-display text-lg font-semibold tabular-nums ${
                              i === tiers.length - 1 ? 'text-accent-weak' : 'text-fg'
                            } ${price === 'Quote' ? 'text-base font-medium text-accent-weak' : ''}`}
                          >
                            {price}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Phones: one card per package */}
            <ul className="space-y-3 md:hidden">
              {tablePackages.map((p) => (
                <li key={p.name} className="rounded-2xl border border-contrast/[0.08] p-5">
                  <p className="font-display text-lg font-semibold text-fg">{p.name}</p>
                  <p className="mt-0.5 text-sm text-fg/70">{p.detail}</p>
                  <dl className="mt-4 space-y-2 border-t border-contrast/[0.06] pt-4 text-sm">
                    {tiers.map((t, i) => (
                      <div key={t} className="flex items-baseline justify-between">
                        <dt className="text-fg/65">{t}</dt>
                        <dd className={`font-display font-semibold tabular-nums ${i === tiers.length - 1 ? 'text-accent-weak' : 'text-fg'}`}>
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
                <div key={box.title} className="rounded-3xl border border-contrast/[0.08] p-6">
                  <h3 className="font-display text-base font-semibold text-fg">{box.title}</h3>
                  <dl className="mt-4 space-y-3 text-sm">
                    {box.items.map(([k, v]) => (
                      <div key={k} className="flex items-baseline justify-between gap-4">
                        <dt className="text-fg/72">{k}</dt>
                        <dd className="shrink-0 font-semibold tabular-nums text-fg">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>

            {bd && (
              <div className="mt-5 overflow-hidden rounded-3xl border border-contrast/[0.08]">
                <button
                  type="button"
                  onClick={() => setShowBudget((v) => !v)}
                  aria-expanded={showBudget}
                  className="flex w-full items-center justify-between gap-4 p-6 text-left transition-colors hover:bg-contrast/[0.02]"
                >
                  <span>
                    <span className="font-display text-base font-semibold text-fg">Where your budget goes</span>
                    <span className="mt-1 block text-sm text-fg/65">A plain-English breakdown of a {card.label} project, step by step.</span>
                  </span>
                  <ChevronDown size={18} aria-hidden className={`shrink-0 text-fg/60 transition-transform duration-300 ${showBudget ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence initial={false}>
                  {showBudget && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-contrast/[0.08] p-6">
                        <p className="max-w-2xl text-sm leading-relaxed text-fg/70">{bd.intro}</p>
                        <ol className="mt-6 space-y-5">
                          {bd.items.map((it, i) => {
                            const pct = Math.round((it.cost / bd.total) * 100);
                            return (
                              <li key={it.name}>
                                <div className="flex items-baseline justify-between gap-4">
                                  <span className="font-medium text-fg">
                                    <span className="mr-2 font-mono text-xs text-accent-weak">{String(i + 1).padStart(2, '0')}</span>
                                    {it.name}
                                  </span>
                                  <span className="shrink-0 font-display font-semibold tabular-nums text-fg">
                                    {bd.currency} {it.cost.toLocaleString()}
                                  </span>
                                </div>
                                <div aria-hidden className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-contrast/[0.06]">
                                  <div className="h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-700" style={{ width: `${pct}%` }} />
                                </div>
                                <p className="mt-2 text-sm leading-relaxed text-fg/65">{it.covers}</p>
                              </li>
                            );
                          })}
                        </ol>
                        <div className="mt-6 flex items-baseline justify-between gap-4 border-t border-contrast/[0.08] pt-4">
                          <span className="font-display text-base font-semibold text-fg">Total</span>
                          <span className="font-display text-lg font-semibold tabular-nums text-fg">
                            {bd.currency} {bd.total.toLocaleString()}
                          </span>
                        </div>
                        {bd.note && <p className="mt-4 max-w-3xl text-xs leading-relaxed text-fg/60">{bd.note}</p>}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            {card.id === 'websites' && (
              <div className="mt-10">
                <h3 className="font-display text-xl font-semibold text-fg sm:text-2xl">{ECOMMERCE_TIERS.heading}</h3>
                <p className="mt-1 max-w-xl text-sm text-fg/65">{ECOMMERCE_TIERS.subtitle}</p>
                <div className="mt-6 grid gap-5 sm:grid-cols-3">
                  {ECOMMERCE_TIERS.packages.map((pkg) => (
                    <div
                      key={pkg.name}
                      className={`relative flex flex-col rounded-3xl border p-6 ${
                        pkg.popular ? 'border-brand-500/60 bg-brand-500/[0.06]' : 'border-contrast/[0.08]'
                      }`}
                    >
                      {pkg.popular && (
                        <span className="absolute -top-3 left-6 rounded-full bg-gradient-to-r from-brand-500 to-brand-700 px-3 py-1 text-[11px] font-semibold text-white">
                          Most popular
                        </span>
                      )}
                      <h4 className="font-display text-lg font-semibold text-fg">{pkg.name}</h4>
                      <p className="mt-2 font-display text-2xl font-semibold tabular-nums text-fg">{pkg.price}</p>
                      <ul className="mt-4 flex-1 space-y-2.5 text-sm text-fg/72">
                        {pkg.features.map((f) => (
                          <li key={f} className="flex gap-2.5">
                            <Check size={16} className="mt-0.5 shrink-0 text-accent-weak" aria-hidden />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                      <a
                        href={whatsappLink(composePackageMessage({ service: card.service, packageName: pkg.name, price: pkg.price }))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors ${
                          pkg.popular
                            ? 'bg-brand-600 text-white hover:bg-brand-500'
                            : 'border border-contrast/15 text-fg hover:bg-contrast/[0.06]'
                        }`}
                      >
                        <MessageCircle size={15} />
                        Order on WhatsApp
                      </a>
                    </div>
                  ))}
                </div>
                <p className="mt-5 text-sm text-fg/65">{ECOMMERCE_TIERS.payment}</p>
                <p className="mt-2 max-w-3xl text-xs leading-relaxed text-fg/60">{ECOMMERCE_TIERS.note}</p>
              </div>
            )}

            {card.id === 'websites' && (
              <div className="mt-5 overflow-hidden rounded-3xl border border-contrast/[0.08]">
                <button
                  type="button"
                  onClick={() => setShowEcom((v) => !v)}
                  aria-expanded={showEcom}
                  className="flex w-full items-center justify-between gap-4 p-6 text-left transition-colors hover:bg-contrast/[0.02]"
                >
                  <span>
                    <span className="font-display text-base font-semibold text-fg">{ECOMMERCE_BREAKDOWN.title}</span>
                    <span className="mt-1 block text-sm text-fg/65">See exactly where your budget goes on a full online store.</span>
                  </span>
                  <ChevronDown size={18} aria-hidden className={`shrink-0 text-fg/60 transition-transform duration-300 ${showEcom ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence initial={false}>
                  {showEcom && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-contrast/[0.08] p-6">
                        <p className="max-w-2xl text-sm leading-relaxed text-fg/70">{ECOMMERCE_BREAKDOWN.intro}</p>
                        <ol className="mt-6 space-y-5">
                          {ECOMMERCE_BREAKDOWN.items.map((it, i) => {
                            const pct = Math.round((it.cost / ECOMMERCE_BREAKDOWN.total) * 100);
                            return (
                              <li key={it.name}>
                                <div className="flex items-baseline justify-between gap-4">
                                  <span className="font-medium text-fg">
                                    <span className="mr-2 font-mono text-xs text-accent-weak">{String(i + 1).padStart(2, '0')}</span>
                                    {it.name}
                                  </span>
                                  <span className="shrink-0 font-display font-semibold tabular-nums text-fg">
                                    {ECOMMERCE_BREAKDOWN.currency} {it.cost.toLocaleString()}
                                  </span>
                                </div>
                                <div aria-hidden className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-contrast/[0.06]">
                                  <div className="h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-700" style={{ width: `${pct}%` }} />
                                </div>
                                <p className="mt-2 text-sm leading-relaxed text-fg/65">{it.covers}</p>
                              </li>
                            );
                          })}
                        </ol>
                        <div className="mt-6 flex items-baseline justify-between gap-4 border-t border-contrast/[0.08] pt-4">
                          <span className="font-display text-base font-semibold text-fg">Total</span>
                          <span className="font-display text-lg font-semibold tabular-nums text-fg">
                            {ECOMMERCE_BREAKDOWN.currency} {ECOMMERCE_BREAKDOWN.total.toLocaleString()}
                          </span>
                        </div>
                        <p className="mt-4 text-xs leading-relaxed text-fg/60">{ECOMMERCE_BREAKDOWN.note}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-fg/65">{card.terms.join(' · ')}</p>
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
