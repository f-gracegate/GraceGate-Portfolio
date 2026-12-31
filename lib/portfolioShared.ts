import type { PortfolioItem, PortfolioCategory } from '@/lib/types';

/** A row of the public.portfolio_items table. */
export interface PortfolioRow {
  id: string;
  title: string;
  client: string;
  category: string;
  tag: string;
  description: string;
  src: string;
  video: string | null;
  has_audio: boolean;
  width: number;
  height: number;
  fit: string;
  technologies: string[] | null;
  repo_url: string | null;
  published: boolean;
  sort_order: number;
}

/** Database row -> the shape the site components expect. */
export function rowToItem(r: PortfolioRow): PortfolioItem {
  return {
    id: r.id,
    title: r.title,
    client: r.client,
    category: r.category as PortfolioCategory,
    tag: r.tag,
    description: r.description,
    src: r.src,
    video: r.video ?? undefined,
    hasAudio: r.has_audio || undefined,
    width: r.width,
    height: r.height,
    fit: r.fit === 'contain' ? 'contain' : 'cover',
    technologies: r.technologies && r.technologies.length ? r.technologies : undefined,
    // Only accept http(s) URLs so an admin-entered value can't become a
    // javascript:/data: href when rendered.
    repoUrl: r.repo_url && /^https?:\/\//i.test(r.repo_url) ? r.repo_url : undefined,
  };
}
