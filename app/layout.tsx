import type { Metadata, Viewport } from 'next';
import { Poppins, Montserrat, JetBrains_Mono } from 'next/font/google';
import Providers from '@/components/Providers';
import RevealObserver from '@/components/RevealObserver';
import StructuredData from '@/components/StructuredData';
import ContentProtection from '@/components/ContentProtection';
import { getSiteSettings } from '@/lib/settings';
import './globals.css';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';

const poppins = Poppins({
  subsets: ['latin'],
  // 700 isn't used anywhere (headings are 600); dropping it saves a font file.
  weight: ['400', '500', '600'],
  variable: '--font-poppins',
  display: 'swap',
});
const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-montserrat', display: 'swap' });
// Only used for small labels further down the page, so it isn't preloaded.
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains', display: 'swap', preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://gracegateportfolio.vercel.app'),
  title: {
    default: 'GraceGate — Francis Amoako · Design, Development, Motion & Cybersecurity',
    template: '%s · GraceGate',
  },
  description:
    'GraceGate is the studio of Francis Amoako, offering UI/UX design, websites, mobile apps, flyers, branding, motion graphics and cybersecurity.',
  keywords: [
    'GraceGate',
    'Francis Amoako',
    'UI/UX design',
    'graphic design',
    'flyers',
    'motion graphics',
    'cybersecurity',
    'penetration testing',
    'vulnerability assessment',
    'web development',
    'Accra',
    'Ghana',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: 'GraceGate',
    url: '/',
    locale: 'en_GH',
    title: 'GraceGate — Francis Amoako · Design, Development, Motion & Cybersecurity',
    description:
      'I design it, build it, animate it and secure it. UI/UX, websites, mobile apps, flyers, motion graphics and cybersecurity. Powered by GraceGate Technologies.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GraceGate — Francis Amoako · Design, Development, Motion & Cybersecurity',
    description:
      'I design it, build it, animate it and secure it. UI/UX, websites, mobile apps, motion graphics and cybersecurity.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#05030a' },
    { media: '(prefers-color-scheme: light)', color: '#f6f4fb' },
  ],
};

// Runs before paint so a stored theme choice applies with no flash of the
// wrong theme. No stored choice falls through to the CSS prefers-color-scheme.
const themeInit = `(function(){try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark'){document.documentElement.dataset.theme=t;}}catch(e){}})();`;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings();
  return (
    <html lang="en" className={`${poppins.variable} ${montserrat.variable} ${jetbrains.variable}`}>
      <body className="font-sans">
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <ContentProtection enabled={settings.contentProtection} />
        <a
          href="#main-content"
          className="sr-only rounded-lg bg-fg px-4 py-2 text-sm font-semibold text-bg focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100]"
        >
          Skip to content
        </a>
        <StructuredData />
        <RevealObserver />
        <Providers>{children}</Providers>
        {/* Privacy-friendly, cookieless analytics (aggregate traffic + Core Web Vitals). */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
