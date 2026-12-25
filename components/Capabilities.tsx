'use client';

import { motion } from 'motion/react';
import { Box, Cloud, Code2, Database, Palette, ShieldCheck, type LucideIcon } from 'lucide-react';
import { CAPABILITIES, TRUSTED_BRANDS } from '@/lib/data';
import { EASE, SectionHeading, SpotlightCard } from './ui/motion';

const ICONS: Record<string, LucideIcon> = { Palette, Code2, Database, ShieldCheck, Cloud, Box };

export default function Capabilities() {
  return (
    <section id="stack" className="relative scroll-mt-24 py-20 sm:py-28">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-contrast/10 to-transparent" />
      <div className="container-x">
        <SectionHeading
          index="04"
          eyebrow="Capabilities"
          title="The full stack behind the work."
          highlight={['stack']}
          description="Design, engineering and security under one roof — the tools and disciplines I use to take a project from idea to a secure, production-ready product."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((group, i) => {
            const Icon = ICONS[group.iconName] ?? Code2;
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease: EASE }}
              >
                <SpotlightCard className="h-full p-7">
                  <div className="flex items-center gap-3">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-500/25 to-brand-800/25 text-accent-weak ring-1 ring-inset ring-brand-400/20">
                      <Icon size={20} strokeWidth={1.7} />
                    </span>
                    <h3 className="font-display text-lg font-semibold text-fg">{group.category}</h3>
                  </div>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-contrast/10 bg-contrast/[0.03] px-3 py-1.5 text-[13px] font-medium text-fg/70"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>

        {/* Tools & platforms (formerly a standalone marquee) */}
        <div className="mt-14">
          <p className="mb-5 text-center text-xs font-medium uppercase tracking-wider text-fg/60">Tools &amp; platforms</p>
          <p className="sr-only">Tools and platforms: {TRUSTED_BRANDS.join(', ')}</p>
          <div
            className="group flex overflow-hidden rounded-2xl border border-contrast/[0.06] bg-surface/40 py-5 [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]"
            aria-hidden
          >
            <div className="flex shrink-0 animate-marquee items-center gap-14 pr-14 group-hover:[animation-play-state:paused]">
              {[...TRUSTED_BRANDS, ...TRUSTED_BRANDS].map((b, i) => (
                <span
                  key={i}
                  className="flex items-center gap-14 whitespace-nowrap font-display text-lg font-medium tracking-tight text-fg/65 transition-colors hover:text-fg sm:text-xl"
                >
                  {b}
                  <span className="h-1 w-1 rounded-full bg-contrast/20" />
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
