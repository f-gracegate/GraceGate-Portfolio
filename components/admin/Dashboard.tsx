'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import type { SupabaseClient } from '@supabase/supabase-js';
import { Download, Mail, RefreshCw, Search, Trash2 } from 'lucide-react';

type Status = 'new' | 'in_progress' | 'done';
type Tab = 'requests' | 'messages' | 'subscribers';

type Submission = {
  id: string;
  name: string;
  email: string;
  message?: string;
  status: Status;
  created_at: string;
  service_type?: string | null;
  budget?: string | null;
  timeline?: string | null;
  source?: string | null;
};

const TABLE: Record<Tab, string> = { requests: 'service_requests', messages: 'contact_messages', subscribers: 'subscribers' };
const STATUS_LABEL: Record<Status, string> = { new: 'New', in_progress: 'In progress', done: 'Done' };
const STATUS_STYLE: Record<Status, string> = {
  new: 'bg-brand-500/20 text-accent-weak border-brand-400/30',
  in_progress: 'bg-amber-400/15 text-amber-200 border-amber-300/30',
  done: 'bg-emerald-400/15 text-emerald-200 border-emerald-300/30',
};

const dateFmt = new Intl.DateTimeFormat(undefined, { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

export default function Dashboard({ supabase }: { supabase: SupabaseClient }) {
  const [tab, setTab] = useState<Tab>('requests');
  const [data, setData] = useState<Record<Tab, Submission[]>>({ requests: [], messages: [], subscribers: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState<Status | 'all'>('all');
  const [query, setQuery] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    const [r, m, s] = await Promise.all([
      supabase.from(TABLE.requests).select('*').order('created_at', { ascending: false }),
      supabase.from(TABLE.messages).select('*').order('created_at', { ascending: false }),
      supabase.from(TABLE.subscribers).select('*').order('created_at', { ascending: false }),
    ]);
    if (r.error || m.error || s.error) setError('Could not load submissions. Check your connection and try again.');
    setData({
      requests: (r.data as Submission[]) ?? [],
      messages: (m.data as Submission[]) ?? [],
      subscribers: (s.data as Submission[]) ?? [],
    });
    setLoading(false);
  }, [supabase]);

  useEffect(() => {
    load();
  }, [load]);

  const rows = data[tab];
  const counts = useMemo(() => {
    const c = { all: rows.length, new: 0, in_progress: 0, done: 0 };
    rows.forEach((r) => c[r.status]++);
    return c;
  }, [rows]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter(
      (r) =>
        (filter === 'all' || r.status === filter) &&
        (!q || [r.name, r.email, r.message, r.service_type].some((v) => v?.toLowerCase().includes(q))),
    );
  }, [rows, filter, query]);

  const setStatus = async (row: Submission, status: Status) => {
    const prev = data;
    setData((d) => ({ ...d, [tab]: d[tab].map((r) => (r.id === row.id ? { ...r, status } : r)) }));
    const { error } = await supabase.from(TABLE[tab]).update({ status }).eq('id', row.id);
    if (error) {
      setData(prev);
      setError('Could not update the status. Please try again.');
    }
  };

  const remove = async (row: Submission) => {
    if (!window.confirm(`Delete the submission from ${row.name || row.email}? This can't be undone.`)) return;
    const prev = data;
    setData((d) => ({ ...d, [tab]: d[tab].filter((r) => r.id !== row.id) }));
    const { error } = await supabase.from(TABLE[tab]).delete().eq('id', row.id);
    if (error) {
      setData(prev);
      setError('Could not delete the submission. Please try again.');
    }
  };

  const exportCsv = () => {
    const cols = tab === 'requests'
      ? ['created_at', 'status', 'name', 'email', 'service_type', 'budget', 'timeline', 'message']
      : tab === 'subscribers'
      ? ['created_at', 'status', 'name', 'email', 'source']
      : ['created_at', 'status', 'name', 'email', 'message'];
    const esc = (v: unknown) => {
      let s = String(v ?? '');
      // Neutralize CSV formula injection: a leading =,+,-,@ (or tab/CR) makes
      // Excel/Sheets execute the cell. Prefix with a single quote so it's text.
      if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
      return `"${s.replace(/"/g, '""')}"`;
    };
    const csv = [cols.join(','), ...visible.map((r) => cols.map((c) => esc(r[c as keyof Submission])).join(','))].join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `${TABLE[tab]}-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const newTotal =
    data.requests.filter((r) => r.status === 'new').length +
    data.messages.filter((r) => r.status === 'new').length +
    data.subscribers.filter((r) => r.status === 'new').length;

  return (
    <div>
      <section>
        <h1 className="font-display text-2xl font-semibold sm:text-3xl">Submissions</h1>
        <p className="mt-1 text-sm text-fg/72">
          {newTotal === 0 ? 'Nothing new to review.' : `${newTotal} new ${newTotal === 1 ? 'submission' : 'submissions'} to review.`}
        </p>
      </section>

      <div role="tablist" aria-label="Submission type" className="mt-6 flex gap-2">
        {(['requests', 'messages', 'subscribers'] as Tab[]).map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={tab === t}
            onClick={() => {
              setTab(t);
              setFilter('all');
            }}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${tab === t ? 'bg-fg text-bg' : 'bg-contrast/[0.06] text-fg/75 hover:bg-contrast/10'}`}
          >
            {t === 'requests' ? 'Project requests' : t === 'messages' ? 'Messages' : 'Subscribers'}
            <span className={`ml-2 ${tab === t ? 'text-bg/60' : 'text-fg/65'}`}>{data[t].length}</span>
          </button>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <div className="flex flex-wrap gap-1.5">
          {(['all', 'new', 'in_progress', 'done'] as const).map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              aria-pressed={filter === s}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${filter === s ? 'border-brand-400 bg-brand-500/20 text-fg' : 'border-contrast/10 text-fg/65 hover:border-contrast/25'}`}
            >
              {s === 'all' ? 'All' : STATUS_LABEL[s]} <span className="text-fg/65">{counts[s]}</span>
            </button>
          ))}
        </div>
        <div className="relative ml-auto w-full sm:w-64">
          <Search size={15} aria-hidden className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-fg/40" />
          <input
            type="search"
            aria-label="Search submissions"
            placeholder="Search name, email or message"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-full border border-contrast/10 bg-contrast/[0.04] py-2 pl-9 pr-4 text-sm placeholder:text-fg/40 focus:border-brand-400 focus:outline-none"
          />
        </div>
        <button onClick={load} className="inline-flex items-center gap-1.5 rounded-full border border-contrast/10 px-3 py-2 text-xs font-medium text-fg/75 hover:border-contrast/25">
          <RefreshCw size={14} aria-hidden className={loading ? 'animate-spin' : ''} /> Refresh
        </button>
        <button
          onClick={exportCsv}
          disabled={!visible.length}
          className="inline-flex items-center gap-1.5 rounded-full border border-contrast/10 px-3 py-2 text-xs font-medium text-fg/75 hover:border-contrast/25 disabled:opacity-40"
        >
          <Download size={14} aria-hidden /> Export CSV
        </button>
      </div>

      {error && <p role="alert" className="mt-5 rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">{error}</p>}

      <ul className="mt-6 space-y-3">
        {!loading && visible.length === 0 && (
          <li className="rounded-2xl border border-dashed border-contrast/10 px-6 py-14 text-center text-sm text-fg/70">
            {rows.length === 0
              ? tab === 'requests'
                ? 'No project requests yet. They will appear here when someone uses the "Start a project" form.'
                : tab === 'subscribers'
                ? 'No subscribers yet. Emails appear here when someone downloads the security checklist.'
                : 'No messages yet.'
              : 'No submissions match this filter.'}
          </li>
        )}
        {visible.map((r) => (
          <SubmissionCard key={r.id} row={r} tab={tab} onStatus={(s) => setStatus(r, s)} onDelete={() => remove(r)} />
        ))}
      </ul>
    </div>
  );
}

function SubmissionCard({ row, tab, onStatus, onDelete }: { row: Submission; tab: Tab; onStatus: (s: Status) => void; onDelete: () => void }) {
  const [open, setOpen] = useState(false);
  const msg = row.message ?? '';
  const long = msg.length > 280;
  const subject =
    tab === 'requests'
      ? `Re: your ${row.service_type || 'project'} request`
      : tab === 'subscribers'
      ? 'Your website security checklist'
      : 'Re: your message to GraceGate';
  const details =
    tab === 'requests'
      ? [row.service_type, row.budget && `Budget: ${row.budget}`, row.timeline && `Timeline: ${row.timeline}`].filter(Boolean)
      : tab === 'subscribers'
      ? [row.source && `Source: ${row.source}`].filter(Boolean)
      : [];

  return (
    <li className="rounded-2xl border border-contrast/[0.08] bg-surface p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-semibold text-fg">{row.name || '—'}</p>
          <a href={`mailto:${row.email}`} className="break-all text-sm text-accent-weak hover:underline">{row.email}</a>
        </div>
        <div className="flex items-center gap-2">
          <time dateTime={row.created_at} className="text-xs text-fg/65">{dateFmt.format(new Date(row.created_at))}</time>
          <label className="sr-only" htmlFor={`status-${row.id}`}>Status</label>
          <select
            id={`status-${row.id}`}
            value={row.status}
            onChange={(e) => onStatus(e.target.value as Status)}
            className={`rounded-full border px-3 py-1 text-xs font-medium focus:outline-none ${STATUS_STYLE[row.status]}`}
          >
            {(Object.keys(STATUS_LABEL) as Status[]).map((s) => (
              <option key={s} value={s} className="bg-surface text-fg">{STATUS_LABEL[s]}</option>
            ))}
          </select>
        </div>
      </div>

      {details.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {details.map((d) => (
            <span key={d as string} className="rounded-full bg-contrast/[0.06] px-2.5 py-1 text-xs text-fg/75">{d}</span>
          ))}
        </div>
      )}

      {msg && (
        <p className={`mt-3 whitespace-pre-wrap break-words text-sm leading-relaxed text-fg/80 ${long && !open ? 'line-clamp-4' : ''}`}>{msg}</p>
      )}
      {long && (
        <button onClick={() => setOpen((o) => !o)} className="mt-1 text-xs font-medium text-fg/72 hover:text-fg">
          {open ? 'Show less' : 'Show full message'}
        </button>
      )}

      <div className="mt-4 flex flex-wrap gap-2 border-t border-contrast/[0.06] pt-4">
        <a
          href={`mailto:${row.email}?subject=${encodeURIComponent(subject)}`}
          onClick={() => row.status === 'new' && onStatus('in_progress')}
          className="inline-flex items-center gap-1.5 rounded-full bg-brand-600 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-500"
        >
          <Mail size={14} aria-hidden /> Reply by email
        </a>
        <button onClick={onDelete} className="ml-auto inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium text-fg/70 hover:bg-red-500/10 hover:text-red-200">
          <Trash2 size={14} aria-hidden /> Delete
        </button>
      </div>
    </li>
  );
}
