import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'GraceGate — Francis Amoako',
    short_name: 'GraceGate',
    description:
      'The studio of Francis Amoako: UI/UX design, websites, mobile apps, motion graphics and cybersecurity.',
    start_url: '/',
    display: 'standalone',
    background_color: '#05030a',
    theme_color: '#05030a',
    icons: [
      { src: '/icon.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/brand/gracegate-mark.png', sizes: 'any', type: 'image/png' },
    ],
  };
}
