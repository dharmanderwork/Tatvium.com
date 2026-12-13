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
      images: [
        { url: '/opengraph-image', width: 1200, height: 630, alt: service.seoAnchorLabel },
      ],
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
      <section className="bg-[#F5F5F7] pt-12 pb-16 sm:pt-16 sm:pb-20 border-b border-[#00000029]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[#0066CC] transition-colors duration-200 hover:text-[#0076DF]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>All Tatvium Services</span>
          </Link>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#00224D] text-[#FFFFFF]">
                  <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
                </span>
                <p className="text-[14px] font-semibold tracking-[-0.016em] text-[#00224D]">
                  Service {service.number} · {service.timelineEstimate}
                </p>
              </div>

              <h1 className="mt-5 font-display text-[32px] sm:text-[48px] lg:text-[56px] font-semibold leading-[1.13] lg:leading-[1.07] tracking-[0.002em] lg:tracking-[-0.005em] text-[#1D1D1F] text-balance">
                {service.title}
              </h1>

              <p className="mt-3 font-display text-[20px] sm:text-[24px] font-normal leading-[1.24] text-[#313131]">
                {service.heroTagline}
              </p>

              <p className="mt-4 max-w-2xl text-[15px] sm:text-[16px] leading-[1.5] text-[#313131]">
                {service.fullDesc}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#blueprint"
                  className="inline-flex h-[44px] items-center justify-center gap-2 rounded-full bg-[#0071E3] px-[21px] text-[17px] leading-[1.47] tracking-[-0.022em] font-normal text-[#FFFFFF] whitespace-nowrap transition-colors duration-200 hover:bg-[#0076DF]"
                >
                  <span>Build Your {service.title} Blueprint</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={connectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-[44px] items-center justify-center gap-2 rounded-full border border-[#0066CC] bg-transparent px-[21px] text-[17px] leading-[1.47] tracking-[-0.022em] font-normal text-[#0066CC] whitespace-nowrap transition-colors duration-200 hover:bg-[#0076DF] hover:border-[#0076DF] hover:text-[#FFFFFF]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Can We Connect? Know More</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 rounded-3xl border border-[#00000029] bg-[#FFFFFF] p-6 sm:p-7 space-y-5">
              <p className="text-[14px] font-semibold tracking-[-0.016em] text-[#00224D]">
                Key Deliverables
              </p>
              <ul className="space-y-3">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[14px] text-[#1D1D1F]">
                    <Check
                      className="h-4 w-4 text-[#0071E3] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-4 border-t border-[#00000029]">
                <p className="text-[12px] text-[#444445]">Performance Benchmark</p>
                <p className="mt-1 text-[14px] font-semibold text-[#1D1D1F] tabular-nums">
                  {service.outcomeMetric}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architecture Highlights — Inverse Surface (#000000) */}
      <section className="bg-[#000000] text-[#FFFFFF] py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-[14px] font-semibold tracking-[-0.016em] text-[#66B2FF]">
              How Tatvium Engineers {service.title}
            </p>
            <h2 className="mt-2 font-display text-[32px] sm:text-[40px] font-semibold leading-[1.1] text-[#FFFFFF] text-balance">
              Built for speed, durability, and brand authority.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.architectureHighlights.map((highlight, idx) => (
              <div
                key={highlight.title}
                className="rounded-3xl border border-white/15 bg-[#111113] p-6 sm:p-7"
              >
                <p className="font-display text-[18px] font-semibold text-[#66B2FF] tabular-nums">
                  0{idx + 1}
                </p>
                <h3 className="mt-2 font-display text-[22px] font-semibold text-[#FFFFFF]">
                  {highlight.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.5] text-[#D2D2D7]">
                  {highlight.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Blueprint Concierge pre-scoped to this Service */}
      <section id="blueprint" className="scroll-mt-24 bg-[#F5F5F7] py-16 sm:py-20">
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
        variant="white"
      />

      {/* Related Services */}
      <section className="bg-[#F5F5F7] py-14 border-t border-[#00000029]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <h2 className="font-display text-[28px] sm:text-[34px] font-semibold text-[#1D1D1F] mb-6">
            Explore Other Tatvium Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {otherServices.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="group rounded-3xl border border-[#00000029] bg-[#FFFFFF] p-6 transition-colors duration-200 hover:border-[#0071E3]"
              >
                <p className="font-display text-[16px] font-semibold text-[#0066CC] tabular-nums">
                  {item.number}
                </p>
                <h3 className="mt-1 font-display text-[22px] font-semibold text-[#1D1D1F] group-hover:text-[#0066CC] transition-colors duration-200">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.47] text-[#313131]">
                  {item.shortDesc}
                </p>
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
