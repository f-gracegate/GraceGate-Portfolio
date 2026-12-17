import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ShieldCheck, Check } from 'lucide-react';
import Footer from '@/components/Footer';
import ChecklistForm from '@/components/ChecklistForm';

export const metadata: Metadata = {
  title: 'Free Website Security Checklist',
  description:
    'A free, practical website security checklist from GraceGate — HTTPS, security headers, authentication, data, dependencies, backups and monitoring. Download the PDF.',
  alternates: { canonical: '/resources/security-checklist' },
  openGraph: {
    type: 'article',
    title: 'Free Website Security Checklist · GraceGate',
    description:
      'A practical checklist covering the gaps behind most real-world website incidents. Free PDF download.',
    url: '/resources/security-checklist',
  },
};

const INSIDE = [
  'HTTPS & transport (HSTS, TLS)',
  'Security headers & CSP',
  'Authentication & access control',
  'Data handling & input validation',
  'Dependencies & patching',
  'Backups & recovery',
  'Monitoring & incident response',
  'Forms & bot protection',
];

export default function SecurityChecklistPage() {
  return (
    <div className="relative min-h-screen bg-bg">
      <header className="sticky top-0 z-30 border-b border-contrast/[0.06] bg-bg/80 backdrop-blur">
        <div className="container-x flex items-center justify-between py-4">
          <Link href="/" className="group flex items-center gap-2.5" aria-label="GraceGate — home">
            <Image src="/brand/gracegate-mark.png" alt="" width={44} height={28} className="h-7 w-auto" />
            <span className="font-display text-lg font-semibold tracking-tight text-fg">GraceGate</span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-fg/70 transition-colors hover:text-fg"
          >
            <ArrowLeft size={15} />
            Back to site
          </Link>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="relative outline-none">
        <section className="relative overflow-hidden">
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_60%_at_15%_0%,rgba(116,20,224,0.22),transparent_60%)]"
          />
          <div className="container-x grid gap-12 py-16 sm:py-24 lg:grid-cols-[1.1fr_1fr] lg:items-start lg:gap-20">
            <div>
              <p className="inline-flex items-center gap-2 text-sm font-medium text-accent">
                <ShieldCheck size={16} /> Free resource
              </p>
              <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-fg sm:text-5xl">
                Website Security Checklist
              </h1>
              <p className="mt-6 max-w-xl text-fg/70 sm:text-lg">
                A practical checklist covering the gaps behind most real-world website incidents —
                written from hands-on design, development and cybersecurity work. Use it to review
                your own site, or hand it to whoever builds it.
              </p>

              <h2 className="mt-10 font-display text-lg font-semibold text-fg">What&apos;s inside</h2>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {INSIDE.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm text-fg/80">
                    <Check size={18} className="mt-0.5 shrink-0 text-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:pt-2">
              <ChecklistForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
