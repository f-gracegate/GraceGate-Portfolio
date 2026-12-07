import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { CONTACT } from '@/lib/data';

// Runs server-side only; the Resend key is never exposed to the browser.
export const runtime = 'nodejs';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request.' }, { status: 400 });
  }

  // Spam guards mirroring the form: a honeypot and a minimum time-to-submit.
  if (clean(body.company, 100)) return NextResponse.json({ ok: true, skipped: 'bot' });
  const elapsed = typeof body.elapsedMs === 'number' ? body.elapsedMs : 0;
  if (elapsed > 0 && elapsed < 1500) return NextResponse.json({ ok: true, skipped: 'fast' });

  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const service = clean(body.service_type, 120) || 'Not specified';
  const budget = clean(body.budget, 60) || 'Not specified';
  const timeline = clean(body.timeline, 60) || 'Not specified';
  const message = clean(body.message, 5000);

  if (name.length < 2 || !EMAIL_RE.test(email) || message.length < 10) {
    return NextResponse.json({ ok: false, error: 'Invalid submission.' }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  // Not configured yet: don't fail the submission, just skip the email.
  if (!apiKey) return NextResponse.json({ ok: true, skipped: 'not-configured' });

  const to = process.env.LEADS_TO || CONTACT.email;
  const from = process.env.RESEND_FROM || 'GraceGate Leads <onboarding@resend.dev>';

  const rows: [string, string][] = [
    ['Name', name],
    ['Email', email],
    ['Service', service],
    ['Budget', budget],
    ['Timeline', timeline],
  ];
  const html = `
    <div style="font-family:ui-sans-serif,system-ui,sans-serif;max-width:560px;margin:0 auto;color:#111">
      <h2 style="margin:0 0 16px">New project enquiry</h2>
      <table style="border-collapse:collapse;width:100%;font-size:14px">
        ${rows
          .map(
            ([k, v]) =>
              `<tr><td style="padding:6px 12px 6px 0;color:#666;white-space:nowrap">${k}</td><td style="padding:6px 0"><strong>${escapeHtml(v)}</strong></td></tr>`,
          )
          .join('')}
      </table>
      <p style="margin:18px 0 6px;color:#666;font-size:14px">Message</p>
      <div style="white-space:pre-wrap;font-size:14px;line-height:1.6;border-left:3px solid #7414e0;padding:4px 0 4px 14px">${escapeHtml(
        message,
      )}</div>
    </div>`;
  const text = `New project enquiry\n\nName: ${name}\nEmail: ${email}\nService: ${service}\nBudget: ${budget}\nTimeline: ${timeline}\n\nMessage:\n${message}`;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `New enquiry — ${name} (${service})`,
      html,
      text,
    });
    if (error) {
      console.error('Resend send failed:', error);
      return NextResponse.json({ ok: false, error: 'Email not sent.' }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('Lead email error:', err);
    return NextResponse.json({ ok: false, error: 'Email not sent.' }, { status: 500 });
  }
}
