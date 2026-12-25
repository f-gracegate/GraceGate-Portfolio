import Link from 'next/link';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { Reveal } from './ui/motion';

export default function ChecklistPromo() {
  return (
    <section className="relative py-12 sm:py-16">
      <div className="container-x">
        <Reveal
          y={24}
          className="flex flex-col items-start gap-6 overflow-hidden rounded-3xl border border-contrast/[0.08] bg-surface/60 p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9"
        >
          <div className="flex items-start gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-600/15 text-accent">
              <ShieldCheck size={24} />
            </span>
            <div>
              <p className="text-sm font-medium text-accent">Free resource</p>
              <h2 className="mt-1 font-display text-xl font-semibold text-fg sm:text-2xl">
                Website Security Checklist
              </h2>
              <p className="mt-2 max-w-md text-sm text-fg/70">
                The gaps behind most website incidents, in one practical checklist. Free PDF.
              </p>
            </div>
          </div>
          <Link
            href="/resources/security-checklist"
            className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-fg px-6 py-3.5 text-sm font-semibold text-bg transition-colors hover:bg-fg/90"
          >
            Get the checklist
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
