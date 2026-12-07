<div align="center">
  <img src="public/brand/gracegate-logo.png" alt="GraceGate" width="220" />

  <p><strong>Francis Amoako — design, development, motion &amp; cybersecurity</strong><br/>
  Powered by GraceGate Technologies</p>
</div>

## Overview

The GraceGate portfolio site, built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS v4**, **Motion** for animation and **Supabase** for data and auth.

Features:

- Responsive dark design with a scroll-driven 3D work showcase and section reveals
- Portfolio projects and editable site content loaded from Supabase
- Project enquiry form that saves to Supabase, with a `localStorage` fallback when Supabase isn't configured and spam deterrents (honeypot, minimum submit time, length limits)
- Admin dashboard (Supabase Auth) to manage content, portfolio items and enquiries
- Privacy Policy and Terms pages
- SEO: sitemap, robots, a generated Open Graph image and Schema.org structured data
- Privacy-friendly, cookieless analytics (Vercel Analytics + Speed Insights)
- Accessibility: WCAG-minded contrast, visible focus states and full `prefers-reduced-motion` support
- Security headers (CSP, HSTS and more) configured in `vercel.json`

## Getting started

**Prerequisites:** Node.js 20+

```bash
npm install
npm run dev
```

Open http://localhost:3000.

### Environment

Copy `.env.example` to `.env.local` and set your Supabase project (used to store enquiries and load content):

```
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

Set `NEXT_PUBLIC_SITE_URL` to your production URL so canonical links, the sitemap and social previews resolve correctly.

## Scripts

| Command                | Description                          |
| ---------------------- | ------------------------------------ |
| `npm run dev`          | Start the dev server                 |
| `npm run build`        | Production build                     |
| `npm start`            | Serve the production build           |
| `npm run typecheck`    | Type-check with the TypeScript compiler |
| `npm run lint`         | Lint with ESLint                     |
| `npm run format`       | Format the codebase with Prettier    |
| `npm run format:check` | Check formatting without writing     |

## Structure

```
app/            Layout, global styles, routes (home, privacy, terms), SEO
                routes (sitemap, robots, manifest, opengraph-image) and
                not-found / error / loading states
components/     Page sections, admin dashboard and shared UI/motion primitives
lib/            Content (data.ts), site content, portfolio helpers and the
                Supabase client
public/brand/   GraceGate and GraceGate Technologies logos
public/         Project and design imagery
```

Static copy (services, contact details and defaults) lives in `lib/data.ts`; portfolio items and editable site content are stored in Supabase and managed from the admin dashboard.

## Deployment

The site is deployed on **Vercel**, which builds on every push and pull request. Set the environment variables above in the Vercel project settings.
