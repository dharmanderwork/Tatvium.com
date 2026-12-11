import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import { BRAND_INFO, PRODUCTS, SERVICES } from '@/lib/tatvium-data';
import { resolveSiteUrl } from '@/lib/tatvium-utils';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';
import { SmoothScrollProvider } from '@/components/SmoothScrollProvider';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const baseUrl = resolveSiteUrl({
  APP_URL: process.env.APP_URL,
  VERCEL_PROJECT_PRODUCTION_URL: process.env.VERCEL_PROJECT_PRODUCTION_URL,
  VERCEL_URL: process.env.VERCEL_URL,
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#FAF3E6',
};

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'Tatvium — Software Development, Mobile Apps & Business Products',
    template: '%s | Tatvium',
  },
  description:
    'Tatvium (tatvium.com) crafts luxury custom software, mobile apps, UI/UX design, and ready-to-deploy Restaurant, E-Commerce, and Gym Management systems.',
  keywords: [
    'Tatvium',
    'tatvium.com',
    'software development company',
    'mobile app creation',
    'custom UI UX design',
    'restaurant management system',
    'table booking software',
    'custom e-commerce store',
    'gym management software',
    'complete business software solutions',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    siteName: 'Tatvium',
    title: 'Tatvium — Software Development, Mobile Apps & Business Products',
    description:
      'Bespoke software development, mobile apps, custom UI/UX design, and flagship Restaurant, E-Commerce, and Gym Management software by Tatvium.',
    url: baseUrl,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tatvium — Software Development & Digital Product Studio',
    description:
      'Technology built around the core of your vision. Explore Tatvium services and turnkey business software products.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

function buildJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${BRAND_INFO.url}/#organization`,
        name: BRAND_INFO.legalName,
        alternateName: BRAND_INFO.name,
        url: BRAND_INFO.url,
        email: BRAND_INFO.email,
        telephone: `+91-${BRAND_INFO.phoneRaw}`,
        sameAs: [BRAND_INFO.instagramUrl, BRAND_INFO.linkedinUrl],
      },
      {
        '@type': 'WebSite',
        '@id': `${BRAND_INFO.url}/#website`,
        url: BRAND_INFO.url,
        name: BRAND_INFO.name,
        publisher: { '@id': `${BRAND_INFO.url}/#organization` },
      },
      {
        '@type': 'ItemList',
        name: 'Tatvium Software Services & Products',
        itemListElement: [
          ...SERVICES.map((service, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            item: {
              '@type': 'Service',
              name: service.title,
              description: service.shortDesc,
              provider: { '@id': `${BRAND_INFO.url}/#organization` },
            },
          })),
          ...PRODUCTS.map((product, index) => ({
            '@type': 'ListItem',
            position: SERVICES.length + index + 1,
            item: {
              '@type': 'SoftwareApplication',
              name: product.name,
              applicationCategory: 'BusinessApplication',
              operatingSystem: 'Web, iOS, Android',
              description: product.summary,
              publisher: { '@id': `${BRAND_INFO.url}/#organization` },
            },
          })),
        ],
      },
    ],
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = buildJsonLd();

  return (
    <html lang="en" className={`${cormorant.variable} ${plusJakarta.variable}`}>
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-[#FAF3E6] text-[#171411] antialiased selection:bg-[#C98A55]/25 selection:text-[#12100E]"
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
