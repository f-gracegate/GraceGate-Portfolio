'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { SupabaseClient } from '@supabase/supabase-js';
import { Inbox, LayoutGrid, LogOut, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import Dashboard from './Dashboard';
import PortfolioManager from './PortfolioManager';
import ContentManager from './ContentManager';
import SettingsEditor from './SettingsEditor';

type Section = 'submissions' | 'portfolio' | 'content' | 'settings';

export default function AdminShell({
  supabase,
  email,
  onSignOut,
}: {
  supabase: SupabaseClient;
  email: string;
  onSignOut: () => void;
}) {
  const [section, setSection] = useState<Section>('submissions');

  const nav: { key: Section; label: string; icon: typeof Inbox }[] = [
    { key: 'submissions', label: 'Submissions', icon: Inbox },
    { key: 'portfolio', label: 'Portfolio', icon: LayoutGrid },
    { key: 'content', label: 'Content', icon: SlidersHorizontal },
    { key: 'settings', label: 'Settings', icon: ShieldCheck },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 pb-20 sm:px-6">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-contrast/[0.08] py-5">
        <div className="flex items-center gap-2.5">
          <Image src="/brand/gracegate-mark.png" alt="" width={30} height={30} />
          <span className="font-display text-lg font-semibold">GraceGate admin</span>
        </div>
        <div className="flex items-center gap-4 text-sm text-fg/72">
          <span className="hidden sm:inline">{email}</span>
          <Link href="/" className="hover:text-fg">View site</Link>
          <button onClick={onSignOut} className="inline-flex items-center gap-1.5 hover:text-fg">
            <LogOut size={15} aria-hidden /> Sign out
          </button>
        </div>
      </header>

      <nav aria-label="Admin sections" className="mt-6 flex gap-2">
        {nav.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => setSection(key)}
            aria-current={section === key ? 'page' : undefined}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              section === key ? 'bg-fg text-bg' : 'bg-contrast/[0.06] text-fg/75 hover:bg-contrast/10'
            }`}
          >
            <Icon size={16} aria-hidden /> {label}
          </button>
        ))}
      </nav>

      <div className="mt-6">
        {section === 'submissions' && <Dashboard supabase={supabase} />}
        {section === 'portfolio' && <PortfolioManager supabase={supabase} />}
        {section === 'content' && <ContentManager supabase={supabase} />}
        {section === 'settings' && <SettingsEditor supabase={supabase} />}
      </div>
    </div>
  );
}
