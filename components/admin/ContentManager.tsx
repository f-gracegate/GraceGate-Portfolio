'use client';

import { useState } from 'react';
import type { SupabaseClient } from '@supabase/supabase-js';
import { Briefcase, Layers, Tag } from 'lucide-react';
import ServicesEditor from './ServicesEditor';
import PricingEditor from './PricingEditor';
import ExperienceEditor from './ExperienceEditor';

type Tab = 'services' | 'pricing' | 'experience';

const TABS: { key: Tab; label: string; icon: typeof Layers }[] = [
  { key: 'services', label: 'Services', icon: Layers },
  { key: 'pricing', label: 'Pricing', icon: Tag },
  { key: 'experience', label: 'Experience', icon: Briefcase },
];

export default function ContentManager({ supabase }: { supabase: SupabaseClient }) {
  const [tab, setTab] = useState<Tab>('services');

  return (
    <div>
      <div role="tablist" aria-label="Content section" className="flex flex-wrap gap-2">
        {TABS.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            role="tab"
            aria-selected={tab === key}
            onClick={() => setTab(key)}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${tab === key ? 'bg-white text-ink-950' : 'bg-white/[0.06] text-white/75 hover:bg-white/10'}`}
          >
            <Icon size={15} aria-hidden /> {label}
          </button>
        ))}
      </div>

      {/* All three stay mounted so unsaved edits survive a tab switch. */}
      <div className="mt-7">
        <div className={tab === 'services' ? '' : 'hidden'}><ServicesEditor supabase={supabase} /></div>
        <div className={tab === 'pricing' ? '' : 'hidden'}><PricingEditor supabase={supabase} /></div>
        <div className={tab === 'experience' ? '' : 'hidden'}><ExperienceEditor supabase={supabase} /></div>
      </div>
    </div>
  );
}
