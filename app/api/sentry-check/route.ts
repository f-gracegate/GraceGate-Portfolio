import { NextResponse } from 'next/server';

// TEMPORARY: verifies Sentry captures server errors. Remove after confirming.
export function GET() {
  throw new Error('Sentry setup verification error');
  return NextResponse.json({ ok: true });
}
