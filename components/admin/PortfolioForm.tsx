'use client';

import { useRef, useState } from 'react';
import type { SupabaseClient } from '@supabase/supabase-js';
import { Loader2, Upload, X } from 'lucide-react';
import * as Sentry from '@sentry/nextjs';
import { PORTFOLIO_CATEGORIES } from '@/lib/types';
import type { PortfolioRow } from '@/lib/portfolioShared';

const field =
  'w-full rounded-xl border border-contrast/10 bg-contrast/[0.04] px-3.5 py-2.5 text-sm text-fg placeholder:text-fg/35 focus:border-brand-400 focus:outline-none';
const label = 'mb-1.5 block text-sm font-medium text-fg/75';

function readImageSize(file: File): Promise<{ width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new window.Image();
    img.onload = () => {
      resolve({ width: img.naturalWidth || 1200, height: img.naturalHeight || 900 });
      URL.revokeObjectURL(url);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Could not read that image.'));
    };
    img.src = url;
  });
}

async function uploadFile(supabase: SupabaseClient, file: File): Promise<string> {
  const ext = (file.name.split('.').pop() || 'bin').toLowerCase().replace(/[^a-z0-9]/g, '');
  const path = `items/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from('portfolio').upload(path, file, {
    contentType: file.type || undefined,
    upsert: false,
  });
  if (error) throw error;
  return supabase.storage.from('portfolio').getPublicUrl(path).data.publicUrl;
}

export default function PortfolioForm({
  supabase,
  row,
  nextOrder,
  onClose,
}: {
  supabase: SupabaseClient;
  row: PortfolioRow | null;
  nextOrder: number;
  onClose: (saved: boolean) => void;
}) {
  const isNew = !row;
  const [title, setTitle] = useState(row?.title ?? '');
  const [client, setClient] = useState(row?.client ?? '');
  const [category, setCategory] = useState<string>(row?.category ?? PORTFOLIO_CATEGORIES[0]);
  const [tag, setTag] = useState(row?.tag ?? '');
  const [description, setDescription] = useState(row?.description ?? '');
  const [tech, setTech] = useState((row?.technologies ?? []).join(', '));
  const [repoUrl, setRepoUrl] = useState(row?.repo_url ?? '');
  const [fit, setFit] = useState<string>(row?.fit ?? 'cover');
  const [published, setPublished] = useState(row?.published ?? true);
  const [hasAudio, setHasAudio] = useState(row?.has_audio ?? false);

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const imageName = row?.src ?? '';
  const videoName = row?.video ?? '';

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const dialogRef = useRef<HTMLDivElement>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!title.trim() || !client.trim()) return setError('Title and client are required.');
    if (isNew && !imageFile) return setError('Please choose an image for this item.');

    setBusy(true);
    try {
      let src = row?.src ?? '';
      let width = row?.width ?? 1200;
      let height = row?.height ?? 900;
      let video = row?.video ?? null;

      if (imageFile) {
        const size = await readImageSize(imageFile);
        width = size.width;
        height = size.height;
        src = await uploadFile(supabase, imageFile);
      }
      if (videoFile) {
        video = await uploadFile(supabase, videoFile);
      }

      const payload = {
        title: title.trim(),
        client: client.trim(),
        category,
        tag: tag.trim(),
        description: description.trim(),
        src,
        video,
        has_audio: hasAudio,
        width,
        height,
        fit,
        technologies: tech.split(',').map((t) => t.trim()).filter(Boolean),
        repo_url: repoUrl.trim() || null,
        published,
      };

      if (isNew) {
        const id = `u_${crypto.randomUUID().slice(0, 8)}`;
        const { error } = await supabase.from('portfolio_items').insert([{ id, sort_order: nextOrder, ...payload }]);
        if (error) throw error;
      } else {
        const { error } = await supabase.from('portfolio_items').update(payload).eq('id', row!.id);
        if (error) throw error;
      }
      onClose(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save. Please try again.');
      Sentry.captureException(err, { tags: { area: 'admin', action: isNew ? 'portfolio-create' : 'portfolio-update' } });
      setBusy(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm" onMouseDown={(e) => e.target === e.currentTarget && !busy && onClose(false)}>
      <div ref={dialogRef} role="dialog" aria-modal="true" aria-label={isNew ? 'Add item' : 'Edit item'} className="my-8 w-full max-w-lg rounded-2xl border border-contrast/10 bg-surface p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold">{isNew ? 'Add work' : 'Edit work'}</h2>
          <button onClick={() => !busy && onClose(false)} aria-label="Close" className="rounded-lg p-1.5 text-fg/72 hover:bg-contrast/10 hover:text-fg">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={submit} className="mt-5 space-y-4">
          <div>
            <label className={label} htmlFor="pf-title">Title</label>
            <input id="pf-title" className={field} value={title} onChange={(e) => setTitle(e.target.value)} required />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={label} htmlFor="pf-client">Client</label>
              <input id="pf-client" className={field} value={client} onChange={(e) => setClient(e.target.value)} required />
            </div>
            <div>
              <label className={label} htmlFor="pf-cat">Category</label>
              <select id="pf-cat" className={field} value={category} onChange={(e) => setCategory(e.target.value)}>
                {PORTFOLIO_CATEGORIES.map((c) => <option key={c} value={c} className="bg-surface">{c}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className={label} htmlFor="pf-tag">Tag <span className="font-normal text-fg/40">(short label on the card, e.g. &ldquo;Menu Flyer&rdquo;)</span></label>
            <input id="pf-tag" className={field} value={tag} onChange={(e) => setTag(e.target.value)} />
          </div>
          <div>
            <label className={label} htmlFor="pf-desc">Description</label>
            <textarea id="pf-desc" rows={4} className={field} value={description} onChange={(e) => setDescription(e.target.value)} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={label} htmlFor="pf-tech">Technologies <span className="font-normal text-fg/40">(comma separated)</span></label>
              <input id="pf-tech" className={field} value={tech} onChange={(e) => setTech(e.target.value)} placeholder="Next.js, React" />
            </div>
            <div>
              <label className={label} htmlFor="pf-repo">Repo URL <span className="font-normal text-fg/40">(optional)</span></label>
              <input id="pf-repo" type="url" className={field} value={repoUrl} onChange={(e) => setRepoUrl(e.target.value)} placeholder="https://github.com/..." />
            </div>
          </div>

          {/* Image */}
          <div>
            <label className={label}>Image {isNew && <span className="text-accent-weak">*</span>}</label>
            <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-contrast/15 px-3.5 py-2.5 text-sm text-fg/70 hover:border-brand-400/50">
              <Upload size={15} />
              <span className="truncate">{imageFile ? imageFile.name : imageName ? `Current: ${imageName.split('/').pop()}` : 'Choose an image (PNG, JPG, WebP)'}</span>
              <input type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) { setImageFile(f); } }} />
            </label>
          </div>

          {/* Optional video */}
          <div>
            <label className={label}>Video <span className="font-normal text-fg/40">(optional, for motion work — the image above is its poster)</span></label>
            <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-contrast/15 px-3.5 py-2.5 text-sm text-fg/70 hover:border-brand-400/50">
              <Upload size={15} />
              <span className="truncate">{videoFile ? videoFile.name : videoName ? `Current: ${videoName.split('/').pop()}` : 'Choose an MP4 or WebM'}</span>
              <input type="file" accept="video/mp4,video/webm" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) setVideoFile(f); }} />
            </label>
          </div>

          <div className="flex flex-wrap gap-5 pt-1">
            <label className="flex items-center gap-2 text-sm text-fg/75">
              <input type="checkbox" checked={published} onChange={(e) => setPublished(e.target.checked)} className="h-4 w-4 accent-brand-500" /> Published (shown on site)
            </label>
            <label className="flex items-center gap-2 text-sm text-fg/75">
              <input type="checkbox" checked={fit === 'contain'} onChange={(e) => setFit(e.target.checked ? 'contain' : 'cover')} className="h-4 w-4 accent-brand-500" /> Logo (fit on white)
            </label>
            {(videoFile || videoName) && (
              <label className="flex items-center gap-2 text-sm text-fg/75">
                <input type="checkbox" checked={hasAudio} onChange={(e) => setHasAudio(e.target.checked)} className="h-4 w-4 accent-brand-500" /> Video has sound
              </label>
            )}
          </div>

          {error && <p role="alert" className="rounded-xl border border-red-400/30 bg-red-500/10 px-3.5 py-2.5 text-sm text-red-200">{error}</p>}

          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => !busy && onClose(false)} className="rounded-full border border-contrast/15 px-5 py-2.5 text-sm font-semibold text-fg/80 hover:border-contrast/30">Cancel</button>
            <button type="submit" disabled={busy} className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-500 disabled:opacity-60">
              {busy && <Loader2 size={15} className="animate-spin" />}
              {busy ? 'Saving…' : isNew ? 'Add item' : 'Save changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
