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
      {/* Hero — Clean Executive Software Company Positioning (No Idol) */}
      <section className="bg-[#FAF3E6] pt-14 pb-16 sm:pt-20 sm:pb-20 border-b border-[#E5D7C1]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#A86A3A]">
                  About Tatvium
                </p>
                <span aria-hidden="true" className="h-px w-10 bg-[#D6BC9C]" />
              </div>

              <h1 className="mt-4 font-serif text-[clamp(2.35rem,4.4vw,3.75rem)] font-semibold leading-[1.08] text-[#15120F] text-balance">
                Disciplined software engineering built for{' '}
                <span className="text-[#A86A3A]">lasting business trust.</span>
              </h1>

              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#52483E]">
                Derived from &ldquo;Tattva&rdquo;—the essential core element—Tatvium exists to
                strip away digital noise and engineer software that genuinely strengthens your
                business foundation.
              </p>

              <div className="mt-8 grid grid-cols-3 gap-6 pt-6 border-t border-[#E4D5BE]">
                {COMPANY_METRICS.map((metric) => (
                  <div key={metric.label}>
                    <p className="font-serif text-3xl sm:text-4xl font-semibold text-[#171411] tabular-nums">
                      {metric.value}
                    </p>
                    <p className="mt-1 text-xs sm:text-sm text-[#61564A]">{metric.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#DFCEB5] bg-[#FCF7EE] p-8 sm:p-10 flex flex-col items-center justify-center text-center">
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
                <p className="mt-5 text-xs font-medium tracking-[0.08em] text-[#A86A3A]">
                  tatvium.com · The Core Element of Future Tech
                </p>
                <p className="mt-2 text-sm text-[#574D42] max-w-xs leading-relaxed">
                  Independent software engineering studio serving hospitality, retail, fitness,
                  and growth-stage businesses.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Principles */}
      <section className="bg-[#FAF3E6] py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="space-y-8">
            <MotionReveal className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#A86A3A]">
                How We Think
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#15120F]">
                Three engineering principles behind every release.
              </h2>
            </MotionReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PRINCIPLES.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-[#E4D5BE] bg-[#FFFDF8] p-6"
                >
                  <ShieldCheck
                    className="h-5 w-5 text-[#A86A3A] mb-3"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <h3 className="text-base font-semibold text-[#171411]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#574D42]">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Studio Leadership — Real E-E-A-T Accountability */}
      <section className="bg-[#F2E6D0] py-16 sm:py-20 border-y border-[#E3D3BA]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#A86A3A]">
              Studio Leadership · {BRAND_INFO.city}, {BRAND_INFO.countryName}
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#15120F] text-balance">
              Senior architects accountable for every line shipped.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#52483E]">
              Operating from {BRAND_INFO.streetAddress}, {BRAND_INFO.city},{' '}
              {BRAND_INFO.region} ({BRAND_INFO.postalCode}), our leadership team stays directly
              involved from architecture scoping through production launch.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STUDIO_LEADERSHIP.map((leader) => (
              <article
                key={leader.name}
                className="rounded-xl border border-[#DFCEB5] bg-[#FFFDF8] p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3.5">
                    <div
                      aria-hidden="true"
                      className="flex h-12 w-12 items-center justify-center rounded-full bg-[#12100E] font-serif text-base font-semibold text-[#E5B889] shrink-0"
                    >
                      {leader.name
                        .split(' ')
                        .map((part) => part[0])
                        .join('')}
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-[#171411]">{leader.name}</h3>
                      <p className="text-xs font-medium text-[#A86A3A]">{leader.role}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#574D42]">{leader.bio}</p>
                </div>
                <p className="mt-5 pt-4 border-t border-[#EFE3D0] text-xs text-[#6B5F52]">
                  Focus: {leader.specialty}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Process */}
      <section
        id="process"
        className="scroll-mt-24 bg-[#12100E] text-[#FAF3E6] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#C98A55]">
              Our Delivery Process
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#FAF3E6] text-balance">
              From idea to <span className="text-[#C98A55]">innovation.</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#B5A99A]">
              Predictable milestones, transparent communication on WhatsApp and email, and
              thorough pre-launch quality checks.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step) => {
              const Icon = PROCESS_ICONS[step.iconKey];
              return (
                <div
                  key={step.number}
                  className="rounded-xl border border-[#2C241D] bg-[#181512] p-6"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C98A55]/60 text-[#C98A55]">
                      <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                    </div>
                    <span className="font-serif text-xl font-medium text-[#C98A55] tabular-nums">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-[#FAF3E6]">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A89C8E]">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-10">
            <Link
              href="/contact"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#C98A55] px-6 py-2.5 text-sm font-semibold text-[#12100E] whitespace-nowrap transition-colors hover:bg-[#D89B67]"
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
        variant="ivory"
      />

      <ClosingCtaBanner
        headline="Can we connect so you can know more about working together?"
        subcopy="Explore your custom roadmap in seconds or message Tatvium directly on WhatsApp."
        ctaLabel="Explore Your Blueprint"
      />
    </>
  );
}
