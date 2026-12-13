import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen, Calendar, Clock } from 'lucide-react';
import { CASE_STUDIES } from '@/lib/tatvium-data';
import { buildBreadcrumbSchema } from '@/lib/tatvium-schema';
import { resolveSiteUrl } from '@/lib/tatvium-utils';
import { MEDIA_ASSETS } from '@/components/MediaRegistry';
import { ClosingCtaBanner } from '@/components/ClosingCtaBanner';

const INSIGHTS_DESCRIPTION =
  'Read Tatvium case studies and engineering guides covering restaurant management software in India, custom e-commerce speed, gym retention, and Core Web Vitals.';

export const metadata: Metadata = {
  title: 'Case Studies & Engineering Guides — Tatvium',
  description: INSIGHTS_DESCRIPTION,
  alternates: { canonical: '/insights' },
  openGraph: {
    title: 'Case Studies & Engineering Guides — Tatvium',
    description: INSIGHTS_DESCRIPTION,
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Tatvium Case Studies & Engineering Guides',
      },
    ],
  },
};

function resolveStudyImage(key: (typeof CASE_STUDIES)[number]['imageKey']) {
  if (key === 'architecture') return MEDIA_ASSETS.heroArchitecture;
  return MEDIA_ASSETS.products[key];
}

export default function InsightsIndexPage() {
  const baseUrl = resolveSiteUrl({
    APP_URL: process.env.APP_URL,
    VERCEL_PROJECT_PRODUCTION_URL: process.env.VERCEL_PROJECT_PRODUCTION_URL,
    VERCEL_URL: process.env.VERCEL_URL,
  });

  const collectionJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'Tatvium Case Studies & Engineering Guides',
        description: INSIGHTS_DESCRIPTION,
        url: `${baseUrl}/insights`,
      },
      buildBreadcrumbSchema(baseUrl, [
        { name: 'Home', path: '/' },
        { name: 'Case Studies & Guides', path: '/insights' },
      ]),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />

      {/* Editorial Header */}
      <section className="bg-[#F5F5F7] pt-14 pb-14 sm:pt-20 sm:pb-16 border-b border-[#00000029]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-[14px] font-semibold tracking-[-0.016em] text-[#00224D]">
              Case Studies &amp; Engineering Guides
            </p>

            <h1 className="mt-3 font-display text-[32px] sm:text-[48px] lg:text-[56px] font-semibold leading-[1.13] lg:leading-[1.07] tracking-[0.002em] lg:tracking-[-0.005em] text-[#1D1D1F] text-balance">
              Documented software outcomes &amp; technical{' '}
              <span className="text-[#0071E3]">playbooks.</span>
            </h1>

            <p className="mt-5 font-display text-[18px] sm:text-[21px] font-normal leading-[1.28] tracking-[0.011em] text-[#313131]">
              Real architectural breakdowns from our Noida engineering studio—covering
              restaurant management software in India, high-speed custom e-commerce, gym
              member retention systems, and mobile Core Web Vitals.
            </p>
          </div>
        </div>
      </section>

      {/* Articles & Case Studies Grid */}
      <section className="bg-[#F5F5F7] py-14 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {CASE_STUDIES.map((study) => {
              const imageSrc = resolveStudyImage(study.imageKey);

              return (
                <article
                  key={study.slug}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#00000029] bg-[#FFFFFF] transition-colors duration-200 hover:border-[#0071E3]"
                >
                  <Link
                    href={`/insights/${study.slug}`}
                    className="relative aspect-[16/9] w-full overflow-hidden bg-[#000000] block"
                  >
                    <Image
                      src={imageSrc}
                      alt={study.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      referrerPolicy="no-referrer"
                      className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#000000]/75 via-transparent to-transparent"
                    />
                    <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-2 text-[12px] text-[#FFFFFF]">
                      <span className="font-semibold text-[#66B2FF]">
                        {study.type} · {study.category}
                      </span>
                      <span className="font-display text-[18px] font-semibold tabular-nums text-[#FFFFFF]">
                        {study.impactMetric}
                      </span>
                    </div>
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex flex-wrap items-center gap-4 text-[12px] text-[#444445]">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-[#00224D]" aria-hidden="true" />
                          <span>{study.publishedAt}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 text-[#00224D]" aria-hidden="true" />
                          <span>{study.readTime}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <BookOpen className="h-3.5 w-3.5 text-[#00224D]" aria-hidden="true" />
                          <span>{study.authorName}</span>
                        </span>
                      </div>

                      <h2 className="mt-3 font-display text-[24px] sm:text-[28px] font-normal leading-[1.14] tracking-[0.007em] text-[#1D1D1F]">
                        <Link
                          href={`/insights/${study.slug}`}
                          className="transition-colors duration-200 hover:text-[#0066CC]"
                        >
                          {study.title}
                        </Link>
                      </h2>

                      <p className="mt-2.5 text-[15px] leading-[1.47] text-[#313131]">
                        {study.excerpt}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#00000029] flex items-center justify-between gap-3">
                      <span className="text-[12px] font-medium text-[#444445]">
                        {study.clientIndustry}
                      </span>
                      <Link
                        href={`/insights/${study.slug}`}
                        className="group/link inline-flex items-center gap-1.5 text-[14px] font-semibold tracking-[-0.016em] text-[#0066CC] whitespace-nowrap transition-colors duration-200 hover:text-[#0076DF]"
                      >
                        <span>Read {study.type}</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <ClosingCtaBanner
        headline="Want similar results engineered for your business?"
        subcopy="Can we connect so you can know more about deploying a custom system or turnkey Tatvium product?"
        ctaLabel="Explore Your Blueprint"
      />
    </>
  );
}
