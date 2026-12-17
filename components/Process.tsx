'use client';

import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Activity, CheckCircle, Code, Cpu, Layers, Shield, type LucideIcon } from 'lucide-react';
import { PROCESS_STEPS, WHY_CHOOSE_DATA } from '@/lib/data';
import { EASE, Reveal, SectionHeading } from './ui/motion';

const ICONS: Record<string, LucideIcon> = { Layers, Shield, Cpu, Activity, Code, CheckCircle };

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });

  return (
    <section id="process" className="relative scroll-mt-24 py-20 sm:py-28">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="container-x">
        {/* Why work with me */}
        <SectionHeading
          index="07"
          eyebrow="Working with me"
          title="One partner for design, engineering and security."
          highlight={['security.']}
          description="Most businesses juggle a designer, a developer and a separate security consultant. You get all three in one accountable person — less coordination, a tighter result, and no gaps for problems to hide in."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
                    <p className="mt-2 text-sm leading-relaxed text-white/70">{description}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* How a project runs */}
        <div className="mt-20 grid gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading
              align="left"
              eyebrow="How I work"
              title="How a project runs."
              highlight={['runs.']}
              description="The same four steps for every project, so you always know where things stand."
            />
          </div>

          <div ref={ref} className="relative pl-10 sm:pl-14">
            <div aria-hidden className="absolute bottom-2 left-[11px] top-2 w-px bg-white/[0.08] sm:left-[15px]" />
            <motion.div
              aria-hidden
              style={{ scaleY }}
              className="absolute bottom-2 left-[11px] top-2 w-px origin-top bg-gradient-to-b from-brand-300 via-brand-500 to-brand-700 shadow-[0_0_12px_#8b2cf5] sm:left-[15px]"
            />
            <ol className="space-y-6">
              {PROCESS_STEPS.map((s, i) => (
                <motion.li
                  key={s.step}
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.8, delay: i * 0.05, ease: EASE }}
                  className="relative"
                >
                  <motion.span
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.2 }}
                    className="absolute -left-10 top-7 grid h-6 w-6 place-items-center rounded-full border border-brand-400/50 bg-ink-950 sm:-left-14 sm:h-8 sm:w-8"
                  >
                    <span className="h-2 w-2 rounded-full bg-brand-400 shadow-[0_0_10px_#a970ff]" />
                  </motion.span>
                  <div className="group rounded-3xl border border-white/[0.07] bg-ink-900/60 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-brand-500/30 hover:bg-ink-800/60">
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-sm text-brand-400">{s.step}</span>
                      <h3 className="font-display text-2xl font-semibold text-white">{s.title}</h3>
                    </div>
                    <p className="mt-3 text-[15px] leading-relaxed text-white/65">{s.description}</p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
