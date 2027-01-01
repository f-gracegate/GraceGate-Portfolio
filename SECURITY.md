# Security

This document tracks the security posture of the GraceGate portfolio
(Next.js + Supabase, deployed on Vercel). It is a living checklist, not a
guarantee.

## Reporting a vulnerability

If you find a security issue, please email **gracefrancis0895@gmail.com**
with the details and steps to reproduce. Do not open a public issue for
anything exploitable. You'll get an acknowledgement within a few days.

## Hardening status

### Done — in code / infrastructure (verified)

- [x] **Row Level Security** enabled on every table; anonymous users can only
      submit leads/contact/subscriptions and read *published* portfolio items +
      public site content. All other reads/writes are gated by an `is_admin()`
      check.
- [x] **Storage uploads** restricted to admins, with a 50 MB size cap and a
      MIME-type allowlist (images + mp4/webm).
- [x] **Security headers**: HSTS, `X-Content-Type-Options: nosniff`,
      `X-Frame-Options: DENY`, CSP with `frame-ancestors 'none'`,
      Referrer-Policy, Permissions-Policy.
- [x] **Lead API rate limiting** (per-IP) in front of the client-side
      honeypot/time guards.
- [x] **Admin-entered repo URLs** restricted to `http(s)` (no `javascript:`/`data:`).
- [x] **Error monitoring** via Sentry (browser events tunnelled same-origin).
- [x] **Automated dependency updates** via Dependabot (weekly npm + Actions PRs).
- [x] **GitHub branch protection** on `main`: PR required, CI (`quality`) must
      pass, linear history, no force-pushes, no deletions.

### To do — account / infrastructure (dashboard actions)

- [ ] **MFA** on every account: primary email, GitHub, Vercel, Supabase.
      The primary email is the master key — protect it first.
- [ ] **Supabase leaked-password protection** (Authentication → Sign In / Providers).
- [ ] **Independent database backups** (enable Supabase backups).
- [ ] **Independent media backups** — Supabase Storage files are **not** included
      in database backups; back up the `portfolio` bucket separately.
- [ ] **Uptime monitoring** — an external monitor pinging the production URL.
- [ ] Rotate API keys (Resend, Supabase) periodically. Keys live only in Vercel
      environment variables — never commit them.

### Considered / optional

- [ ] **Nonce-based CSP** (remove `script-src 'unsafe-inline'`). Deferred: on
      Next.js App Router this forces per-request nonces and dynamic rendering,
      losing static/CDN caching. No known XSS vector currently (no user-generated
      HTML is rendered), so this is defense-in-depth only.
- [ ] **Security Centre** CMS feature (2FA UI, login history, change alerts,
      integrity monitoring, one-click restore) — a separate project.

## Recovery notes

- **Code**: the GitHub repo is the source of truth; `main` is protected.
- **Deployment**: Vercel supports instant rollback, but a deployment rollback
  does **not** restore the database or Storage media — restore those separately
  from their own backups.
- **Incident order**: secure the primary email + admin accounts → revoke
  suspicious sessions/tokens → preserve logs → rotate secrets → restore a clean
  deployment → restore DB/media → fix the root cause → assess data exposure.
