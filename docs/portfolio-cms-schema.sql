-- GraceGate Portfolio CMS — schema applied to Supabase (reference copy).
-- The site reads published rows; only admins (private.admins) can change them.

create table if not exists public.portfolio_items (
  id           text primary key,
  title        text not null,
  client       text not null,
  category     text not null check (category in ('Flyers','Logos & Branding','Websites & Apps','Motion Graphics','Cybersecurity')),
  tag          text not null default '',
  description  text not null default '',
  src          text not null,
  video        text,
  has_audio    boolean not null default false,
  width        integer not null default 1200,
  height       integer not null default 900,
  fit          text not null default 'cover' check (fit in ('cover','contain')),
  technologies text[] not null default '{}',
  repo_url     text,
  published    boolean not null default true,
  sort_order   integer not null default 0,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

alter table public.portfolio_items enable row level security;
-- Public reads published items; admins read/write everything.
create policy "Published items are public" on public.portfolio_items for select to anon, authenticated using (published);
create policy "Admins read all items"   on public.portfolio_items for select to authenticated using ((select private.is_admin()));
create policy "Admins insert items"     on public.portfolio_items for insert to authenticated with check ((select private.is_admin()));
create policy "Admins update items"     on public.portfolio_items for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "Admins delete items"     on public.portfolio_items for delete to authenticated using ((select private.is_admin()));

-- Public storage bucket "portfolio" for uploaded images and videos.
-- Public read; only admins can upload, change or delete files (storage.objects policies).
