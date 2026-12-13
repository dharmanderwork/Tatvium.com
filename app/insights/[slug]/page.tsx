import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Calendar, Check, Clock, User } from 'lucide-react';
import { CASE_STUDIES } from '@/lib/tatvium-data';
import { buildCaseStudyGraph } from '@/lib/tatvium-schema';
import { getCaseStudyBySlug, resolveSiteUrl } from '@/lib/tatvium-utils';
import { MEDIA_ASSETS } from '@/components/MediaRegistry';
import { ClosingCtaBanner } from '@/components/ClosingCtaBanner';

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return CASE_STUDIES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getCaseStudyBySlug(slug);
  if (!article) {
    return { title: 'Article Not Found' };
  }

  return {
    title: article.title,
    description: article.metaDescription,
    alternates: { canonical: `/insights/${article.slug}` },
    openGraph: {
      type: 'article',
      publishedTime: article.publishedAt,
      authors: [article.authorName],
      title: article.title,
      description: article.metaDescription,
      images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: article.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.metaDescription,
      images: ['/twitter-image'],
    },
  };
}

function resolveStudyImage(key: (typeof CASE_STUDIES)[number]['imageKey']) {
  if (key === 'architecture') return MEDIA_ASSETS.heroArchitecture;
  return MEDIA_ASSETS.products[key];
}

export default async function CaseStudyDetailPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const article = getCaseStudyBySlug(slug);
  if (!article) {
    notFound();
  }

  const baseUrl = resolveSiteUrl({
    APP_URL: process.env.APP_URL,
    VERCEL_PROJECT_PRODUCTION_URL: process.env.VERCEL_PROJECT_PRODUCTION_URL,
    VERCEL_URL: process.env.VERCEL_URL,
  });

  const articleJsonLd = buildCaseStudyGraph(baseUrl, article);
  const imageSrc = resolveStudyImage(article.imageKey);
  const relatedStudies = CASE_STUDIES.filter((item) => item.slug !== article.slug).slice(0, 2);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <article className="bg-[#F5F5F7]">
        {/* Hero Header */}
        <header className="pt-12 pb-12 sm:pt-16 sm:pb-14 border-b border-[#00000029]">
          <div className="mx-auto max-w-[960px] px-5 sm:px-8">
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 text-[14px] font-medium text-[#0066CC] transition-colors duration-200 hover:text-[#0076DF]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>All Case Studies &amp; Guides</span>
            </Link>

            <div className="mt-6 flex flex-wrap items-center gap-2.5 text-[14px] font-semibold text-[#00224D]">
              <span>{article.type}</span>
              <span aria-hidden="true">·</span>
              <span>{article.category}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#444445] font-normal">{article.clientIndustry}</span>
            </div>

            <h1 className="mt-4 font-display text-[32px] sm:text-[44px] lg:text-[52px] font-semibold leading-[1.1] tracking-[-0.005em] text-[#1D1D1F] text-balance">
              {article.title}
            </h1>

            <p className="mt-4 font-display text-[18px] sm:text-[21px] font-normal leading-[1.3] tracking-[0.011em] text-[#313131]">
              {article.excerpt}
            </p>

            <div className="mt-6 pt-5 border-t border-[#00000029] flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-[#444445]">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#1D1D1F]">
                <User className="h-3.5 w-3.5 text-[#00224D]" aria-hidden="true" />
                <span>
                  {article.authorName} · {article.authorRole}
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-[#00224D]" aria-hidden="true" />
                <time dateTime={article.publishedAt}>{article.publishedAt}</time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#00224D]" aria-hidden="true" />
                <span>{article.readTime}</span>
              </span>
            </div>
          </div>
        </header>

        {/* Visual Showcase + Impact Summary */}
        <div className="mx-auto max-w-[960px] px-5 sm:px-8 py-10 sm:py-12">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-[#00000029] bg-[#000000]">
            <Image
              src={imageSrc}
              alt={article.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              referrerPolicy="no-referrer"
              className="object-cover"
            />
          </div>

          {/* Highlight Box */}
          <div className="mt-8 rounded-3xl border border-[#00000029] bg-[#FFFFFF] p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-4 md:border-r md:border-[#00000029] md:pr-6">
              <p className="text-[12px] font-semibold tracking-[0.04em] uppercase text-[#00224D]">
                Measured Outcome
              </p>
              <p className="mt-2 font-display text-[40px] sm:text-[48px] font-semibold text-[#0071E3] tabular-nums leading-none">
                {article.impactMetric}
              </p>
              <p className="mt-2 text-[14px] text-[#313131] leading-snug">
                {article.impactLabel}
              </p>
            </div>

            <div className="md:col-span-8 space-y-2.5">
              <p className="text-[12px] font-semibold tracking-[0.04em] uppercase text-[#00224D]">
                Key Architectural Takeaways
              </p>
              <ul className="space-y-2">
                {article.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-[14px] text-[#1D1D1F]">
                    <Check
                      className="h-4 w-4 text-[#0071E3] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Long-Form Editorial Body */}
          <div className="mt-10 space-y-9">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-3.5">
                <h2 className="font-display text-[28px] sm:text-[34px] font-semibold leading-[1.2] tracking-[-0.011em] text-[#1D1D1F]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((para) => (
                  <p key={para} className="text-[17px] leading-[1.65] text-[#313131]">
                    {para}
                  </p>
                ))}
              </section>
            ))}
          </div>

          {/* Related Product / Service Action */}
          <div className="mt-12 rounded-3xl bg-[#000000] text-[#FFFFFF] p-7 sm:p-9 border border-white/15 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div>
              <p className="text-[12px] font-semibold tracking-[0.04em] uppercase text-[#66B2FF]">
                Related Tatvium Solution
              </p>
              <h2 className="mt-2 font-display text-[26px] sm:text-[32px] font-semibold leading-[1.15]">
                Ready to evaluate this architecture for your team?
              </h2>
            </div>

            <Link
              href={article.relatedHref}
              className="group inline-flex h-[44px] items-center justify-center gap-2 rounded-full bg-[#0071E3] px-[21px] text-[17px] leading-[1.47] tracking-[-0.022em] font-normal text-[#FFFFFF] whitespace-nowrap transition-colors duration-200 hover:bg-[#0076DF] shrink-0"
            >
              <span>{article.relatedLabel}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </article>

      {/* Related Case Studies */}
      <section className="bg-[#FFFFFF] py-14 border-t border-[#00000029]">
        <div className="mx-auto max-w-[960px] px-5 sm:px-8">
          <h2 className="font-display text-[28px] sm:text-[34px] font-semibold text-[#1D1D1F] mb-6">
            Continue Reading
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedStudies.map((item) => (
              <Link
                key={item.slug}
                href={`/insights/${item.slug}`}
                className="group rounded-3xl border border-[#00000029] bg-[#F5F5F7] p-6 transition-colors duration-200 hover:border-[#0071E3]"
              >
                <p className="text-[12px] font-semibold text-[#00224D]">
                  {item.type} · {item.category}
                </p>
                <h3 className="mt-2 font-display text-[22px] font-semibold text-[#1D1D1F] group-hover:text-[#0066CC] transition-colors duration-200">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.47] text-[#313131]">{item.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ClosingCtaBanner
        headline="Can we connect so you can know more?"
        subcopy="Talk directly with Tatvium’s Noida engineering studio about your software roadmap."
        ctaLabel="Explore Your Blueprint"
      />
    </>
  );
}
