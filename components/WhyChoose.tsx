'use client';

import { Activity, CheckCircle, Code, Cpu, Layers, Shield, type LucideIcon } from 'lucide-react';
import { WHY_CHOOSE_DATA } from '@/lib/data';
import { Reveal, SectionHeading } from './ui/motion';

const ICONS: Record<string, LucideIcon> = { Layers, Shield, Cpu, Activity, Code, CheckCircle };

export default function WhyChoose() {
  return (
    <section id="why" className="relative scroll-mt-24 py-28 sm:py-36">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="container-x">
        <SectionHeading
          eyebrow="Why work with me"
          title="One partner for design, engineering and security."
          highlight={['security.']}
          description="Most businesses juggle a designer, a developer and a separate security consultant. You get all three in one accountable person — which means less coordination, a tighter result, and no gaps for problems to hide in."
        />

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_DATA.map(({ iconName, title, description }, i) => {
            const Icon = ICONS[iconName] ?? CheckCircle;
            return (
              <Reveal key={title} delay={(i % 3) * 0.08}>
                <div className="flex h-full gap-4 rounded-3xl border border-white/[0.07] bg-ink-900/60 p-6 transition-colors duration-500 hover:border-brand-500/30">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-500/10 text-brand-300 ring-1 ring-inset ring-brand-400/20">
                    <Icon size={19} strokeWidth={1.7} />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold leading-snug text-white">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/55">{description}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
