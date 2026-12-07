import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Footer from '@/components/Footer';

/** Shared shell for the Privacy and Terms pages: quiet top bar, readable column, site footer. */
export default function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <header className="border-b border-white/[0.06]">
        <div className="container-x flex items-center justify-between py-5">
          <Link href="/" className="flex items-center gap-2.5" aria-label="GraceGate — back to home">
            <Image src="/brand/gracegate-mark.png" alt="" width={44} height={28} priority className="h-7 w-auto" />
            <span className="font-display text-lg font-semibold tracking-tight text-white">GraceGate</span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-white/72 transition-colors hover:border-white/25 hover:text-white"
          >
            <ArrowLeft size={15} />
            Back to site
          </Link>
        </div>
      </header>

      <main className="container-x py-16 sm:py-24">
        <div className="mx-auto max-w-3xl">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h1>
          <p className="mt-3 text-sm text-white/55">Last updated {updated}</p>
          <div className="legal-prose mt-10 space-y-8 text-[0.95rem] leading-relaxed text-white/75">
            {children}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
