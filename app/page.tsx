import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Code2,
  Cog,
  Globe,
  Layers,
  Lightbulb,
  MessageCircle,
  Rocket,
  Smartphone,
} from 'lucide-react';
import {
  COMPANY_METRICS,
  PROCESS_STEPS,
  PRODUCTS,
  SERVICES,
} from '@/lib/tatvium-data';
import { buildQuickSupportWhatsAppUrl } from '@/lib/tatvium-utils';
import { MEDIA_ASSETS } from '@/components/MediaRegistry';
import { MotionReveal } from '@/components/MotionReveal';
import { TestimonialSlider } from '@/components/TestimonialSlider';
import { NewsletterForm } from '@/components/NewsletterForm';
import { ClosingCtaBanner } from '@/components/ClosingCtaBanner';

const SERVICE_ICONS = {
  code: Code2,
  smartphone: Smartphone,
  layers: Layers,
  globe: Globe,
} as const;

const PROCESS_ICONS = {
  lightbulb: Lightbulb,
  code: Code2,
  cog: Cog,
  rocket: Rocket,
} as const;

export default function HomePage() {
  return (
    <>
      {/* 1. HERO SECTION — Warm Ivory Editorial Split */}
      <section className="relative overflow-hidden bg-[#FAF3E6] pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
        {/* Subtle warm architectural arc behind right visual */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[14%] top-4 hidden lg:block h-[360px] w-[360px] rounded-full bg-[#EDE0C9]/80"
        />

        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Hero Copy */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="flex items-center gap-3">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#A86A3A]">
                  The Core Element of Future Tech
                </p>
                <span aria-hidden="true" className="h-px w-12 bg-[#D6BC9C]" />
              </div>

              <h1 className="mt-5 font-serif text-[clamp(2.5rem,4.8vw,4.25rem)] font-semibold leading-[1.06] tracking-[-0.015em] text-[#15120F] text-balance">
                Technology built around the core of your{' '}
                <span className="text-[#A86A3A]">vision.</span>
              </h1>

              <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#52483E]">
                Bespoke software development, mobile apps, custom UI/UX design, and turnkey
                business products crafted to streamline operations and accelerate lasting
                growth.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4">
                <Link
                  href="/products"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg bg-[#12100E] px-6 py-3 text-sm font-medium text-[#FAF3E6] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#2A241E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A86A3A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF3E6]"
                >
                  <span>Explore Our Products</span>
                  <ArrowRight className="h-4 w-4 text-[#C98A55]" aria-hidden="true" />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#B98659] bg-transparent px-6 py-3 text-sm font-medium text-[#171411] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#F2E6D0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A86A3A]"
                >
                  <span>Get in Touch</span>
                </Link>
              </div>
            </div>

            {/* Hero Architectural Visual */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/11] lg:aspect-auto lg:h-full min-h-[300px] sm:min-h-[380px] w-full overflow-hidden rounded-2xl border border-[#E4D5BE] bg-[#EFE3CF] shadow-[0_24px_60px_-30px_rgba(22,19,16,0.28)]">
                <Image
                  src={MEDIA_ASSETS.heroArchitecture}
                  alt="Modern architectural concrete and bronze glass headquarters representing Tatvium engineering"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OUR SERVICES — Deep Obsidian Band */}
      <section className="bg-[#12100E] text-[#FAF3E6] py-16 sm:py-20 lg:py-24 border-y border-[#241E19]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
            {/* Left Heading Column */}
            <MotionReveal className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#C98A55]">
                  Our Services
                </p>
                <span aria-hidden="true" className="h-px w-10 bg-[#4A3B2D]" />
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-semibold leading-tight text-[#FAF3E6] text-balance">
                Designed with purpose. Built with precision.
              </h2>

              <p className="text-sm sm:text-base leading-relaxed text-[#B5A99A]">
                From initial product blueprint to production scale, we deliver complete
                software solutions that anchor your digital presence.
              </p>

              <div className="pt-2">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#D89B67] whitespace-nowrap transition-colors hover:text-[#FAF3E6]"
                >
                  <span>Discover All Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </MotionReveal>

            {/* Right 4 Service Cards */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {SERVICES.map((service, idx) => {
                const Icon = SERVICE_ICONS[service.iconKey];
                return (
                  <MotionReveal key={service.id} delay={idx * 0.06}>
                    <Link
                      href={`/services#${service.id}`}
                      className="group flex h-full flex-col justify-between rounded-xl border border-[#2C241D] bg-[#181512] p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[#C98A55]/60 hover:bg-[#1E1A16] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C98A55]"
                    >
                      <div>
                        <Icon
                          className="h-6 w-6 text-[#C98A55] transition-transform duration-200 group-hover:scale-105"
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                        <p className="mt-5 font-serif text-xl font-medium text-[#C98A55] tabular-nums">
                          {service.number}
                        </p>
                        <h3 className="mt-1.5 text-base font-semibold text-[#FAF3E6] leading-snug">
                          {service.title}
                        </h3>
                        <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#A89C8E]">
                          {service.shortDesc}
                        </p>
                      </div>

                      <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#C98A55] group-hover:text-[#F0C79E]">
                        <span>Explore</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </Link>
                  </MotionReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT TATVIUM — Timeless Wisdom & Key Metrics */}
      <section className="bg-[#FAF3E6] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
            {/* Sculptural Visual */}
            <MotionReveal className="lg:col-span-4">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#E5D7C1] bg-[#F4E9D6]">
                <Image
                  src={MEDIA_ASSETS.aboutSculpture}
                  alt="Classical limestone sculpture symbolizing Tatvium's synthesis of timeless clarity and modern engineering"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>
            </MotionReveal>

            {/* Philosophy Copy */}
            <MotionReveal delay={0.08} className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-3">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#A86A3A]">
                  About Tatvium
                </p>
                <span aria-hidden="true" className="h-px w-10 bg-[#D6BC9C]" />
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-semibold leading-tight text-[#15120F] text-balance">
                Rooted in timeless wisdom. Built for{' '}
                <span className="text-[#A86A3A]">tomorrow.</span>
              </h2>

              <p className="text-sm sm:text-base leading-relaxed text-[#52483E]">
                Tatvium is a software engineering studio uniting disciplined architecture with
                refined visual craft—delivering fast, SEO-ready, and dependable digital
                systems built around your business realities.
              </p>

              <div className="pt-1">
                <Link
                  href="/about"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#12100E] px-6 py-2.5 text-sm font-medium text-[#FAF3E6] whitespace-nowrap transition-colors hover:bg-[#29231D]"
                >
                  <span>Know More About Us</span>
                  <ArrowRight className="h-4 w-4 text-[#C98A55]" aria-hidden="true" />
                </Link>
              </div>
            </MotionReveal>

            {/* Vertical Hairline Metrics Column */}
            <MotionReveal
              delay={0.14}
              className="lg:col-span-3 lg:border-l lg:border-[#DFCFB6] lg:pl-8"
            >
              <div className="grid grid-cols-3 lg:grid-cols-1 gap-6">
                {COMPANY_METRICS.map((metric) => (
                  <div key={metric.label}>
                    <p className="font-serif text-3xl sm:text-4xl font-semibold text-[#171411] tabular-nums leading-none">
                      {metric.value}
                    </p>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#61564A]">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* 4. OUR FLAGSHIP PRODUCTS — Warm Sand Showcase */}
      <section className="bg-[#F2E6D0] py-16 sm:py-20 lg:py-24 border-y border-[#E3D3BA]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <MotionReveal className="max-w-2xl">
              <div className="flex items-center gap-3">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#A86A3A]">
                  Our Software Products
                </p>
                <span aria-hidden="true" className="h-px w-10 bg-[#CFAE88]" />
              </div>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-tight text-[#15120F] text-balance">
                Products built to turn daily operations into{' '}
                <span className="text-[#A86A3A]">impact.</span>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#52483E]">
                Ready-to-deploy software products tailored to your brand and business workflow.
              </p>
            </MotionReveal>

            <Link
              href="/products"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#12100E] px-6 py-2.5 text-sm font-medium text-[#FAF3E6] whitespace-nowrap shrink-0 transition-colors hover:bg-[#29231D]"
            >
              <span>View All Products</span>
              <ArrowRight className="h-4 w-4 text-[#C98A55]" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
            {PRODUCTS.map((product, idx) => {
              const imageSrc = MEDIA_ASSETS.products[product.imageKey];
              const whatsappUrl = buildQuickSupportWhatsAppUrl(product.whatsappInquiryLabel);

              return (
                <MotionReveal key={product.id} delay={idx * 0.08}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#DFCEB5] bg-[#FFFDF8] transition-all duration-200 hover:-translate-y-1 hover:border-[#C98A55] hover:shadow-[0_20px_44px_-28px_rgba(22,19,16,0.28)]">
                    <Link
                      href={`/products#${product.slug}`}
                      className="relative aspect-[4/3] w-full overflow-hidden bg-[#1A1714] block"
                    >
                      <Image
                        src={imageSrc}
                        alt={`${product.name} — ${product.tagline}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        referrerPolicy="no-referrer"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </Link>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex items-center gap-2 text-xs font-medium text-[#9A5E31]">
                          <span>{product.categoryLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#6B5F52]">{product.deploymentTime}</span>
                        </div>

                        <h3 className="mt-2 font-serif text-2xl font-semibold text-[#171411] leading-snug">
                          <Link
                            href={`/products#${product.slug}`}
                            className="transition-colors hover:text-[#A86A3A]"
                          >
                            {product.name}
                          </Link>
                        </h3>

                        <p className="mt-2.5 text-sm leading-relaxed text-[#574D42]">
                          {product.summary}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-[#EFE3D0] flex items-center justify-between gap-3">
                        <Link
                          href={`/products#${product.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#171411] whitespace-nowrap transition-colors hover:text-[#A86A3A]"
                        >
                          <span>View Details</span>
                          <ArrowRight className="h-4 w-4 text-[#A86A3A]" aria-hidden="true" />
                        </Link>

                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6B5F52] whitespace-nowrap transition-colors hover:text-[#171411]"
                        >
                          <MessageCircle className="h-3.5 w-3.5 text-[#A86A3A]" aria-hidden="true" />
                          <span>WhatsApp Demo</span>
                        </a>
                      </div>
                    </div>
                  </article>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. OUR PROCESS — Deep Obsidian Connected Timeline */}
      <section className="bg-[#12100E] text-[#FAF3E6] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <MotionReveal className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#C98A55]">
                  Our Process
                </p>
                <span aria-hidden="true" className="h-px w-10 bg-[#4A3B2D]" />
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-semibold leading-tight text-[#FAF3E6] text-balance">
                From idea to <span className="text-[#C98A55]">innovation.</span>
              </h2>

              <p className="text-sm sm:text-base leading-relaxed text-[#B5A99A]">
                A transparent, milestone-driven engineering approach that turns ambitious
                business briefs into dependable software.
              </p>

              <div className="pt-2">
                <Link
                  href="/about#process"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#C98A55]/50 px-5 py-2.5 text-sm font-medium text-[#FAF3E6] whitespace-nowrap transition-colors hover:border-[#C98A55] hover:bg-[#1E1A16]"
                >
                  <span>Explore Our Process</span>
                  <ArrowRight className="h-4 w-4 text-[#C98A55]" aria-hidden="true" />
                </Link>
              </div>
            </MotionReveal>

            <div className="lg:col-span-8 relative">
              {/* Connecting hairline across desktop steps */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute left-10 right-10 top-7 h-px bg-gradient-to-r from-[#382D23] via-[#C98A55]/45 to-[#382D23]"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
                {PROCESS_STEPS.map((step, idx) => {
                  const Icon = PROCESS_ICONS[step.iconKey];
                  return (
                    <MotionReveal key={step.number} delay={idx * 0.07}>
                      <div className="flex flex-col sm:items-center sm:text-center">
                        <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-[#C98A55]/60 bg-[#171411] text-[#C98A55]">
                          <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                        </div>
                        <span className="mt-3 font-serif text-sm font-medium text-[#C98A55] tabular-nums">
                          {step.number}
                        </span>
                        <h3 className="mt-1 text-base font-semibold text-[#FAF3E6]">
                          {step.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-[#A89C8E]">
                          {step.description}
                        </p>
                      </div>
                    </MotionReveal>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS — Warm Ivory Trust Section */}
      <section className="bg-[#FAF3E6] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <MotionReveal className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#A86A3A]">
                  Testimonials
                </p>
                <span aria-hidden="true" className="h-px w-10 bg-[#D6BC9C]" />
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-semibold leading-tight text-[#15120F] text-balance">
                Trusted by businesses across the{' '}
                <span className="text-[#A86A3A]">globe.</span>
              </h2>

              <p className="text-sm sm:text-base leading-relaxed text-[#52483E]">
                Real partnerships and measurable operational results across hospitality,
                custom e-commerce, fitness, and enterprise software.
              </p>

              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#12100E] px-6 py-2.5 text-sm font-medium text-[#FAF3E6] whitespace-nowrap transition-colors hover:bg-[#29231D]"
                >
                  <span>Discuss Your Project</span>
                  <ArrowRight className="h-4 w-4 text-[#C98A55]" aria-hidden="true" />
                </Link>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.1} className="lg:col-span-7">
              <TestimonialSlider />
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* 7. NEWSLETTER LEAD CAPTURE — Refined Sand Band */}
      <section className="bg-[#F2E6D0] py-14 sm:py-16 border-t border-[#E3D3BA]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#A86A3A]">
                Tatvium Dispatch
              </p>
              <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#15120F] text-balance">
                Receive software insights &amp; product release notes.
              </h2>
              <p className="mt-2 text-sm text-[#574D42]">
                Occasional updates on digital growth, performance engineering, and new
                releases across our business software suite. No spam.
              </p>
            </div>

            <NewsletterForm variant="light" />
          </div>
        </div>
      </section>

      {/* 8. CLOSING CTA BANNER */}
      <ClosingCtaBanner />
    </>
  );
}
