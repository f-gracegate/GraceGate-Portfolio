export interface SiteSettings {
  /** When true, the public site blocks selection/copy and veils on blur. */
  contentProtection: boolean;
}

const FALLBACK: SiteSettings = { contentProtection: false };

/**
 * Public site settings (currently just the content-protection switch), read
 * from the `settings` row of the site_content table. Cached and revalidated
 * once a minute, like the rest of the site content. Falls back to "off" if the
 * database is unreachable or the row doesn't exist yet.
 */
export async function getSiteSettings(): Promise<SiteSettings> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return FALLBACK;
  try {
    const res = await fetch(`${url}/rest/v1/site_content?select=data&key=eq.settings`, {
      headers: { apikey: key, authorization: `Bearer ${key}` },
      next: { revalidate: 60 },
    });
    if (!res.ok) return FALLBACK;
    const rows = (await res.json()) as { data: { contentProtection?: boolean } | null }[];
    const data = Array.isArray(rows) && rows[0]?.data ? rows[0].data : null;
    return { contentProtection: Boolean(data?.contentProtection) };
  } catch {
    return FALLBACK;
  }
}
