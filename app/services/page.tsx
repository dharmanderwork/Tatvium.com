import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Check,
  Code2,
  Globe,
  Layers,
  MessageCircle,
  Smartphone,
} from 'lucide-react';
import { SERVICES, SERVICES_OVERVIEW_FAQS } from '@/lib/tatvium-data';
import { buildQuickConnectWhatsAppUrl } from '@/lib/tatvium-utils';
import { MotionReveal } from '@/components/MotionReveal';
import { PageFaqSection } from '@/components/PageFaqSection';
import { ClosingCtaBanner } from '@/components/ClosingCtaBanner';

export const metadata: Metadata = {
  title: 'Services — Software Development, Mobile Apps & UI/UX Design',
  description:
    'Explore Tatvium services: custom software development, iOS & Android mobile app creation, bespoke UI/UX design, and complete digital business solutions.',
  alternates: { canonical: '/services' },
};

const SERVICE_ICONS = {
  code: Code2,
  smartphone: Smartphone,
  layers: Layers,
  globe: Globe,
} as const;

export default function ServicesPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="bg-[#F5F5F7] pt-14 pb-16 sm:pt-20 sm:pb-20 border-b border-[#00000029]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-[14px] font-semibold tracking-[-0.016em] text-[#00224D]">
              Tatvium Services
            </p>

            <h1 className="mt-3 font-display text-[32px] sm:text-[48px] lg:text-[56px] font-semibold leading-[1.13] lg:leading-[1.07] tracking-[0.002em] lg:tracking-[-0.005em] text-[#1D1D1F] text-balance">
              Complete software solutions engineered for{' '}
              <span className="text-[#0071E3]">growth.</span>
            </h1>

            <p className="mt-5 font-display text-[18px] sm:text-[21px] font-normal leading-[1.28] tracking-[0.011em] text-[#313131]">
              Whether you are launching a new digital venture or modernizing core business
              workflows, Tatvium delivers custom software development, mobile apps, and
              tailored UI/UX design built for speed and reliability.
            </p>
          </div>
        </div>
      </section>

      {/* Detailed Services List */}
      <section className="bg-[#F5F5F7] py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 space-y-6">
          {SERVICES.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.iconKey];
            const whatsappUrl = buildQuickConnectWhatsAppUrl(service.title);

            return (
              <MotionReveal key={service.slug} delay={idx * 0.04}>
                <article
                  id={service.id}
                  className="scroll-mt-24 rounded-3xl border border-[#00000029] bg-[#FFFFFF] p-7 sm:p-10 transition-colors duration-200 hover:border-[#0071E3]"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-5 space-y-4">
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#00224D] text-[#FFFFFF]">
                          <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
                        </div>
                        <span className="font-display text-[22px] font-semibold text-[#0066CC] tabular-nums">
                          {service.number}
                        </span>
                      </div>

                      <h2 className="font-display text-[28px] sm:text-[34px] font-semibold leading-[1.18] tracking-[-0.011em] text-[#1D1D1F]">
                        <Link
                          href={`/services/${service.slug}`}
                          className="transition-colors duration-200 hover:text-[#0066CC]"
                        >
                          {service.title}
                        </Link>
                      </h2>

                      <p className="text-[15px] sm:text-[16px] leading-[1.5] text-[#313131]">
                        {service.fullDesc}
                      </p>

                      <p className="pt-1 text-[13px] font-semibold text-[#0066CC] tabular-nums">
                        Benchmark: {service.outcomeMetric}
                      </p>
                    </div>

                    <div className="lg:col-span-7 lg:border-l lg:border-[#00000029] lg:pl-8 flex flex-col justify-between h-full">
                      <div>
                        <h3 className="text-[14px] font-semibold tracking-[-0.016em] text-[#00224D] mb-4">
                          Key Deliverables
                        </h3>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                          {service.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-[14px] text-[#1D1D1F]"
                            >
                              <Check
                                className="h-4 w-4 text-[#0071E3] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-8 pt-6 border-t border-[#00000029] flex flex-wrap items-center gap-3">
                        <Link
                          href={`/services/${service.slug}`}
                          className="inline-flex h-[44px] items-center justify-center gap-2 rounded-full bg-[#0071E3] px-[21px] text-[17px] leading-[1.47] tracking-[-0.022em] font-normal text-[#FFFFFF] whitespace-nowrap transition-colors duration-200 hover:bg-[#0076DF]"
                        >
                          <span>{service.seoAnchorLabel}</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>

                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-[44px] items-center justify-center gap-2 rounded-full border border-[#0066CC] bg-transparent px-[21px] text-[17px] leading-[1.47] tracking-[-0.022em] font-normal text-[#0066CC] whitespace-nowrap transition-colors duration-200 hover:bg-[#0076DF] hover:border-[#0076DF] hover:text-[#FFFFFF]"
                        >
                          <MessageCircle className="h-4 w-4" aria-hidden="true" />
                          <span>Can We Connect? Know More</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              </MotionReveal>
            );
          })}
        </div>
      </section>

      {/* Engineering Standards Band — Inverse Surface (#000000) */}
      <section className="bg-[#000000] text-[#FFFFFF] py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-[14px] font-semibold tracking-[-0.016em] text-[#66B2FF]">
              Built for Core Web Vitals
            </p>
            <h2 className="mt-2 font-display text-[32px] sm:text-[40px] font-semibold leading-[1.1] text-[#FFFFFF] text-balance">
              Every project ships with speed, SEO, and security baked in.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-3xl border border-white/15 bg-[#111113] p-6 sm:p-7">
              <p className="font-display text-[18px] font-semibold text-[#66B2FF] tabular-nums">
                01
              </p>
              <h3 className="mt-2 font-display text-[22px] font-semibold text-[#FFFFFF]">
                Fast Loading Performance
              </h3>
              <p className="mt-2 text-[14px] leading-[1.5] text-[#D2D2D7]">
                Optimized asset pipelines, server-rendered routes, and clean bundle budgets so
                your users experience instant transitions on desktop and mobile.
              </p>
            </div>

            <div className="rounded-3xl border border-white/15 bg-[#111113] p-6 sm:p-7">
              <p className="font-display text-[18px] font-semibold text-[#66B2FF] tabular-nums">
                02
              </p>
              <h3 className="mt-2 font-display text-[22px] font-semibold text-[#FFFFFF]">
                Search Engine Readiness
              </h3>
              <p className="mt-2 text-[14px] leading-[1.5] text-[#D2D2D7]">
                Semantic HTML hierarchy, Schema.org structured data, clean URL routing, and
                dynamic sitemaps built to strengthen search visibility.
              </p>
            </div>

            <div className="rounded-3xl border border-white/15 bg-[#111113] p-6 sm:p-7">
              <p className="font-display text-[18px] font-semibold text-[#66B2FF] tabular-nums">
                03
              </p>
              <h3 className="mt-2 font-display text-[22px] font-semibold text-[#FFFFFF]">
                Responsive Across Every Screen
              </h3>
              <p className="mt-2 text-[14px] leading-[1.5] text-[#D2D2D7]">
                Adaptive layouts, generous touch targets, and crisp readability across phones,
                tablets, and wide executive monitors.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Page FAQ */}
      <PageFaqSection
        kicker="Services FAQ"
        heading="Helpful answers on custom development & partnerships."
        subcopy="Understand how Tatvium scopes milestones, unites design with engineering, and partners with growing businesses."
        faqs={SERVICES_OVERVIEW_FAQS}
        variant="snow"
      />

      <ClosingCtaBanner
        headline="Can we connect to map out your software roadmap?"
        subcopy="Use our interactive blueprint explorer and get a clear architecture plan and launch window."
        ctaLabel="Build Your Blueprint"
      />
    </>
  );
}
