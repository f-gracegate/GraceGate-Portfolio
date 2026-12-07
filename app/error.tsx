'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, RotateCcw } from 'lucide-react';

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // Surface the error for debugging without exposing details to visitors.
    console.error(error);
  }, [error]);

  return (
    <main className="relative grid min-h-[100svh] place-items-center overflow-hidden px-6">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_55%_at_50%_0%,rgba(116,20,224,0.22),transparent_60%)]"
      />
      <div className="text-center">
        <h1 className="font-display text-2xl font-semibold text-white sm:text-3xl">Something went wrong</h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-white/70">
          An unexpected error occurred. You can try again, or head back to the main site.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-500"
          >
            <RotateCcw size={16} />
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3.5 text-sm font-semibold text-white/85 transition-colors hover:border-white/30 hover:text-white"
          >
            <ArrowLeft size={16} />
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
