'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, Download } from 'lucide-react';
import { saveSubscriber } from '@/lib/supabase';

const PDF_PATH = '/downloads/website-security-checklist.pdf';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function triggerDownload() {
  const a = document.createElement('a');
  a.href = PDF_PATH;
  a.download = 'website-security-checklist.pdf';
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export default function ChecklistForm() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [company, setCompany] = useState(''); // honeypot
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const mounted = useRef<number | null>(null);
  useEffect(() => {
    mounted.current = Date.now();
  }, []);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!EMAIL_RE.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setBusy(true);
    // Spam guards: skip the save for an obvious bot, but still show success.
    const isBot = company.trim() !== '' || Date.now() - (mounted.current ?? 0) < 1200;
    if (!isBot) {
      await saveSubscriber({ email: email.trim(), name: name.trim() || undefined }).catch(() => {});
    }
    triggerDownload();
    setBusy(false);
    setDone(true);
  };

  if (done) {
    return (
      <div className="rounded-2xl border border-contrast/[0.08] bg-surface/60 p-6 text-center sm:p-8">
        <CheckCircle2 className="mx-auto text-accent" size={28} />
        <h3 className="mt-3 font-display text-lg font-semibold text-fg">Your download is on the way</h3>
        <p className="mt-2 text-sm text-fg/70">
          If it didn&apos;t start automatically,{' '}
          <button onClick={triggerDownload} className="font-medium text-accent underline-offset-4 hover:underline">
            download the checklist here
          </button>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-contrast/[0.08] bg-surface/60 p-6 sm:p-8" noValidate>
      <label htmlFor="cl-email" className="block text-sm font-medium text-fg">
        Email <span className="text-accent">*</span>
      </label>
      <input
        id="cl-email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@example.com"
        aria-invalid={!!error}
        className="mt-2 w-full rounded-xl border border-contrast/15 bg-contrast/[0.02] px-4 py-3 text-base text-fg outline-none transition-colors placeholder:text-fg/40 focus:border-accent"
      />

      <label htmlFor="cl-name" className="mt-4 block text-sm font-medium text-fg">
        Name <span className="text-fg/40">(optional)</span>
      </label>
      <input
        id="cl-name"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Your name"
        className="mt-2 w-full rounded-xl border border-contrast/15 bg-contrast/[0.02] px-4 py-3 text-base text-fg outline-none transition-colors placeholder:text-fg/40 focus:border-accent"
      />

      {/* Honeypot — hidden from people, tempting to bots. */}
      <div aria-hidden className="absolute left-[-9999px] top-[-9999px]" tabIndex={-1}>
        <label htmlFor="cl-company">Company</label>
        <input id="cl-company" type="text" tabIndex={-1} autoComplete="off" value={company} onChange={(e) => setCompany(e.target.value)} />
      </div>

      {error && <p className="mt-3 text-sm text-red-400">{error}</p>}

      <button
        type="submit"
        disabled={busy}
        className="group mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-500 disabled:opacity-60"
      >
        {busy ? 'Preparing…' : 'Get the free checklist'}
        {busy ? <Download size={16} /> : <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />}
      </button>
      <p className="mt-3 text-center text-xs text-fg/50">A PDF download. No spam — just the checklist.</p>
    </form>
  );
}
