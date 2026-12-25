'use client';

import { useCallback, useEffect, useState } from 'react';
import type { Session, SupabaseClient } from '@supabase/supabase-js';
import * as Sentry from '@sentry/nextjs';
import { getSupabase } from '@/lib/supabase';
import AuthForm from './AuthForm';
import AdminShell from './AdminShell';

type View = 'loading' | 'unconfigured' | 'signedOut' | 'recovery' | 'notAdmin' | 'admin';

export default function AdminApp() {
  const [supabase, setSupabase] = useState<SupabaseClient | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [view, setView] = useState<View>('loading');

  const check = useCallback(async (sb: SupabaseClient, s: Session | null) => {
    setSession(s);
    if (!s) return setView('signedOut');
    const { data, error } = await sb.rpc('am_i_admin');
    if (error) Sentry.captureException(error, { tags: { area: 'admin', action: 'admin-check' } });
    setView(!error && data === true ? 'admin' : 'notAdmin');
  }, []);

  useEffect(() => {
    let unsub = () => {};
    getSupabase().then(async (sb) => {
      if (!sb) return setView('unconfigured');
      setSupabase(sb);
      const { data } = await sb.auth.getSession();
      await check(sb, data.session);
      const { data: sub } = sb.auth.onAuthStateChange((event, s) => {
        if (event === 'PASSWORD_RECOVERY') {
          setSession(s);
          setView('recovery');
        } else if (event === 'SIGNED_IN' || event === 'SIGNED_OUT') {
          // Run outside the auth callback, as Supabase recommends.
          setTimeout(() => check(sb, s), 0);
        }
      });
      unsub = () => sub.subscription.unsubscribe();
    });
    return () => unsub();
  }, [check]);

  const signOut = async () => {
    await supabase?.auth.signOut();
  };

  return (
    <main className="min-h-screen bg-bg text-fg">
      {view === 'loading' && <Centered>Loading…</Centered>}

      {view === 'unconfigured' && (
        <Centered>
          The database connection isn&apos;t set up for this deployment, so the dashboard can&apos;t load.
        </Centered>
      )}

      {(view === 'signedOut' || view === 'recovery') && supabase && (
        <AuthForm supabase={supabase} recovery={view === 'recovery'} onDone={() => check(supabase, session)} />
      )}

      {view === 'notAdmin' && (
        <Centered>
          <p className="text-lg font-semibold">This account doesn&apos;t have admin access.</p>
          <p className="mt-2 text-sm text-fg/72">
            Signed in as {session?.user.email}. If this is your account, ask for it to be added as an admin.
          </p>
          <button onClick={signOut} className="mt-6 rounded-full border border-contrast/15 px-5 py-2.5 text-sm font-semibold hover:border-contrast/30">
            Sign out
          </button>
        </Centered>
      )}

      {view === 'admin' && supabase && session && (
        <AdminShell supabase={supabase} email={session.user.email ?? ''} onSignOut={signOut} />
      )}
    </main>
  );
}

function Centered({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center px-6 text-center text-fg/80">{children}</div>;
}
