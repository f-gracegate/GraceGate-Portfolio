'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { SupabaseClient } from '@supabase/supabase-js';
import * as Sentry from '@sentry/nextjs';

type Mode = 'signin' | 'signup' | 'forgot';

// Expected auth rejections (wrong password, etc.) — not worth reporting to Sentry.
const BENIGN_AUTH_ERROR = /invalid login credentials|email not confirmed|already registered|password should be|for security purposes|rate limit/i;

const field =
  'w-full rounded-xl border border-contrast/10 bg-contrast/[0.04] px-4 py-3 text-sm text-fg placeholder:text-fg/40 focus:border-brand-400 focus:outline-none';

export default function AuthForm({
  supabase,
  recovery,
  onDone,
}: {
  supabase: SupabaseClient;
  recovery: boolean;
  onDone: () => void;
}) {
  const [mode, setMode] = useState<Mode>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const redirectTo = typeof window !== 'undefined' ? `${window.location.origin}/admin` : undefined;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    setNotice('');
    try {
      if (recovery) {
        const { error } = await supabase.auth.updateUser({ password });
        if (error) throw error;
        onDone();
      } else if (mode === 'signin') {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      } else if (mode === 'signup') {
        const { data, error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: redirectTo } });
        if (error) throw error;
        if (!data.session) setNotice('Account created. Check your email for a confirmation link, then sign in.');
      } else {
        const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo });
        if (error) throw error;
        setNotice('If that email has an account, a password reset link is on its way.');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      if (!(err instanceof Error) || !BENIGN_AUTH_ERROR.test(err.message)) {
        Sentry.captureException(err, { tags: { area: 'admin', action: `auth-${recovery ? 'recovery' : mode}` } });
      }
    } finally {
      setBusy(false);
    }
  };

  const title = recovery ? 'Set a new password' : mode === 'signin' ? 'Admin sign in' : mode === 'signup' ? 'Create admin account' : 'Reset your password';

  return (
    <div className="mx-auto flex min-h-screen max-w-sm flex-col justify-center px-6">
      <div className="mb-8 flex items-center gap-2.5">
        <Image src="/brand/gracegate-mark.png" alt="" width={32} height={32} />
        <span className="font-display text-lg font-semibold">GraceGate</span>
      </div>
      <h1 className="font-display text-2xl font-semibold">{title}</h1>
      {mode === 'signup' && !recovery && (
        <p className="mt-2 text-sm text-fg/72">
          Only accounts that have been given admin access can see submissions.
        </p>
      )}

      <form onSubmit={submit} className="mt-6 space-y-3">
        {!recovery && (
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm text-fg/70">Email</label>
            <input id="email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={field} />
          </div>
        )}
        {(recovery || mode !== 'forgot') && (
          <div>
            <label htmlFor="password" className="mb-1.5 block text-sm text-fg/70">{recovery ? 'New password' : 'Password'}</label>
            <input
              id="password"
              type="password"
              required
              minLength={recovery || mode === 'signup' ? 8 : undefined}
              autoComplete={recovery || mode === 'signup' ? 'new-password' : 'current-password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={field}
            />
          </div>
        )}

        {error && <p role="alert" className="text-sm text-red-300">{error}</p>}
        {notice && <p role="status" className="text-sm text-emerald-300">{notice}</p>}

        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-500 disabled:opacity-60"
        >
          {busy ? 'Please wait…' : recovery ? 'Save password' : mode === 'signin' ? 'Sign in' : mode === 'signup' ? 'Create account' : 'Send reset link'}
        </button>
      </form>

      {!recovery && (
        <div className="mt-6 flex flex-wrap justify-between gap-2 text-sm text-fg/72">
          {mode !== 'signin' ? (
            <button onClick={() => setMode('signin')} className="hover:text-fg">Back to sign in</button>
          ) : (
            <>
              <button onClick={() => setMode('forgot')} className="hover:text-fg">Forgot password?</button>
              <button onClick={() => setMode('signup')} className="hover:text-fg">Create account</button>
            </>
          )}
        </div>
      )}

      <Link href="/" className="mt-10 text-sm text-fg/65 hover:text-fg">← Back to the site</Link>
    </div>
  );
}
