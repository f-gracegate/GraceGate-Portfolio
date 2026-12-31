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

// Best-effort per-IP rate limit. It lives in a single serverless instance's
// memory, so it resets on cold start and isn't shared across instances — it
// blunts naive submission loops but is NOT a substitute for a durable limiter
// (Vercel KV / Upstash / @vercel/firewall) or a CAPTCHA if abuse grows.
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const hits = new Map<string, number[]>();
function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.every((t) => now - t >= RATE_WINDOW_MS)) hits.delete(k);
  }
  return recent.length > RATE_LIMIT;
}

export async function POST(req: Request) {
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: 'Too many requests. Please try again later.' }, { status: 429 });
  }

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

  // Message is optional: the form hands off to WhatsApp, where the conversation
  // continues, so a lead with just name + email + selections is still valuable.
  if (name.length < 2 || !EMAIL_RE.test(email)) {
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
      ${
        message
          ? `<p style="margin:18px 0 6px;color:#666;font-size:14px">Message</p>
      <div style="white-space:pre-wrap;font-size:14px;line-height:1.6;border-left:3px solid #7414e0;padding:4px 0 4px 14px">${escapeHtml(
        message,
      )}</div>`
          : ''
      }
    </div>`;
  const text = `New project enquiry\n\nName: ${name}\nEmail: ${email}\nService: ${service}\nBudget: ${budget}\nTimeline: ${timeline}${message ? `\n\nMessage:\n${message}` : ''}`;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `New enquiry — ${name.replace(/[\r\n\t]+/g, ' ')} (${service.replace(/[\r\n\t]+/g, ' ')})`,
      html,
      text,
    });
    if (error) {
      console.error('Resend send failed:', error);
      return NextResponse.json({ ok: false, error: 'Email not sent.' }, { status: 502 });
    }

    // Best-effort confirmation to the person who enquired. Resend test mode only
    // delivers to the account owner, so until a domain is verified and
    // RESEND_FROM is set this won't reach arbitrary visitors — any failure is
    // logged and never fails the submission (the owner lead above already sent).
    const serviceLine = service !== 'Not specified' ? ` about ${service}` : '';
    try {
      const { error: confirmError } = await resend.emails.send({
        from,
        to: email,
        replyTo: to,
        subject: 'Thanks for reaching out — GraceGate',
        html: `
    <div style="font-family:ui-sans-serif,system-ui,sans-serif;max-width:560px;margin:0 auto;color:#111;font-size:15px;line-height:1.6">
      <p style="margin:0 0 14px">Hi ${escapeHtml(name)},</p>
      <p style="margin:0 0 14px">Thanks for reaching out to GraceGate. I&rsquo;ve received your message${escapeHtml(
        serviceLine,
      )} and I&rsquo;ll get back to you within one business day.</p>
      <p style="margin:0 0 14px">If it&rsquo;s urgent, you can also reach me on WhatsApp or by phone from the site.</p>
      <p style="margin:0">Talk soon,<br/>GraceGate</p>
    </div>`,
        text: `Hi ${name},\n\nThanks for reaching out to GraceGate. I've received your message${serviceLine} and I'll get back to you within one business day.\n\nIf it's urgent, you can also reach me on WhatsApp or by phone from the site.\n\nTalk soon,\nGraceGate`,
      });
      if (confirmError) console.error('Autoresponder skipped:', confirmError);
    } catch (confirmErr) {
      console.error('Autoresponder error:', confirmErr);
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('Lead email error:', err);
    return NextResponse.json({ ok: false, error: 'Email not sent.' }, { status: 500 });
  }
}
