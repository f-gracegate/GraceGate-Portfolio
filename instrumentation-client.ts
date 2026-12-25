import * as Sentry from '@sentry/nextjs';

// Client-side Sentry (browser). The DSN is a public client key by design.
Sentry.init({
  dsn: 'https://ee807f6cf7ee920b59b6dd5898fa4746@o4512664319295488.ingest.us.sentry.io/4512664336400384',
  // Capture 100% of traces in dev, 10% in production.
  tracesSampleRate: process.env.NODE_ENV === 'development' ? 1.0 : 0.1,
});

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
