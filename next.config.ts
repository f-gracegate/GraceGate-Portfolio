import type { NextConfig } from 'next';
import { withSentryConfig } from '@sentry/nextjs/config';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  agentRules: false,
  experimental: {
    // Put the site's CSS in the HTML so no separate stylesheet blocks the first paint.
    inlineCss: true,
  },
  images: {
    // WebP only (no AVIF): AVIF roughly doubles Vercel image transformations for
    // quality that's imperceptible here, and WebP is universally supported.
    formats: ['image/webp'],
    // Cache each optimized image for ~31 days so it's reused instead of
    // re-generated (and survives deploys), keeping transformation counts down.
    minimumCacheTTL: 2678400,
    remotePatterns: [
      { protocol: 'https', hostname: 'xqrkxotqhteepramfydu.supabase.co', pathname: '/storage/v1/object/public/**' },
    ],
  },
};

export default withSentryConfig(nextConfig, {
  org: 'gracegateportfolio',
  project: 'gracegate-portfolio',
  // Only print source-map upload logs in CI.
  silent: !process.env.CI,
  // Set SENTRY_AUTH_TOKEN in the build env to upload source maps for readable
  // stack traces; builds still succeed without it.
  authToken: process.env.SENTRY_AUTH_TOKEN,
  widenClientFileUpload: true,
  // Route browser events through a same-origin path so ad/tracker blockers
  // (which block ingest.sentry.io) don't drop client-side error reports.
  tunnelRoute: '/monitoring',
});
