import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import StartProjectButton from '@/components/work/StartProjectButton';
import { caseStudySlugs, getCaseStudy } from '@/lib/data';

export const revalidate = 60;

export function generateStaticParams() {
  return caseStudySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = getCaseStudy(slug);
  if (!data) return { title: 'Case study' };
  const { study, item } = data;
  return {
    title: item.title,
    description: study.summary,
    alternates: { canonical: `/work/${study.slug}` },
    openGraph: {
      type: 'article',
      title: `${item.title} · GraceGate`,
      description: study.summary,
      url: `/work/${study.slug}`,
      images: [{ url: item.src }],
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = getCaseStudy(slug);
  if (!data) notFound();
  const { study, item } = data;

  return (
    <div className="relative min-h-screen bg-ink-950">
      {/* Minimal header — not the homepage scroll-spy nav. */}
      <header className="sticky top-0 z-30 border-b border-white/[0.06] bg-ink-950/80 backdrop-blur">
        <div className="container-x flex items-center justify-between py-4">
          <Link href="/" className="group flex items-center gap-2.5" aria-label="GraceGate — home">
            <Image src="/brand/gracegate-mark.png" alt="" width={44} height={28} className="h-7 w-auto" />
            <span className="font-display text-lg font-semibold tracking-tight text-white">GraceGate</span>
          </Link>
          <Link
            href="/#work"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-white/70 transition-colors hover:text-white"
          >
            <ArrowLeft size={15} />
            All work
          </Link>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="relative outline-none">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_60%_at_15%_0%,rgba(116,20,224,0.28),transparent_60%)]"
          />
          <div className="container-x grid gap-12 py-16 sm:py-24 lg:grid-cols-[1fr_1.1fr] lg:items-center">
            <div>
              <p className="text-sm font-medium text-brand-300">{item.tag}</p>
              <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl">
                {item.title}
              </h1>
              <p className="mt-6 max-w-xl text-white/70 sm:text-lg">{study.summary}</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <StartProjectButton service={item.title} />
                {item.repoUrl && (
                  <a
                    href={item.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-4 text-sm font-semibold text-white/85 transition-colors hover:border-white/30 hover:text-white"
                  >
                    View code
                    <ArrowUpRight size={16} />
                  </a>
                )}
              </div>
            </div>

            {/* Device-framed screenshot */}
            <figure className="relative overflow-hidden rounded-2xl border border-white/10 bg-ink-900 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.9)]">
              <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="ml-3 h-5 flex-1 rounded-full bg-white/[0.06]" />
              </div>
              <div className="relative aspect-[16/10]">
                <Image
                  src={item.src}
                  alt={`${item.title} — ${item.client}`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 620px, 90vw"
                  className="object-cover object-top"
                />
              </div>
            </figure>
          </div>
        </section>

        {/* Body */}
        <section className="container-x grid gap-14 pb-8 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <div className="space-y-12">
            <div>
              <h2 className="font-display text-2xl font-semibold text-white">The brief</h2>
              <p className="mt-4 text-white/70 sm:text-lg">{study.brief}</p>
            </div>
            <div>
              <h2 className="font-display text-2xl font-semibold text-white">Approach</h2>
              <p className="mt-4 text-white/70 sm:text-lg">{study.approach}</p>
            </div>
            <div>
              <h2 className="font-display text-2xl font-semibold text-white">What I built</h2>
              <ul className="mt-5 space-y-3">
                {study.built.map((point) => (
                  <li key={point} className="flex gap-3 text-white/80">
                    <Check size={20} className="mt-0.5 shrink-0 text-brand-400" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Tech sidebar */}
          {item.technologies && item.technologies.length > 0 && (
            <aside className="lg:pt-1">
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-8">
                <h2 className="font-display text-lg font-semibold text-white">Tech</h2>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {item.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-sm text-white/75"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm text-white/50">Client · {item.client}</p>
              </div>
            </aside>
          )}
        </section>

        <CTA />
      </main>
      <Footer />
    </div>
  );
}
