import {
  SERVICES_DATA,
  PRICING,
  PRICING_TIERS,
  EXPERIENCE,
  CERTIFICATIONS,
  EDUCATION,
  ACTIVITIES,
  HERO_DATA,
  METRICS_DATA,
  STATS,
  CONTACT,
  PROFILE,
} from '@/lib/data';
import type {
  SiteContent,
  PricingContent,
  ExperienceContent,
  HeroContent,
  AboutContent,
  TestimonialsContent,
  ServiceItem,
} from '@/lib/siteContentShared';

// Fallbacks built from the content shipped in the code, so the site always
// renders even if the database is unreachable.
const STATIC_PRICING: PricingContent = {
  tiers: [...PRICING_TIERS],
  cards: Object.entries(PRICING).map(([id, c]) => ({
    id,
    label: c.label,
    service: c.service,
    packages: c.packages.map((p) => ({ name: p.name, detail: p.detail, prices: [...p.prices] })),
    extras: c.extras.map((e) => ({
      title: e.title,
      items: e.items.map((it) => [it[0], it[1]] as [string, string]),
    })),
    terms: [...c.terms],
  })),
};

const STATIC_EXPERIENCE: ExperienceContent = {
  jobs: EXPERIENCE.map((j) => ({ role: j.role, org: j.org, period: j.period, points: [...j.points] })),
  certifications: CERTIFICATIONS.map((c) => ({
    title: c.title,
    issuer: c.issuer,
    year: 'year' in c ? c.year : undefined,
    detail: 'detail' in c ? c.detail : undefined,
  })),
  education: { ...EDUCATION },
  activities: [...ACTIVITIES],
};

const STATIC_HERO: HeroContent = {
  pill: 'Available for new projects',
  lines: [
    { text: 'Design it. Build it.', highlight: false },
    { text: 'Animate it.', highlight: false },
    { text: 'Secure it.', highlight: true },
  ],
  description: HERO_DATA.description,
  metrics: METRICS_DATA.map((m) => ({ value: m.value, label: m.label })),
};

const STATIC_ABOUT: AboutContent = {
  title: 'I design it, build it, animate it and secure it.',
  highlight: ['secure'],
  description:
    "I'm Francis Amoako — a Certified Ethical Hacker and KNUST Computer Science graduate who designs, builds and secures digital products end to end. Businesses work with me to get one accountable person who takes an idea from brand and interface through to a fast, secure, production-ready website or app — work that would normally need a designer, a developer and a security consultant.",
  facts: [
    { iconName: 'ShieldCheck', title: 'Certified Ethical Hacker (CEHv11)', text: 'EC-Council · 2022' },
    { iconName: 'GraduationCap', title: 'BSc Computer Science', text: 'KNUST, Class of 2023' },
    { iconName: 'MapPin', title: `${CONTACT.location} · ${CONTACT.timezone}`, text: PROFILE.availability },
  ],
  stats: STATS.map((s) => ({ label: s.label, value: s.value, suffix: s.suffix })),
};

const STATIC_TESTIMONIALS: TestimonialsContent = { visible: false, items: [] };

const FALLBACK: SiteContent = {
  services: SERVICES_DATA,
  pricing: STATIC_PRICING,
  experience: STATIC_EXPERIENCE,
  hero: STATIC_HERO,
  about: STATIC_ABOUT,
  testimonials: STATIC_TESTIMONIALS,
};

/**
 * Editable site content (Services, Pricing, Experience) for the public site.
 * Reads from Supabase (cached, revalidated once a minute). Any section that is
 * missing or empty falls back to the content shipped in the code.
 */
export async function getSiteContent(): Promise<SiteContent> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return FALLBACK;
  try {
    const res = await fetch(`${url}/rest/v1/site_content?select=key,data`, {
      headers: { apikey: key, authorization: `Bearer ${key}` },
      next: { revalidate: 60 },
    });
    if (!res.ok) return FALLBACK;
    const rows = (await res.json()) as { key: string; data: unknown }[];
    if (!Array.isArray(rows)) return FALLBACK;
    const byKey = new Map(rows.map((r) => [r.key, r.data]));

    const services = byKey.get('services') as { items?: ServiceItem[] } | undefined;
    const pricing = byKey.get('pricing') as PricingContent | undefined;
    const experience = byKey.get('experience') as ExperienceContent | undefined;
    const hero = byKey.get('hero') as HeroContent | undefined;
    const about = byKey.get('about') as AboutContent | undefined;
    const testimonials = byKey.get('testimonials') as TestimonialsContent | undefined;

    return {
      services: services?.items?.length ? services.items : FALLBACK.services,
      pricing: pricing?.cards?.length ? pricing : FALLBACK.pricing,
      experience: experience?.jobs?.length ? experience : FALLBACK.experience,
      hero: hero?.lines?.length ? hero : FALLBACK.hero,
      about: about?.title ? about : FALLBACK.about,
      testimonials: testimonials && Array.isArray(testimonials.items) ? testimonials : FALLBACK.testimonials,
    };
  } catch {
    return FALLBACK;
  }
}
