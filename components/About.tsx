'use client';

import Image from 'next/image';
import { Award, BadgeCheck, Briefcase, Globe, GraduationCap, MapPin, ShieldCheck, Sparkles, type LucideIcon } from 'lucide-react';
import type { AboutContent } from '@/lib/siteContentShared';
import { Counter, Reveal, SectionHeading, SpotlightCard } from './ui/motion';

const ICONS: Record<string, LucideIcon> = { ShieldCheck, GraduationCap, MapPin, Award, BadgeCheck, Briefcase, Sparkles, Globe };

export default function About({ about, portfolioCount }: { about: AboutContent; portfolioCount: number }) {

  return (
    <section id="about" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="container-x grid gap-16 lg:grid-cols-2 lg:items-center">
        <div>
          <SectionHeading
            align="left"
            index="01" eyebrow="About"
            title={about.title}
            highlight={about.highlight}
            description={about.description}
          />
          <div className="mt-10 space-y-3">
            {about.facts.map(({ iconName, title, text }, i) => {
              const Icon = ICONS[iconName] ?? ShieldCheck;
              return (
              <Reveal key={title} delay={0.1 + i * 0.08}>
                <div className="flex items-center gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 transition-colors hover:border-brand-500/30 hover:bg-brand-500/[0.04]">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-500/25 to-brand-800/25 text-brand-300 ring-1 ring-inset ring-brand-400/20">
                    <Icon size={19} />
                  </span>
                  <div>
                    <p className="font-medium text-white">{title}</p>
                    <p className="text-sm text-white/70">{text}</p>
                  </div>
                </div>
              </Reveal>
              );
            })}
          </div>
        </div>

        <div className="relative">
          <div className="grid grid-cols-2 gap-4">
            {about.stats.map((s) => (s.label === 'Portfolio pieces' ? { ...s, value: portfolioCount } : s)).map((s, i) => (
              <Reveal key={s.label} delay={i * 0.1}>
                <SpotlightCard className="p-6 sm:p-8">
                  <Counter
                    to={s.value}
                    suffix={s.suffix}
                    className="block font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl"
                  />
                  <p className="mt-3 text-sm text-white/70">{s.label}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.4}>
            <div className="mt-4 flex items-center justify-between gap-4 rounded-3xl border border-white/[0.07] bg-ink-900/70 p-5 sm:p-6">
              <div>
                <p className="text-xs text-white/70">Powered by</p>
                <p className="mt-1 font-display text-lg font-semibold text-white">GraceGate Technologies</p>
              </div>
              <Image
                src="/brand/gracegate-technologies-light.png"
                alt="GraceGate Technologies"
                width={1116}
                height={685}
                className="h-14 w-auto"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
