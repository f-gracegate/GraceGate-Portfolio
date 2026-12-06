import { PORTFOLIO_ITEMS as STATIC_ITEMS } from '@/lib/data';
import type { PortfolioItem } from '@/lib/types';
import { rowToItem, type PortfolioRow } from '@/lib/portfolioShared';

/**
 * Published portfolio items for the public site.
 * Reads from Supabase (cached, revalidated once a minute). If the database
 * is unreachable or empty, falls back to the items shipped in the code so the
 * site always renders.
 */
export async function getPortfolioItems(): Promise<PortfolioItem[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return STATIC_ITEMS;
  try {
    const res = await fetch(
      `${url}/rest/v1/portfolio_items?select=*&published=eq.true&order=sort_order.asc`,
      { headers: { apikey: key, authorization: `Bearer ${key}` }, next: { revalidate: 60 } },
    );
    if (!res.ok) return STATIC_ITEMS;
    const rows = (await res.json()) as PortfolioRow[];
    if (!Array.isArray(rows) || rows.length === 0) return STATIC_ITEMS;
    return rows.map(rowToItem);
  } catch {
    return STATIC_ITEMS;
  }
}
