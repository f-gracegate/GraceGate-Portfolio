import type { MetadataRoute } from 'next';

const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://gracegateportfolio.vercel.app';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        // The admin area is private and has no public content to index.
        disallow: '/admin',
      },
    ],
    sitemap: `${SITE}/sitemap.xml`,
    // The host directive expects a bare domain, not a URL with a scheme.
    host: new URL(SITE).host,
  };
}
