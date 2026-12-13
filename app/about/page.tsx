import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Code2, Cog, Lightbulb, Rocket, ShieldCheck } from 'lucide-react';
import tatviumStackedLogo from '@/public/assets/aistudio/1_20261205_003103_0000_d4f245ba.png';
import {
  ABOUT_FAQS,
  BRAND_INFO,
  COMPANY_METRICS,
  PROCESS_STEPS,
  STUDIO_LEADERSHIP,
} from '@/lib/tatvium-data';
import { MotionReveal } from '@/components/MotionReveal';
import { PageFaqSection } from '@/components/PageFaqSection';
import { ClosingCtaBanner } from '@/components/ClosingCtaBanner';

export const metadata: Metadata = {
  title: 'About Tatvium — Our Noida Studio, Leadership & Delivery Process',
  description:
    'Meet the leadership and engineering team behind Tatvium in Noida, India—crafting fast custom software, mobile apps, and turnkey business platforms.',
  alternates: { canonical: '/about' },
};

const PROCESS_ICONS = {
  lightbulb: Lightbulb,
  code: Code2,
  cog: Cog,
  rocket: Rocket,
} as const;

const PRINCIPLES = [
  {
    title: 'Clarity Before Complexity',
    body: 'We eliminate bloated interfaces and redundant steps so your customers and staff finish tasks faster with zero friction.',
  },
  {
    title: 'Performance as Luxury',
    body: 'True digital luxury feels instantaneous. Every site and application we ship is engineered to pass Core Web Vitals and stay responsive on real-world mobile networks.',
  },
  {
    title: 'Long-Term Ownership',
    body: 'Clean, modular TypeScript and documented infrastructure ensure your software remains easy to maintain, extend, and scale as your business grows.',
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#F5F5F7] pt-14 pb-16 sm:pt-20 sm:pb-20 border-b border-[#00000029]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="text-[14px] font-semibold tracking-[-0.016em] text-[#00224D]">
                About Tatvium
              </p>

              <h1 className="mt-3 font-display text-[32px] sm:text-[48px] lg:text-[56px] font-semibold leading-[1.13] lg:leading-[1.07] tracking-[0.002em] lg:tracking-[-0.005em] text-[#1D1D1F] text-balance">
                Disciplined software engineering built for{' '}
                <span className="text-[#0071E3]">lasting business trust.</span>
              </h1>

              <p className="mt-5 font-display text-[18px] sm:text-[21px] font-normal leading-[1.28] tracking-[0.011em] text-[#313131]">
                Derived from &ldquo;Tattva&rdquo;—the essential core element—Tatvium exists to
                strip away digital noise and engineer software that genuinely strengthens your
                business foundation.
              </p>

              <div className="mt-8 grid grid-cols-3 gap-6 pt-6 border-t border-[#00000029]">
                {COMPANY_METRICS.map((metric) => (
                  <div key={metric.label}>
                    <p className="font-display text-[32px] sm:text-[40px] font-semibold text-[#1D1D1F] leading-none tabular-nums">
                      {metric.value}
                    </p>
                    <p className="mt-1.5 text-[12px] sm:text-[13px] text-[#444445]">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-[#00000029] bg-[#FFFFFF] p-8 sm:p-10 flex flex-col items-center justify-center text-center">
                <div className="relative h-44 w-56">
                  <Image
                    src={tatviumStackedLogo}
                    alt="Tatvium Official Brand Mark"
                    fill
                    priority
                    sizes="224px"
                    referrerPolicy="no-referrer"
                    className="object-contain mix-blend-multiply brightness-[1.06] contrast-[1.12]"
                  />
                </div>
                <p className="mt-5 text-[12px] font-semibold tracking-[0.08em] text-[#00224D]">
                  tatvium.com · The Core Element of Future Tech
                </p>
                <p className="mt-2 text-[14px] text-[#313131] max-w-xs leading-[1.47]">
                  Independent software engineering studio serving hospitality, retail, fitness,
                  and growth-stage businesses.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Principles */}
      <section className="bg-[#FFFFFF] py-16 sm:py-20 border-b border-[#00000029]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="space-y-8">
            <MotionReveal className="max-w-2xl">
              <p className="text-[14px] font-semibold tracking-[-0.016em] text-[#00224D]">
                How We Think
              </p>
              <h2 className="mt-2 font-display text-[32px] sm:text-[40px] font-semibold leading-[1.1] text-[#1D1D1F]">
                Three engineering principles behind every release.
              </h2>
            </MotionReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PRINCIPLES.map((item) => (
                <div
                  key={item.title}
                  className="rounded-3xl border border-[#00000029] bg-[#F5F5F7] p-6 sm:p-7"
                >
                  <ShieldCheck
                    className="h-5 w-5 text-[#00224D] mb-3"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-[22px] font-semibold text-[#1D1D1F]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.5] text-[#313131]">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Studio Leadership */}
      <section className="bg-[#F5F5F7] py-16 sm:py-20 border-b border-[#00000029]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-[14px] font-semibold tracking-[-0.016em] text-[#00224D]">
              Studio Leadership · {BRAND_INFO.city}, {BRAND_INFO.countryName}
            </p>
            <h2 className="mt-2 font-display text-[32px] sm:text-[40px] font-semibold leading-[1.1] text-[#1D1D1F] text-balance">
              Senior architects accountable for every line shipped.
            </h2>
            <p className="mt-3 text-[16px] leading-[1.5] text-[#313131]">
              Operating from {BRAND_INFO.streetAddress}, {BRAND_INFO.city},{' '}
              {BRAND_INFO.region} ({BRAND_INFO.postalCode}), our leadership team stays directly
              involved from architecture scoping through production launch.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STUDIO_LEADERSHIP.map((leader) => (
              <article
                key={leader.name}
                className="rounded-3xl border border-[#00000029] bg-[#FFFFFF] p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3.5">
                    <div
                      aria-hidden="true"
                      className="flex h-12 w-12 items-center justify-center rounded-full bg-[#00224D] font-display text-[15px] font-semibold text-[#FFFFFF] shrink-0"
                    >
                      {leader.name
                        .split(' ')
                        .map((part) => part[0])
                        .join('')}
                    </div>
                    <div>
                      <h3 className="text-[16px] font-semibold text-[#1D1D1F]">{leader.name}</h3>
                      <p className="text-[13px] font-semibold text-[#0066CC]">{leader.role}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-[14px] leading-[1.5] text-[#313131]">{leader.bio}</p>
                </div>
                <p className="mt-5 pt-4 border-t border-[#00000029] text-[12px] text-[#444445]">
                  Focus: {leader.specialty}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Process — Inverse Surface (#000000) */}
      <section
        id="process"
        className="scroll-mt-24 bg-[#000000] text-[#FFFFFF] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-[14px] font-semibold tracking-[-0.016em] text-[#66B2FF]">
              Our Delivery Process
            </p>
            <h2 className="mt-2 font-display text-[32px] sm:text-[40px] font-semibold leading-[1.1] text-[#FFFFFF] text-balance">
              From idea to <span className="text-[#0071E3]">innovation.</span>
            </h2>
            <p className="mt-3 font-display text-[18px] sm:text-[21px] font-normal leading-[1.28] text-[#D2D2D7]">
              Predictable milestones, transparent communication on WhatsApp and email, and
              thorough pre-launch quality checks.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STEPS.map((step) => {
              const Icon = PROCESS_ICONS[step.iconKey];
              return (
                <div
                  key={step.number}
                  className="rounded-3xl border border-white/15 bg-[#111113] p-6"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#00224D] text-[#FFFFFF]">
                      <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
                    </div>
                    <span className="font-display text-[18px] font-semibold text-[#66B2FF] tabular-nums">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-[20px] font-semibold text-[#FFFFFF]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.5] text-[#D2D2D7]">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-10">
            <Link
              href="/contact"
              className="inline-flex h-[44px] items-center gap-2 rounded-full bg-[#0071E3] px-[21px] text-[17px] leading-[1.47] tracking-[-0.022em] font-normal text-[#FFFFFF] whitespace-nowrap transition-colors duration-200 hover:bg-[#0076DF]"
            >
              <span>Can We Connect? Know More</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* About Page FAQ */}
      <PageFaqSection
        kicker="About Tatvium FAQ"
        heading="Questions about our studio, craft, and confidentiality."
        subcopy="Learn how we safeguard your business vision and stay invested beyond launch day."
        faqs={ABOUT_FAQS}
        variant="snow"
      />

      <ClosingCtaBanner
        headline="Can we connect so you can know more about working together?"
        subcopy="Explore your custom roadmap in seconds or message Tatvium directly on WhatsApp."
        ctaLabel="Explore Your Blueprint"
      />
    </>
  );
}
