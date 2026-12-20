'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import type { HeroContent } from '@/lib/siteContentShared';
import { useContact } from './Providers';

export default function Hero({ hero }: { hero: HeroContent }) {
  const { openContact } = useContact();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yVisual = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section id="top" ref={ref} className="relative isolate overflow-hidden pb-20 pt-32 sm:pt-40 lg:min-h-[100svh]">
      {/* One quiet gradient instead of animated blobs */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_60%_at_15%_0%,rgba(116,20,224,0.28),transparent_60%)]"
      />

      {/* Mobile: app-style feature card. Desktop keeps the full hero below. */}
      <div className="container-x md:hidden">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[28px] tabbar-surface px-6 py-7 text-white shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)]"
        >
          <div aria-hidden className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-brand-500/30 blur-3xl" />
          <div className="relative z-10 w-[58%]">
            <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium text-white/80 ring-1 ring-white/10">
              Available for projects
            </span>
            <h1 className="mt-4 font-display text-[1.55rem] font-semibold leading-[1.08] tracking-[-0.02em]">
              {hero.lines.map((line, i) => (
                <span key={i} className={`block ${line.highlight ? 'text-accent-weak' : ''}`}>
                  {line.text}
                </span>
              ))}
            </h1>
            <button
              onClick={() => openContact()}
              className="group mt-5 inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-500"
            >
              Start a project
              <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </button>
          </div>
          <div className="absolute inset-y-5 right-4 z-0 w-[40%] rotate-2 overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
            <Image
              src="/projects/gracegate-portfolio-site-v3.webp"
              alt="GraceGate portfolio built in Next.js"
              fill
              priority
              sizes="200px"
              className="object-cover object-top"
            />
          </div>
        </motion.div>

        <p className="mt-6 text-[15px] leading-relaxed text-fg/72">{hero.description}</p>

        <dl className="mt-6 grid grid-cols-3 gap-3">
          {hero.metrics.map((m) => (
            <div key={m.label} className="rounded-2xl border border-contrast/[0.08] bg-surface/60 px-3 py-3 text-center">
              <dt className="font-display text-base font-semibold text-fg">{m.value}</dt>
              <dd className="mt-1 text-[10px] leading-snug text-fg/65">{m.label}</dd>
            </div>
          ))}
        </dl>

        <a
          href="#work"
          className="mt-6 flex items-center justify-center gap-2 rounded-full border border-contrast/15 py-3.5 text-sm font-semibold text-fg/85 transition-colors hover:border-contrast/30 hover:text-fg"
        >
          View my work <ArrowDown size={15} />
        </a>
      </div>

      <div className="container-x grid items-center gap-14 max-md:hidden lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div>
          <h1 className="font-display text-[3.25rem] font-semibold leading-[1.02] tracking-[-0.035em] text-fg sm:text-6xl lg:text-[4.6rem]">
            {hero.lines.map((line, i) => (
              <span key={i} className={`block pb-[0.08em] ${line.highlight ? 'text-accent' : ''}`}>
                {line.text}
              </span>
            ))}
          </h1>

          <p className="mt-7 max-w-xl text-base leading-relaxed text-fg/72 sm:text-lg">
            {hero.description}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <button
              onClick={() => openContact()}
              className="group inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-4 text-sm font-semibold text-fg transition-colors hover:bg-brand-500"
            >
              Start a project
              <ArrowUpRight size={17} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </button>
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full border border-contrast/15 px-7 py-4 text-sm font-semibold text-fg/85 transition-colors hover:border-contrast/30 hover:text-fg"
            >
              View my work
              <ArrowDown size={16} className="transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
          </div>

          <dl className="mt-14 grid max-w-lg grid-cols-3 divide-x divide-contrast/[0.08] border-y border-contrast/[0.08]">
            {hero.metrics.map((m) => (
              <div key={m.label} className="px-4 py-4 first:pl-0">
                <dt className="font-display text-xl font-semibold text-fg sm:text-2xl">{m.value}</dt>
                <dd className="mt-1 text-xs leading-snug text-fg/70">{m.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Lead with real builds: a browser-framed store with a dashboard behind it. */}
        <motion.figure style={{ y: yVisual }} className="relative mx-auto w-full max-w-[560px] lg:max-w-[520px]">
          {/* Secondary build, peeking behind for depth */}
          <div className="absolute -right-5 top-12 hidden w-[60%] rotate-[3deg] overflow-hidden rounded-xl border border-contrast/10 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)] sm:block">
            <div className="relative aspect-[16/10] bg-surface-2">
              <Image
                src="/projects/skydrop-dashboard.webp"
                alt="Operations dashboard built in Next.js"
                fill
                sizes="320px"
                className="object-cover object-top"
              />
            </div>
          </div>

          {/* Primary build: the GraceGate portfolio & CMS (this site) in a browser frame */}
          <div className="relative overflow-hidden rounded-2xl border border-contrast/10 bg-surface shadow-[0_40px_100px_-30px_rgba(0,0,0,0.9)]">
            <div className="flex items-center gap-1.5 border-b border-contrast/10 px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-contrast/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-contrast/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-contrast/20" />
              <span className="ml-3 h-5 flex-1 rounded-full bg-contrast/[0.06]" />
            </div>
            <div className="relative aspect-[16/10]">
              <Image
                src="/projects/gracegate-portfolio-site-v3.webp"
                alt="GraceGate portfolio and CMS built in Next.js"
                fill
                priority
                sizes="(min-width: 1024px) 520px, 90vw"
                className="object-cover object-top"
              />
            </div>
          </div>

          <figcaption className="mt-4 flex items-center justify-between text-sm text-fg/70">
            <span>GraceGate portfolio &amp; CMS</span>
            <a href="#work" className="text-fg/70 underline-offset-4 hover:text-fg hover:underline">
              See more work
            </a>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}
