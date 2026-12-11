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

      <article className="bg-[#FAF3E6]">
        {/* Hero Header */}
        <header className="pt-12 pb-12 sm:pt-16 sm:pb-14 border-b border-[#E5D7C1]">
          <div className="mx-auto max-w-[960px] px-5 sm:px-8">
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 text-xs font-medium text-[#6B5F52] transition-colors hover:text-[#171411]"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#A86A3A]" aria-hidden="true" />
              <span>All Case Studies &amp; Guides</span>
            </Link>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-semibold text-[#A86A3A]">
              <span>{article.type}</span>
              <span aria-hidden="true">·</span>
              <span>{article.category}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#6B5F52] font-medium">{article.clientIndustry}</span>
            </div>

            <h1 className="mt-4 font-serif text-[clamp(2.1rem,4.2vw,3.4rem)] font-semibold leading-[1.1] text-[#15120F] text-balance">
              {article.title}
            </h1>

            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#52483E]">
              {article.excerpt}
            </p>

            <div className="mt-6 pt-5 border-t border-[#E4D5BE] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#61564A]">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#171411]">
                <User className="h-3.5 w-3.5 text-[#A86A3A]" aria-hidden="true" />
                <span>
                  {article.authorName} · {article.authorRole}
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-[#A86A3A]" aria-hidden="true" />
                <time dateTime={article.publishedAt}>{article.publishedAt}</time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#A86A3A]" aria-hidden="true" />
                <span>{article.readTime}</span>
              </span>
            </div>
          </div>
        </header>

        {/* Visual Showcase + Impact Summary */}
        <div className="mx-auto max-w-[960px] px-5 sm:px-8 py-10 sm:py-12">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#DFCEB5] bg-[#1A1714]">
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
          <div className="mt-8 rounded-2xl border border-[#DFCEB5] bg-[#FFFDF8] p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-4 md:border-r md:border-[#EFE3D0] md:pr-6">
              <p className="text-xs font-semibold tracking-[0.12em] text-[#A86A3A]">
                Measured Outcome
              </p>
              <p className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-[#171411] tabular-nums leading-none">
                {article.impactMetric}
              </p>
              <p className="mt-2 text-xs sm:text-sm text-[#574D42] leading-snug">
                {article.impactLabel}
              </p>
            </div>

            <div className="md:col-span-8 space-y-2.5">
              <p className="text-xs font-semibold tracking-[0.12em] text-[#A86A3A]">
                Key Architectural Takeaways
              </p>
              <ul className="space-y-2">
                {article.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-[#2A241E]">
                    <Check className="h-4 w-4 text-[#A86A3A] shrink-0 mt-0.5" aria-hidden="true" />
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
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#15120F]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((para) => (
                  <p
                    key={para}
                    className="text-base leading-[1.75] text-[#3F372F]"
                  >
                    {para}
                  </p>
                ))}
              </section>
            ))}
          </div>

          {/* Related Product / Service Action */}
          <div className="mt-12 rounded-2xl bg-[#12100E] text-[#FAF3E6] p-7 sm:p-9 border border-[#2C241D] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#C98A55]">
                Related Tatvium Solution
              </p>
              <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold">
                Ready to evaluate this architecture for your team?
              </h2>
            </div>

            <Link
              href={article.relatedHref}
              className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#C98A55] px-6 py-3 text-sm font-semibold text-[#12100E] whitespace-nowrap transition-colors hover:bg-[#D89B67] shrink-0"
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
      <section className="bg-[#F2E6D0] py-14 border-t border-[#E3D3BA]">
        <div className="mx-auto max-w-[960px] px-5 sm:px-8">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#15120F] mb-6">
            Continue Reading
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedStudies.map((item) => (
              <Link
                key={item.slug}
                href={`/insights/${item.slug}`}
                className="group rounded-xl border border-[#DFCEB5] bg-[#FFFDF8] p-6 transition-all hover:-translate-y-0.5 hover:border-[#C98A55]"
              >
                <p className="text-xs font-semibold text-[#A86A3A]">
                  {item.type} · {item.category}
                </p>
                <h3 className="mt-2 font-serif text-xl font-semibold text-[#171411] group-hover:text-[#A86A3A] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#574D42]">{item.excerpt}</p>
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
