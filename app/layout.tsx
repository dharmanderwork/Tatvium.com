import type { Metadata, Viewport } from 'next';
import { buildOrganizationGraph } from '@/lib/tatvium-schema';
import { resolveSiteUrl } from '@/lib/tatvium-utils';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';
import { SmoothScrollProvider } from '@/components/SmoothScrollProvider';
import './globals.css';

const baseUrl = resolveSiteUrl({
  APP_URL: process.env.APP_URL,
  VERCEL_PROJECT_PRODUCTION_URL: process.env.VERCEL_PROJECT_PRODUCTION_URL,
  VERCEL_URL: process.env.VERCEL_URL,
});

const SITE_DESCRIPTION =
  'Tatvium builds fast custom software, mobile apps, UI/UX design, and ready Restaurant, E-Commerce & Gym management systems for growing businesses.';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#F5F5F7',
};

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'Tatvium — Software Development, Mobile Apps & Business Products',
    template: '%s | Tatvium',
  },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Tatvium',
    title: 'Tatvium — Software Development, Mobile Apps & Business Products',
    description: SITE_DESCRIPTION,
    url: '/',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Tatvium — Custom Software, Mobile Apps, Restaurant, E-Commerce & Gym Software',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tatvium — Software Development, Mobile Apps & Business Products',
    description: SITE_DESCRIPTION,
    images: ['/twitter-image'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = buildOrganizationGraph(baseUrl);

  return (
    <html lang="en">
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-[#F5F5F7] text-[#1D1D1F] font-sans antialiased selection:bg-[#0071E3]/15 selection:text-[#00224D]"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScrollProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <WhatsAppFloat />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
