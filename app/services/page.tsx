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
      <section className="bg-[#FAF3E6] pt-14 pb-16 sm:pt-20 sm:pb-20 border-b border-[#E5D7C1]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#A86A3A]">
                Tatvium Services
              </p>
              <span aria-hidden="true" className="h-px w-10 bg-[#D6BC9C]" />
            </div>

            <h1 className="mt-4 font-serif text-[clamp(2.35rem,4.4vw,3.75rem)] font-semibold leading-[1.08] text-[#15120F] text-balance">
              Complete software solutions engineered for{' '}
              <span className="text-[#A86A3A]">growth.</span>
            </h1>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#52483E]">
              Whether you are launching a new digital venture or modernizing core business
              workflows, Tatvium delivers custom software development, mobile apps, and
              tailored UI/UX design built for speed and reliability.
            </p>
          </div>
        </div>
      </section>

      {/* Detailed Services List linking to Dedicated Pages */}
      <section className="bg-[#FAF3E6] py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 space-y-8">
          {SERVICES.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.iconKey];
            const whatsappUrl = buildQuickConnectWhatsAppUrl(service.title);

            return (
              <MotionReveal key={service.slug} delay={idx * 0.05}>
                <article
                  id={service.id}
                  className="scroll-mt-24 rounded-2xl border border-[#DFCEB5] bg-[#FFFDF8] p-7 sm:p-10 transition-colors hover:border-[#C98A55]/70"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-5 space-y-4">
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#12100E] text-[#C98A55]">
                          <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                        </div>
                        <span className="font-serif text-2xl font-semibold text-[#A86A3A] tabular-nums">
                          {service.number}
                        </span>
                      </div>

                      <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#171411]">
                        <Link
                          href={`/services/${service.slug}`}
                          className="transition-colors hover:text-[#A86A3A]"
                        >
                          {service.title}
                        </Link>
                      </h2>

                      <p className="text-sm sm:text-base leading-relaxed text-[#574D42]">
                        {service.fullDesc}
                      </p>

                      <p className="pt-2 text-xs font-medium text-[#9A5E31] tabular-nums">
                        Benchmark: {service.outcomeMetric}
                      </p>
                    </div>

                    <div className="lg:col-span-7 lg:border-l lg:border-[#EFE3D0] lg:pl-8 flex flex-col justify-between h-full">
                      <div>
                        <h3 className="text-sm font-semibold text-[#171411] mb-4">
                          Key Deliverables
                        </h3>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                          {service.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm text-[#2A241E]"
                            >
                              <Check
                                className="h-4 w-4 text-[#A86A3A] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-8 pt-6 border-t border-[#EFE3D0] flex flex-wrap items-center gap-3">
                        <Link
                          href={`/services/${service.slug}`}
                          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#12100E] px-5 py-2.5 text-sm font-medium text-[#FAF3E6] whitespace-nowrap transition-colors hover:bg-[#29231D]"
                        >
                          <span>Explore Dedicated Page</span>
                          <ArrowRight className="h-4 w-4 text-[#C98A55]" aria-hidden="true" />
                        </Link>

                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#D4C0A4] px-5 py-2.5 text-sm font-medium text-[#171411] whitespace-nowrap transition-colors hover:bg-[#F3E7D3]"
                        >
                          <MessageCircle className="h-4 w-4 text-[#A86A3A]" aria-hidden="true" />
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

      {/* Engineering Standards Band */}
      <section className="bg-[#12100E] text-[#FAF3E6] py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#C98A55]">
              Built for Core Web Vitals
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#FAF3E6] text-balance">
              Every project ships with speed, SEO, and security baked in.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-xl border border-[#2C241D] bg-[#181512] p-6">
              <p className="font-serif text-xl font-medium text-[#C98A55] tabular-nums">01</p>
              <h3 className="mt-2 text-lg font-semibold text-[#FAF3E6]">
                Fast Loading Performance
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A89C8E]">
                Optimized asset pipelines, server-rendered routes, and clean bundle budgets so
                your users experience instant transitions on desktop and mobile.
              </p>
            </div>

            <div className="rounded-xl border border-[#2C241D] bg-[#181512] p-6">
              <p className="font-serif text-xl font-medium text-[#C98A55] tabular-nums">02</p>
              <h3 className="mt-2 text-lg font-semibold text-[#FAF3E6]">
                Search Engine Readiness
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A89C8E]">
                Semantic HTML hierarchy, Schema.org structured data, clean URL routing, and
                dynamic sitemaps built to strengthen search visibility.
              </p>
            </div>

            <div className="rounded-xl border border-[#2C241D] bg-[#181512] p-6">
              <p className="font-serif text-xl font-medium text-[#C98A55] tabular-nums">03</p>
              <h3 className="mt-2 text-lg font-semibold text-[#FAF3E6]">
                Responsive Across Every Screen
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A89C8E]">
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
        variant="ivory"
      />

      <ClosingCtaBanner
        headline="Can we connect to map out your software roadmap?"
        subcopy="Use our interactive blueprint explorer and get a clear architecture plan and launch window."
        ctaLabel="Build Your Blueprint"
      />
    </>
  );
}
