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
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Tatvium Case Studies & Engineering Guides' }],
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
      <section className="bg-[#FAF3E6] pt-14 pb-14 sm:pt-20 sm:pb-16 border-b border-[#E5D7C1]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#A86A3A]">
                Case Studies &amp; Engineering Guides
              </p>
              <span aria-hidden="true" className="h-px w-10 bg-[#D6BC9C]" />
            </div>

            <h1 className="mt-4 font-serif text-[clamp(2.35rem,4.4vw,3.75rem)] font-semibold leading-[1.08] text-[#15120F] text-balance">
              Documented software outcomes &amp; technical{' '}
              <span className="text-[#A86A3A]">playbooks.</span>
            </h1>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#52483E]">
              Real architectural breakdowns from our Noida engineering studio—covering
              restaurant management software in India, high-speed custom e-commerce, gym
              member retention systems, and mobile Core Web Vitals.
            </p>
          </div>
        </div>
      </section>

      {/* Articles & Case Studies Grid */}
      <section className="bg-[#FAF3E6] py-14 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {CASE_STUDIES.map((study) => {
              const imageSrc = resolveStudyImage(study.imageKey);

              return (
                <article
                  key={study.slug}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#DFCEB5] bg-[#FFFDF8] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C98A55] hover:shadow-[0_22px_50px_-28px_rgba(22,19,16,0.28)]"
                >
                  <Link
                    href={`/insights/${study.slug}`}
                    className="relative aspect-[16/9] w-full overflow-hidden bg-[#1A1714] block"
                  >
                    <Image
                      src={imageSrc}
                      alt={study.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      referrerPolicy="no-referrer"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12100E]/60 via-transparent to-transparent"
                    />
                    <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-2 text-xs text-[#FAF3E6]">
                      <span className="font-semibold tracking-[0.06em] text-[#F0C79E]">
                        {study.type} · {study.category}
                      </span>
                      <span className="font-serif text-lg font-semibold tabular-nums text-[#FAF3E6]">
                        {study.impactMetric}
                      </span>
                    </div>
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex flex-wrap items-center gap-4 text-xs text-[#6B5F52]">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-[#A86A3A]" aria-hidden="true" />
                          <span>{study.publishedAt}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 text-[#A86A3A]" aria-hidden="true" />
                          <span>{study.readTime}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <BookOpen className="h-3.5 w-3.5 text-[#A86A3A]" aria-hidden="true" />
                          <span>{study.authorName}</span>
                        </span>
                      </div>

                      <h2 className="mt-3 font-serif text-2xl font-semibold leading-snug text-[#171411]">
                        <Link
                          href={`/insights/${study.slug}`}
                          className="transition-colors hover:text-[#A86A3A]"
                        >
                          {study.title}
                        </Link>
                      </h2>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#574D42]">
                        {study.excerpt}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#EFE3D0] flex items-center justify-between gap-3">
                      <span className="text-xs font-medium text-[#6B5F52]">
                        {study.clientIndustry}
                      </span>
                      <Link
                        href={`/insights/${study.slug}`}
                        className="group/link inline-flex items-center gap-1.5 text-sm font-semibold text-[#171411] whitespace-nowrap transition-colors hover:text-[#A86A3A]"
                      >
                        <span>Read {study.type}</span>
                        <ArrowRight
                          className="h-4 w-4 text-[#A86A3A] transition-transform duration-200 group-hover/link:translate-x-1"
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
