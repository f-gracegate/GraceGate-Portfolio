import type { MetadataRoute } from 'next';
import { caseStudySlugs } from '@/lib/data';

const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://gracegateportfolio.vercel.app';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const caseStudies: MetadataRoute.Sitemap = caseStudySlugs().map((slug) => ({
    url: `${SITE}/work/${slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));
  return [
    { url: `${SITE}/`, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    ...caseStudies,
    { url: `${SITE}/resources/security-checklist`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE}/privacy`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE}/terms`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
  ];
}
