'use client';

import { useEffect } from 'react';
import * as Sentry from '@sentry/nextjs';

// Catches errors thrown in the root layout itself. Must render its own <html>/<body>.
// Uses inline styles so it renders even if the stylesheet failed to load.
export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    Sentry.captureException(error);
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#05030a',
          color: '#ffffff',
          fontFamily: 'ui-sans-serif, system-ui, sans-serif',
          textAlign: 'center',
          padding: '24px',
        }}
      >
        <div>
          <h1 style={{ fontSize: '28px', fontWeight: 600, margin: 0 }}>Something went wrong</h1>
          <p style={{ marginTop: '12px', color: 'rgba(255,255,255,0.7)', fontSize: '15px' }}>
            An unexpected error occurred. Please try again.
          </p>
          <button
            onClick={reset}
            style={{
              marginTop: '28px',
              border: 'none',
              borderRadius: '9999px',
              backgroundColor: '#7414e0',
              color: '#ffffff',
              padding: '14px 28px',
              fontSize: '14px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
