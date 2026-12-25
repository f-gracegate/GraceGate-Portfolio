'use client';

import { motion } from 'motion/react';
import { Award, BadgeCheck, GraduationCap, Sparkles } from 'lucide-react';
import type { ExperienceContent } from '@/lib/siteContentShared';
import { EASE, Reveal, SectionHeading } from './ui/motion';

export default function Experience({ experience }: { experience: ExperienceContent }) {
  const { jobs, certifications, education, activities } = experience;
  return (
    <section id="experience" className="relative scroll-mt-24 py-20 sm:py-28">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-contrast/10 to-transparent" />
      <div className="container-x">
        <SectionHeading
          index="07" eyebrow="Experience"
          title="Experience and credentials."
          highlight={['credentials.']}
          description="Freelance design and development, security work in national service, and enterprise networking."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
          {/* Timeline */}
          <ol className="relative space-y-5 border-l border-contrast/[0.08] pl-8 sm:pl-10">
            {jobs.map((job, i) => (
              <motion.li
                key={job.role}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.8, delay: i * 0.08, ease: EASE }}
                className="relative"
              >
                <span className="absolute -left-[41px] top-7 grid h-5 w-5 place-items-center rounded-full border border-brand-400/50 bg-bg sm:-left-[49px]">
                  <span className="h-2 w-2 rounded-full bg-brand-400 shadow-[0_0_10px_#a970ff]" />
                </span>
                <div className="rounded-3xl border border-contrast/[0.07] bg-surface/60 p-6 transition-colors duration-500 hover:border-brand-500/30 sm:p-7">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <h3 className="font-display text-lg font-semibold text-fg sm:text-xl">{job.role}</h3>
                    <span className="shrink-0 font-mono text-xs text-fg/70">{job.period}</span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-accent-weak">{job.org}</p>
                  <ul className="mt-4 space-y-2">
                    {job.points.map((pt) => (
                      <li key={pt} className="flex gap-2.5 text-sm leading-relaxed text-fg/70">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand-400" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.li>
            ))}
          </ol>

          {/* Credentials */}
          <div className="space-y-5">
            <Reveal>
              <div className="rounded-3xl border border-contrast/[0.07] bg-surface/60 p-6 sm:p-7">
                <h3 className="flex items-center gap-2.5 font-display text-lg font-semibold text-fg">
                  <BadgeCheck size={19} className="text-accent" /> Certifications
                </h3>
                <ul className="mt-5 space-y-4">
                  {certifications.map((c) => (
                    <li key={c.title} className="flex gap-3.5">
                      <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-500/10 text-accent-weak ring-1 ring-inset ring-brand-400/20">
                        <Award size={16} />
                      </span>
                      <div>
                        <p className="font-medium text-fg">{c.title}</p>
                        <p className="text-sm text-fg/70">
                          {c.issuer}
                          {c.year ? ` · ${c.year}` : ''}
                        </p>
                        {c.detail && <p className="mt-0.5 font-mono text-[11px] text-fg/65">{c.detail}</p>}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {education && (
              <Reveal delay={0.1}>
                <div className="rounded-3xl border border-contrast/[0.07] bg-surface/60 p-6 sm:p-7">
                  <h3 className="flex items-center gap-2.5 font-display text-lg font-semibold text-fg">
                    <GraduationCap size={19} className="text-accent" /> Education
                  </h3>
                  <p className="mt-4 font-medium text-fg">{education.degree}</p>
                  <p className="text-sm text-fg/70">
                    {education.school} · {education.year}
                  </p>
                </div>
              </Reveal>
            )}

            <Reveal delay={0.2}>
              <div className="rounded-3xl border border-contrast/[0.07] bg-surface/60 p-6 sm:p-7">
                <h3 className="flex items-center gap-2.5 font-display text-lg font-semibold text-fg">
                  <Sparkles size={19} className="text-accent" /> Activities
                </h3>
                <ul className="mt-4 space-y-2">
                  {activities.map((a) => (
                    <li key={a} className="text-sm text-fg/70">
                      {a}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 border-t border-contrast/[0.06] pt-4 text-xs text-fg/65">References available upon request.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
