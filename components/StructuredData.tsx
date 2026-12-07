import { CONTACT } from '@/lib/data';

const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://gracegateportfolio.vercel.app';

/**
 * Schema.org JSON-LD describing the person and the studio, so search engines and
 * AI agents can represent the site accurately. Only facts already shown on the site.
 */
export default function StructuredData() {
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${SITE}/#person`,
        name: 'Francis Amoako',
        url: SITE,
        jobTitle: 'Designer, Developer & Cybersecurity Specialist',
        email: CONTACT.email,
        telephone: CONTACT.phone,
        address: { '@type': 'PostalAddress', addressLocality: 'Accra', addressCountry: 'GH' },
        sameAs: [CONTACT.whatsapp, CONTACT.snapchat],
      },
      {
        '@type': 'ProfessionalService',
        '@id': `${SITE}/#business`,
        name: 'GraceGate',
        url: SITE,
        image: `${SITE}/opengraph-image`,
        founder: { '@id': `${SITE}/#person` },
        description:
          'The studio of Francis Amoako: UI/UX and graphic design, websites and mobile apps, motion graphics and cybersecurity.',
        email: CONTACT.email,
        telephone: CONTACT.phone,
        areaServed: 'Worldwide',
        address: { '@type': 'PostalAddress', addressLocality: 'Accra', addressCountry: 'GH' },
        knowsAbout: [
          'UI/UX design',
          'Graphic design',
          'Web development',
          'Mobile app development',
          'Motion graphics',
          'Cybersecurity',
          'Penetration testing',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE}/#website`,
        url: SITE,
        name: 'GraceGate',
        publisher: { '@id': `${SITE}/#person` },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // JSON-LD is data, not executable script; content is static and contains no user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
