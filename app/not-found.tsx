import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="relative grid min-h-[100svh] place-items-center overflow-hidden px-6">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_55%_at_50%_0%,rgba(116,20,224,0.22),transparent_60%)]"
      />
      <div className="text-center">
        <Image src="/brand/gracegate-mark.png" alt="" width={44} height={28} className="mx-auto h-8 w-auto" />
        <p className="mt-8 font-display text-6xl font-semibold tracking-tight text-white sm:text-7xl">404</p>
        <h1 className="mt-4 font-display text-2xl font-semibold text-white sm:text-3xl">This page doesn&rsquo;t exist</h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-white/70">
          The link may be broken or the page may have moved. Let&rsquo;s get you back to the main site.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-500"
        >
          <ArrowLeft size={16} />
          Back to home
        </Link>
      </div>
    </main>
  );
}
