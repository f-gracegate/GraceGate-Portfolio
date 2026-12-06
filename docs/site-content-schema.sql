-- Editable site sections (Services, Pricing, Experience) for the admin CMS.
-- Reference copy of the schema applied to the Supabase project. Each section is
-- one row whose `data` column holds the section's JSON. The public site reads
-- these rows (cached, revalidated once a minute) and falls back to the content
-- shipped in the code if the table is empty or unreachable.

create table if not exists public.site_content (
  key text primary key,            -- 'hero' | 'about' | 'services' | 'pricing' | 'experience' | 'testimonials'
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.site_content enable row level security;

-- Keep updated_at fresh on every change (shared helper, hardened search_path).
drop trigger if exists site_content_touch on public.site_content;
create trigger site_content_touch
  before update on public.site_content
  for each row execute function public.touch_updated_at();

-- Anyone may read the published content.
drop policy if exists "Site content is public" on public.site_content;
create policy "Site content is public"
  on public.site_content for select
  to anon, authenticated
  using (true);

-- Only admins (private.is_admin()) may change it.
drop policy if exists "Admins insert site content" on public.site_content;
create policy "Admins insert site content"
  on public.site_content for insert
  to authenticated
  with check (private.is_admin());

drop policy if exists "Admins update site content" on public.site_content;
create policy "Admins update site content"
  on public.site_content for update
  to authenticated
  using (private.is_admin())
  with check (private.is_admin());

drop policy if exists "Admins delete site content" on public.site_content;
create policy "Admins delete site content"
  on public.site_content for delete
  to authenticated
  using (private.is_admin());

grant select on public.site_content to anon, authenticated;
grant insert, update, delete on public.site_content to authenticated;
