import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Code2,
  Globe,
  Layers,
  MessageCircle,
  Smartphone,
} from 'lucide-react';
import { BRAND_INFO, SERVICES } from '@/lib/tatvium-data';
import { buildServicePageGraph } from '@/lib/tatvium-schema';
import {
  buildQuickConnectWhatsAppUrl,
  getServiceBySlug,
  resolveSiteUrl,
} from '@/lib/tatvium-utils';
import { InteractiveConcierge } from '@/components/InteractiveConcierge';
import { PageFaqSection } from '@/components/PageFaqSection';
import { ClosingCtaBanner } from '@/components/ClosingCtaBanner';

const SERVICE_ICONS = {
  code: Code2,
  smartphone: Smartphone,
  layers: Layers,
  globe: Globe,
} as const;

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: 'Service Not Found' };
  }

  const description = `${service.shortDesc} Engineered by Tatvium (${BRAND_INFO.city}, India) for speed, Core Web Vitals, and lasting growth.`;

  return {
    title: `${service.seoAnchorLabel} — Tatvium`,
    description,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.seoAnchorLabel} — Tatvium`,
      description,
      images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: service.seoAnchorLabel }],
    },
  };
}

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    notFound();
  }

  const baseUrl = resolveSiteUrl({
    APP_URL: process.env.APP_URL,
    VERCEL_PROJECT_PRODUCTION_URL: process.env.VERCEL_PROJECT_PRODUCTION_URL,
    VERCEL_URL: process.env.VERCEL_URL,
  });

  const Icon = SERVICE_ICONS[service.iconKey];
  const connectUrl = buildQuickConnectWhatsAppUrl(service.title);
  const otherServices = SERVICES.filter((item) => item.slug !== service.slug);
  const serviceJsonLd = buildServicePageGraph(baseUrl, service);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      {/* Dedicated Service Hero */}
      <section className="bg-[#FAF3E6] pt-12 pb-16 sm:pt-16 sm:pb-20 border-b border-[#E5D7C1]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#6B5F52] transition-colors hover:text-[#171411]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#A86A3A]" aria-hidden="true" />
            <span>All Tatvium Services</span>
          </Link>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#12100E] text-[#C98A55]">
                  <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <p className="text-xs font-semibold tracking-[0.14em] text-[#A86A3A]">
                  Service {service.number} · {service.timelineEstimate}
                </p>
              </div>

              <h1 className="mt-5 font-serif text-[clamp(2.4rem,4.5vw,3.9rem)] font-semibold leading-[1.06] text-[#15120F] text-balance">
                {service.title}
              </h1>

              <p className="mt-3 text-base sm:text-lg font-medium text-[#3D352D]">
                {service.heroTagline}
              </p>

              <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#574D42]">
                {service.fullDesc}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#blueprint"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#12100E] px-6 py-3 text-sm font-medium text-[#FAF3E6] whitespace-nowrap transition-colors hover:bg-[#29231D]"
                >
                  <span>Build Your {service.title} Blueprint</span>
                  <ArrowRight className="h-4 w-4 text-[#C98A55]" aria-hidden="true" />
                </a>

                <a
                  href={connectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#B98659] px-6 py-3 text-sm font-medium text-[#171411] whitespace-nowrap transition-colors hover:bg-[#F2E6D0]"
                >
                  <MessageCircle className="h-4 w-4 text-[#A86A3A]" aria-hidden="true" />
                  <span>Can We Connect? Know More</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 rounded-2xl border border-[#DFCEB5] bg-[#FFFDF8] p-6 sm:p-7 space-y-5">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#A86A3A]">
                Key Deliverables
              </p>
              <ul className="space-y-3">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#2A241E]">
                    <Check className="h-4 w-4 text-[#A86A3A] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-4 border-t border-[#EFE3D0]">
                <p className="text-xs text-[#6B5F52]">Performance Benchmark</p>
                <p className="mt-1 text-sm font-semibold text-[#171411] tabular-nums">
                  {service.outcomeMetric}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architecture Highlights */}
      <section className="bg-[#12100E] text-[#FAF3E6] py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#C98A55]">
              How Tatvium Engineers {service.title}
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#FAF3E6] text-balance">
              Built for speed, durability, and brand authority.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.architectureHighlights.map((highlight, idx) => (
              <div
                key={highlight.title}
                className="rounded-xl border border-[#2C241D] bg-[#181512] p-6"
              >
                <p className="font-serif text-xl font-medium text-[#C98A55] tabular-nums">
                  0{idx + 1}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-[#FAF3E6]">
                  {highlight.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A89C8E]">
                  {highlight.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Blueprint Concierge pre-scoped to this Service */}
      <section id="blueprint" className="scroll-mt-24 bg-[#FAF3E6] py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <InteractiveConcierge
            initialSlug={service.slug}
            heading={`Tailor your ${service.title.toLowerCase()} scope in seconds.`}
            subcopy="Select the capabilities and timeline that fit your goals—our live blueprint calculator estimates your launch window and connects you directly on WhatsApp."
          />
        </div>
      </section>

      {/* Service-Specific FAQ */}
      <PageFaqSection
        kicker={`${service.title} FAQ`}
        heading={`Common questions about ${service.title.toLowerCase()}.`}
        subcopy="Answers tailored to how Tatvium scopes, delivers, and supports your software."
        faqs={service.faqs}
        variant="sand"
      />

      {/* Related Services */}
      <section className="bg-[#FAF3E6] py-14 border-t border-[#E5D7C1]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#15120F] mb-6">
            Explore Other Tatvium Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {otherServices.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="group rounded-xl border border-[#DFCEB5] bg-[#FFFDF8] p-6 transition-all hover:-translate-y-0.5 hover:border-[#C98A55]"
              >
                <p className="font-serif text-lg font-medium text-[#A86A3A] tabular-nums">
                  {item.number}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-[#171411] group-hover:text-[#A86A3A] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#574D42]">{item.shortDesc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ClosingCtaBanner
        headline={`Ready to explore ${service.title} for your brand?`}
        subcopy="Can we connect so you can know more about timelines, architecture, and next steps?"
        ctaLabel="Connect With Tatvium"
      />
    </>
  );
}
