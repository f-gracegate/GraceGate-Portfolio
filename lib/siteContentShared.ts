// Shapes for the editable site sections (Services, Pricing, Experience).
// Safe to import from both client and server code.
import type { ServiceItem, TestimonialItem } from '@/lib/types';

export type { ServiceItem, TestimonialItem };

export interface PricingPackage {
  name: string;
  detail: string;
  /** One price per tier, in the same order as PricingContent.tiers */
  prices: string[];
}

export interface PricingExtra {
  title: string;
  /** [label, value] pairs, e.g. ["Extra page", "from GHS 300"] */
  items: [string, string][];
}

export interface PricingBreakdownItem {
  name: string;
  cost: number;
  /** Plain-language explanation of what this step covers */
  covers: string;
}

export interface PricingBreakdown {
  /** Which package this breaks down, e.g. "a standard app build" */
  intro: string;
  total: number;
  currency: string;
  items: PricingBreakdownItem[];
  note?: string;
}

export interface PricingCard {
  id: string;
  /** Tab label, e.g. "Websites" */
  label: string;
  /** Service name used to pre-fill the quote request */
  service: string;
  /** Plain-language explainer for clients: what it is and how to choose */
  blurb?: string;
  packages: PricingPackage[];
  extras: PricingExtra[];
  terms: string[];
  /** Optional "where your budget goes" cost breakdown of a headline package */
  breakdown?: PricingBreakdown;
}

export interface PricingContent {
  /** Column headers, e.g. ["Individuals", "Small business", "Companies"] */
  tiers: string[];
  cards: PricingCard[];
}

export interface ExperienceJob {
  role: string;
  org: string;
  period: string;
  points: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  year?: string;
  detail?: string;
}

export interface Education {
  degree: string;
  school: string;
  year: string;
}

export interface ExperienceContent {
  jobs: ExperienceJob[];
  certifications: Certification[];
  education?: Education;
  activities: string[];
}

export interface SiteContent {
  services: ServiceItem[];
  pricing: PricingContent;
  experience: ExperienceContent;
  hero: HeroContent;
  about: AboutContent;
  testimonials: TestimonialsContent;
}

/** Icons the Services section can render; must match the map in Services.tsx. */
export const SERVICE_ICON_NAMES = [
  'PenTool',
  'Globe',
  'Smartphone',
  'Palette',
  'Clapperboard',
  'ShieldCheck',
] as const;

export interface HeroLine {
  text: string;
  /** Render this line in the brand colour. */
  highlight: boolean;
}

export interface HeroMetric {
  value: string;
  label: string;
}

export interface HeroContent {
  lines: HeroLine[];
  description: string;
  metrics: HeroMetric[];
}

export interface AboutFact {
  iconName: string;
  title: string;
  text: string;
}

export interface AboutStat {
  label: string;
  value: number;
  suffix: string;
}

export interface AboutContent {
  title: string;
  /** Words within the title to highlight in the brand colour. */
  highlight: string[];
  description: string;
  facts: AboutFact[];
  stats: AboutStat[];
}

export interface TestimonialsContent {
  /** The testimonials section only appears on the site when this is on. */
  visible: boolean;
  items: TestimonialItem[];
}

/** Icons the About fact cards can render; must match the map in About.tsx. */
export const ABOUT_ICON_NAMES = [
  'ShieldCheck',
  'GraduationCap',
  'MapPin',
  'Award',
  'BadgeCheck',
  'Briefcase',
  'Sparkles',
  'Globe',
] as const;
