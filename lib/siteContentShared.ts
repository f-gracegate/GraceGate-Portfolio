// Shapes for the editable site sections (Services, Pricing, Experience).
// Safe to import from both client and server code.
import type { ServiceItem } from '@/lib/types';

export type { ServiceItem };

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

export interface PricingCard {
  id: string;
  /** Tab label, e.g. "Websites" */
  label: string;
  /** Service name used to pre-fill the quote request */
  service: string;
  packages: PricingPackage[];
  extras: PricingExtra[];
  terms: string[];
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
  education: Education;
  activities: string[];
}

export interface SiteContent {
  services: ServiceItem[];
  pricing: PricingContent;
  experience: ExperienceContent;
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
