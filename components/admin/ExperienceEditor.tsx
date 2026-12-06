'use client';

import type { SupabaseClient } from '@supabase/supabase-js';
import type { Certification, ExperienceContent, ExperienceJob } from '@/lib/siteContentShared';
import { AddButton, Block, SaveBar, StringList, Text, useSection } from './contentFields';

export default function ExperienceEditor({ supabase }: { supabase: SupabaseClient }) {
  const { data, setData, loading, error, saving, saved, dirty, save, reset } = useSection<ExperienceContent>(supabase, 'experience');

  if (loading) return <p className="text-sm text-white/55">Loading…</p>;
  if (!data) return <p className="text-sm text-white/55">No data to edit.</p>;

  const jobs = data.jobs ?? [];
  const certs = data.certifications ?? [];
  const activities = data.activities ?? [];
  const education = data.education ?? { degree: '', school: '', year: '' };

  const setJobs = (next: ExperienceJob[]) => setData({ ...data, jobs: next });
  const setCerts = (next: Certification[]) => setData({ ...data, certifications: next });
  const moveJob = (i: number, d: -1 | 1) => {
    const j = i + d;
    if (j < 0 || j >= jobs.length) return;
    const next = [...jobs];
    [next[i], next[j]] = [next[j], next[i]];
    setJobs(next);
  };
  const updateJob = (i: number, patch: Partial<ExperienceJob>) => setJobs(jobs.map((x, j) => (j === i ? { ...x, ...patch } : x)));
  const updateCert = (i: number, patch: Partial<Certification>) => setCerts(certs.map((x, j) => (j === i ? { ...x, ...patch } : x)));

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold sm:text-3xl">Experience</h1>
      <p className="mt-1 text-sm text-white/60">Work history, certifications, education and activities.</p>

      {/* Work history */}
      <div className="mt-8 flex items-center justify-between gap-3">
        <h2 className="font-display text-lg font-semibold text-white">Work history</h2>
        <AddButton onClick={() => setJobs([...jobs, { role: '', org: '', period: '', points: [] }])}>Add role</AddButton>
      </div>
      <div className="mt-4 space-y-3">
        {jobs.map((job, i) => (
          <Block
            key={i}
            title={job.role || `Role ${i + 1}`}
            onUp={() => moveJob(i, -1)}
            onDown={() => moveJob(i, 1)}
            upDisabled={i === 0}
            downDisabled={i === jobs.length - 1}
            onRemove={() => setJobs(jobs.filter((_, j) => j !== i))}
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <Text label="Role" value={job.role} onChange={(v) => updateJob(i, { role: v })} />
              <Text label="Period" value={job.period} onChange={(v) => updateJob(i, { period: v })} placeholder="2023 - Present" />
            </div>
            <Text label="Organisation" value={job.org} onChange={(v) => updateJob(i, { org: v })} />
            <StringList label="Highlights" items={job.points ?? []} onChange={(v) => updateJob(i, { points: v })} placeholder="What you did" addLabel="Add highlight" />
          </Block>
        ))}
      </div>

      {/* Certifications */}
      <div className="mt-10 flex items-center justify-between gap-3">
        <h2 className="font-display text-lg font-semibold text-white">Certifications</h2>
        <AddButton onClick={() => setCerts([...certs, { title: '', issuer: '', year: '', detail: '' }])}>Add certification</AddButton>
      </div>
      <div className="mt-4 space-y-3">
        {certs.map((c, i) => (
          <Block key={i} title={c.title || `Certification ${i + 1}`} onRemove={() => setCerts(certs.filter((_, j) => j !== i))}>
            <Text label="Title" value={c.title} onChange={(v) => updateCert(i, { title: v })} />
            <div className="grid gap-3 sm:grid-cols-3">
              <Text label="Issuer" value={c.issuer} onChange={(v) => updateCert(i, { issuer: v })} />
              <Text label="Year" value={c.year ?? ''} onChange={(v) => updateCert(i, { year: v })} />
              <Text label="Detail (optional)" value={c.detail ?? ''} onChange={(v) => updateCert(i, { detail: v })} placeholder="ID / reference" />
            </div>
          </Block>
        ))}
      </div>

      {/* Education */}
      <h2 className="mt-10 font-display text-lg font-semibold text-white">Education</h2>
      <div className="mt-4 rounded-2xl border border-white/[0.08] bg-ink-900 p-4 sm:p-5">
        <div className="space-y-3">
          <Text label="Degree" value={education.degree} onChange={(v) => setData({ ...data, education: { ...education, degree: v } })} />
          <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
            <Text label="School" value={education.school} onChange={(v) => setData({ ...data, education: { ...education, school: v } })} />
            <Text label="Year" value={education.year} onChange={(v) => setData({ ...data, education: { ...education, year: v } })} />
          </div>
        </div>
      </div>

      {/* Activities */}
      <h2 className="mt-10 font-display text-lg font-semibold text-white">Activities</h2>
      <div className="mt-4 rounded-2xl border border-white/[0.08] bg-ink-900 p-4 sm:p-5">
        <StringList label="Activities" items={activities} onChange={(v) => setData({ ...data, activities: v })} placeholder="Programme or event" addLabel="Add activity" />
      </div>

      <SaveBar dirty={dirty} saving={saving} saved={saved} error={error} onSave={save} onReset={reset} />
    </div>
  );
}
