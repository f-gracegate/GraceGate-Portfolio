'use client';

import { useEffect, useState } from 'react';
import type { SupabaseClient } from '@supabase/supabase-js';
import { Check, Loader2, ShieldCheck } from 'lucide-react';
import * as Sentry from '@sentry/nextjs';

/**
 * Content-protection switch. Writes to the `settings` row of site_content, read
 * by the public site (see lib/settings.ts). Saves the moment it's toggled.
 * Changes go live within about a minute (the site caches content for 60s).
 */
export default function SettingsEditor({ supabase }: { supabase: SupabaseClient }) {
  const [enabled, setEnabled] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let on = true;
    (async () => {
      const { data } = await supabase.from('site_content').select('data').eq('key', 'settings').maybeSingle();
      if (!on) return;
      setEnabled(Boolean((data?.data as { contentProtection?: boolean } | null)?.contentProtection));
      setLoading(false);
    })();
    return () => {
      on = false;
    };
  }, [supabase]);

  const toggle = async (next: boolean) => {
    setEnabled(next);
    setSaving(true);
    setSaved(false);
    setError('');
    const { error } = await supabase.from('site_content').upsert({ key: 'settings', data: { contentProtection: next } }, { onConflict: 'key' });
    setSaving(false);
    if (error) {
      setEnabled(!next);
      setError('Could not save. Please try again.');
      Sentry.captureException(error, { tags: { area: 'admin', action: 'settings-save' } });
      return;
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  if (loading) return <p className="text-sm text-fg/70">Loading…</p>;

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold sm:text-3xl">Settings</h1>
      <p className="mt-1 text-sm text-fg/72">Site-wide controls for the public portfolio.</p>

      <div className="mt-6 rounded-2xl border border-contrast/[0.08] bg-surface p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-500/15 text-accent">
              <ShieldCheck size={20} aria-hidden />
            </span>
            <div>
              <h2 className="font-display text-lg font-semibold text-fg">Content protection</h2>
              <p className="mt-1 max-w-xl text-sm text-fg/72">
                Stops visitors selecting, copying or right-clicking anything on the site, blocks save/view-source/devtools
                shortcuts, and hides the page when it loses focus to discourage screenshots and screen recording.
              </p>
            </div>
          </div>

          {/* The switch */}
          <button
            type="button"
            role="switch"
            aria-checked={enabled}
            aria-label="Content protection"
            onClick={() => toggle(!enabled)}
            disabled={saving}
            className={`relative mt-1 inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors disabled:opacity-60 ${
              enabled ? 'bg-brand-600' : 'bg-contrast/20'
            }`}
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                enabled ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        <div className="mt-4 flex items-center gap-2 text-sm">
          {saving ? (
            <span className="inline-flex items-center gap-1.5 text-fg/60"><Loader2 size={14} className="animate-spin" /> Saving…</span>
          ) : error ? (
            <span className="text-red-400">{error}</span>
          ) : saved ? (
            <span className="inline-flex items-center gap-1.5 text-emerald-400"><Check size={14} /> Saved</span>
          ) : (
            <span className={enabled ? 'font-medium text-accent' : 'text-fg/55'}>
              {enabled ? 'On — protection is live on the site.' : 'Off — the site behaves normally.'}
            </span>
          )}
        </div>

        <p className="mt-4 rounded-xl border border-contrast/[0.08] bg-contrast/[0.03] px-4 py-3 text-xs leading-relaxed text-fg/55">
          Note: a website can&rsquo;t fully block OS screenshots or screen recording — no browser allows it. This makes
          copying much harder and deters casual capture, but it isn&rsquo;t foolproof. This dashboard is never affected,
          so you can always manage the site. Changes go live within about a minute.
        </p>
      </div>
    </div>
  );
}
