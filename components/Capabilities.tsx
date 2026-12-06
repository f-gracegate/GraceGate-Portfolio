'use client';

import { motion } from 'motion/react';
import { Cloud, Code2, Database, Palette, ShieldCheck, type LucideIcon } from 'lucide-react';
import { CAPABILITIES } from '@/lib/data';
import { EASE, SectionHeading, SpotlightCard } from './ui/motion';

const ICONS: Record<string, LucideIcon> = { Palette, Code2, Database, ShieldCheck, Cloud };

export default function Capabilities() {
  return (
    <section id="stack" className="relative scroll-mt-24 py-28 sm:py-36">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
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
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-500/25 to-brand-800/25 text-brand-300 ring-1 ring-inset ring-brand-400/20">
                      <Icon size={20} strokeWidth={1.7} />
                    </span>
                    <h3 className="font-display text-lg font-semibold text-white">{group.category}</h3>
                  </div>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[13px] font-medium text-white/70"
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
      </div>
    </section>
  );
}
