import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Code2,
  Compass,
  Gauge,
  Globe,
  Layers,
  MessageCircle,
  PenTool,
  SearchCheck,
  Smartphone,
} from 'lucide-react';
import {
  BRAND_INFO,
  CASE_STUDIES,
  COMPANY_METRICS,
  HOME_FAQS,
  PRODUCTS,
  SERVICES,
  WHY_TATVIUM_PILLARS,
} from '@/lib/tatvium-data';
import { buildHomePageGraph } from '@/lib/tatvium-schema';
import { buildQuickConnectWhatsAppUrl, resolveSiteUrl } from '@/lib/tatvium-utils';
import { MEDIA_ASSETS } from '@/components/MediaRegistry';
import { MotionReveal } from '@/components/MotionReveal';
import { HomeHeroShowcase } from '@/components/HomeHeroShowcase';
import { HomeGsapOrchestrator } from '@/components/HomeGsapOrchestrator';
import { HomeProcessInteractive } from '@/components/HomeProcessInteractive';
import {
  CountUpMetric,
  MagneticCta,
  ScrollProgressBeam,
  SpotlightSurface,
  TiltCard3D,
} from '@/components/PremiumInteractions';
import { TestimonialSlider } from '@/components/TestimonialSlider';
import { InteractiveConcierge } from '@/components/InteractiveConcierge';
import { PageFaqSection } from '@/components/PageFaqSection';
import { NewsletterForm } from '@/components/NewsletterForm';
import { ClosingCtaBanner } from '@/components/ClosingCtaBanner';

const HOME_DESCRIPTION =
  'Tatvium builds fast custom software, mobile apps, UI/UX design, and ready Restaurant, E-Commerce & Gym management systems for growing businesses.';

export const metadata: Metadata = {
  title: 'Tatvium — Software Development, Mobile Apps & Business Products',
  description: HOME_DESCRIPTION,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Tatvium — Software Development, Mobile Apps & Business Products',
    description: HOME_DESCRIPTION,
    type: 'website',
    url: '/',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Tatvium — Custom Software, Mobile Apps, Restaurant, E-Commerce & Gym Software',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tatvium — Software Development, Mobile Apps & Business Products',
    description: HOME_DESCRIPTION,
    images: ['/twitter-image'],
  },
};

const SERVICE_ICONS = {
  code: Code2,
  smartphone: Smartphone,
  layers: Layers,
  globe: Globe,
} as const;

const PILLAR_ICONS = [Gauge, SearchCheck, PenTool, Compass] as const;

const SERVICE_BENTO_SPANS = [
  'lg:col-span-7',
  'lg:col-span-5',
  'lg:col-span-5',
  'lg:col-span-7',
] as const;

export default function HomePage() {
  const baseUrl = resolveSiteUrl({
    APP_URL: process.env.APP_URL,
    VERCEL_PROJECT_PRODUCTION_URL: process.env.VERCEL_PROJECT_PRODUCTION_URL,
    VERCEL_URL: process.env.VERCEL_URL,
  });
  const homeJsonLd = buildHomePageGraph(baseUrl);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <ScrollProgressBeam />
      <HomeGsapOrchestrator />

      {/* 1. HERO SECTION — Three.js 3D Core + Supahero Typography + Interactive 3D Command Deck */}
      <HomeHeroShowcase />

      {/* 2. TRUST & TECHNOLOGY AUTHORITY STRIP — Instant B2B Credibility */}
      <section
        aria-label="Industries and engineering standards"
        className="bg-[#F4E9D6] border-b border-[#E3D3BA] py-5"
      >
        <div
          data-gsap="trust-strip"
          className="mx-auto max-w-[1280px] px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3.5 text-xs sm:text-[13px] will-change-transform"
        >
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[#52483E]">
            <span className="font-semibold text-[#A86A3A] tracking-[0.06em]">
              Industries Powered
            </span>
            <span aria-hidden="true" className="text-[#C8B294]">
              —
            </span>
            <span>Hospitality &amp; Fine Dining</span>
            <span aria-hidden="true" className="text-[#C8B294]">
              ·
            </span>
            <span>D2C E-Commerce</span>
            <span aria-hidden="true" className="text-[#C8B294]">
              ·
            </span>
            <span>Fitness &amp; Wellness</span>
            <span aria-hidden="true" className="text-[#C8B294]">
              ·
            </span>
            <span>Enterprise SaaS</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[#61564A]">
            <span className="font-semibold text-[#171411]">Core Stack</span>
            <span aria-hidden="true" className="text-[#C8B294]">
              —
            </span>
            <span>Next.js &amp; React</span>
            <span aria-hidden="true" className="text-[#C8B294]">
              ·
            </span>
            <span>iOS &amp; Android</span>
            <span aria-hidden="true" className="text-[#C8B294]">
              ·
            </span>
            <span>Cloud &amp; WhatsApp APIs</span>
          </div>
        </div>
      </section>

      {/* 3. OUR SERVICES — Asymmetric Obsidian Spotlight Bento */}
      <section className="relative bg-[#12100E] text-[#FAF3E6] py-16 sm:py-20 lg:py-24 border-b border-[#241E19]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-start">
            <MotionReveal className="lg:col-span-4 space-y-5 lg:sticky lg:top-28">
              <div className="flex items-center gap-3">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#C98A55]">
                  Our Services
                </p>
                <span
                  aria-hidden="true"
                  className="scroll-driven-hairline h-px w-10 bg-[#4A3B2D]"
                />
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-semibold leading-tight text-[#FAF3E6] text-balance">
                Designed with purpose. Built with{' '}
                <span className="text-[#C98A55]">precision.</span>
              </h2>

              <p className="text-sm sm:text-base leading-relaxed text-[#B5A99A]">
                From initial product blueprint to production scale, we deliver complete
                software solutions that anchor your digital presence.
              </p>

              <div className="pt-2">
                <Link
                  href="/services"
                  className="group inline-flex items-center gap-2 text-sm font-medium text-[#D89B67] whitespace-nowrap transition-colors hover:text-[#FAF3E6]"
                >
                  <span>Discover All Services</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </MotionReveal>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5">
              {SERVICES.map((service, idx) => {
                const Icon = SERVICE_ICONS[service.iconKey];
                const bentoSpan = SERVICE_BENTO_SPANS[idx] ?? 'lg:col-span-6';
                return (
                  <div
                    key={service.slug}
                    data-gsap="service-card"
                    className={`${bentoSpan} will-change-transform`}
                  >
                    <SpotlightSurface
                      tone="dark"
                      className="h-full rounded-xl border border-[#2C241D] bg-[#181512] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C98A55]/65"
                    >
                      <Link
                        href={`/services/${service.slug}`}
                        className="group flex h-full flex-col justify-between p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C98A55] rounded-xl"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-4">
                            <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#342B22] bg-[#1F1B17] text-[#C98A55] transition-colors duration-200 group-hover:border-[#C98A55]/70 group-hover:text-[#E5B88B]">
                              <Icon className="h-5 w-5" strokeWidth={1.65} aria-hidden="true" />
                            </span>
                            <span className="font-serif text-xl font-medium text-[#C98A55]/90 tabular-nums">
                              {service.number}
                            </span>
                          </div>

                          <h3 className="mt-5 font-serif text-2xl font-semibold text-[#FAF3E6] leading-snug transition-colors group-hover:text-[#F6DEC4]">
                            {service.title}
                          </h3>

                          <p className="mt-2.5 text-sm leading-relaxed text-[#B3A798]">
                            {service.shortDesc}
                          </p>

                          <p className="mt-4 text-xs text-[#8F8375]">
                            {service.deliverables.slice(0, 2).join(' · ')}
                          </p>
                        </div>

                        <div className="mt-6 pt-4 border-t border-[#26201A] flex items-center justify-between gap-2">
                          <span className="text-xs font-medium text-[#C98A55] group-hover:text-[#F0C79E] transition-colors">
                            {service.seoAnchorLabel}
                          </span>
                          <ArrowRight
                            className="h-4 w-4 text-[#C98A55] shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </div>
                      </Link>
                    </SpotlightSurface>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. ABOUT TATVIUM — Executive Authority, Metrics & Engineering Guarantees (Zero Fluff) */}
      <section className="bg-[#FAF3E6] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left 6 Cols: Executive Narrative & Direct Studio Credibility */}
            <MotionReveal className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-3">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#A86A3A]">
                  About Tatvium
                </p>
                <span aria-hidden="true" className="h-px w-10 bg-[#D6BC9C]" />
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.1] text-[#15120F] text-balance">
                Disciplined software engineering built for{' '}
                <span className="text-[#A86A3A]">lasting business trust.</span>
              </h2>

              <p className="text-sm sm:text-base leading-relaxed text-[#52483E]">
                Derived from &ldquo;Tattva&rdquo;—the essential core element—Tatvium
                (tatvium.com) is an independent software solutions company focused on one
                outcome: turning complex operations into fast, reliable digital systems your
                customers and staff trust every single day.
              </p>

              <p className="text-sm sm:text-base leading-relaxed text-[#52483E]">
                Led by {BRAND_INFO.founderName} and our senior engineering team from{' '}
                {BRAND_INFO.city}, {BRAND_INFO.region}, you work directly with architects who
                own system reliability, Core Web Vitals speed, SEO, and post-launch continuity.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <MagneticCta href="/about" variant="obsidian">
                  Meet Tatvium Leadership &amp; Studio
                </MagneticCta>
                <Link
                  href="/insights"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#A86A3A] transition-colors hover:text-[#171411]"
                >
                  <span>Read Client Case Studies</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </MotionReveal>

            {/* Right 6 Cols: Authoritative Metrics + 3 Concrete Client Commitments */}
            <MotionReveal delay={0.08} className="lg:col-span-6 space-y-8">
              <div className="grid grid-cols-3 gap-5 pb-8 border-b border-[#DFCFB6]">
                {COMPANY_METRICS.map((metric) => (
                  <div key={metric.label} className="space-y-1.5">
                    <CountUpMetric
                      value={metric.value}
                      className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-[#171411] leading-none"
                    />
                    <p className="text-xs sm:text-sm text-[#61564A] leading-snug">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="divide-y divide-[#E5D7C1]">
                <div data-gsap="about-row" className="pb-5 will-change-transform">
                  <p className="text-sm sm:text-base font-semibold text-[#171411]">
                    100% Source Code &amp; Brand Ownership
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#574D42]">
                    Every custom platform, mobile app, and branded store ships under your
                    domain with full ownership of your data and infrastructure.
                  </p>
                </div>

                <div data-gsap="about-row" className="py-5 will-change-transform">
                  <p className="text-sm sm:text-base font-semibold text-[#171411]">
                    Engineered for Speed &amp; Google SEO
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#574D42]">
                    Clean semantic markup, structured Schema.org data, and Core Web Vitals
                    discipline built into every release from line one.
                  </p>
                </div>

                <div data-gsap="about-row" className="pt-5 will-change-transform">
                  <p className="text-sm sm:text-base font-semibold text-[#171411]">
                    Direct Founder &amp; Engineering Accountability
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#574D42]">
                    Clear milestone demos, predictable delivery timelines, and direct WhatsApp
                    access whenever you need guidance or rapid updates.
                  </p>
                </div>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* 5. OUR FLAGSHIP PRODUCTS — 3D Tilt Cards with Specular Copper Sheen */}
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

            <MagneticCta href="/products" variant="obsidian" className="self-start md:self-auto">
              View All Products
            </MagneticCta>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
            {PRODUCTS.map((product, idx) => {
              const imageSrc = MEDIA_ASSETS.products[product.imageKey];
              const whatsappUrl = buildQuickConnectWhatsAppUrl(product.whatsappInquiryLabel);

              return (
                <div
                  key={product.slug}
                  data-gsap="product-card"
                  className="h-full will-change-transform"
                >
                  <TiltCard3D maxTilt={3.2} className="rounded-xl">
                    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#DFCEB5] bg-[#FFFDF8] transition-all duration-200 hover:border-[#C98A55] hover:shadow-[0_24px_52px_-28px_rgba(22,19,16,0.32)]">
                      <Link
                        href={`/products/${product.slug}`}
                        className="relative aspect-[4/3] w-full overflow-hidden bg-[#1A1714] block"
                      >
                        <Image
                          src={imageSrc}
                          alt={`${product.name} — ${product.tagline}`}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          referrerPolicy="no-referrer"
                          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12100E]/35 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-20"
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
                              href={`/products/${product.slug}`}
                              className="transition-colors hover:text-[#A86A3A]"
                            >
                              {product.name}
                            </Link>
                          </h3>

                          <p className="mt-2.5 text-sm leading-relaxed text-[#574D42]">
                            {product.summary}
                          </p>
                        </div>

                        <div className="mt-6 pt-4 border-t border-[#EFE3D0] flex flex-wrap items-center justify-between gap-2.5">
                          <Link
                            href={`/products/${product.slug}`}
                            className="group/link inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#171411] transition-colors hover:text-[#A86A3A]"
                          >
                            <span>{product.seoAnchorLabel}</span>
                            <ArrowRight
                              className="h-4 w-4 text-[#A86A3A] shrink-0 transition-transform duration-200 group-hover/link:translate-x-1"
                              aria-hidden="true"
                            />
                          </Link>

                          <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6B5F52] whitespace-nowrap transition-colors hover:text-[#171411]"
                          >
                            <MessageCircle
                              className="h-3.5 w-3.5 text-[#A86A3A]"
                              aria-hidden="true"
                            />
                            <span>WhatsApp Demo</span>
                          </a>
                        </div>
                      </div>
                    </article>
                  </TiltCard3D>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. WHY FOUNDERS CHOOSE TATVIUM — Light Spotlight Architectural Pillars */}
      <section className="bg-[#FAF3E6] py-16 sm:py-20 border-b border-[#E5D7C1]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <MotionReveal className="max-w-2xl mb-12">
            <div className="flex items-center gap-3">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#A86A3A]">
                Why Tatvium
              </p>
              <span aria-hidden="true" className="h-px w-10 bg-[#D6BC9C]" />
            </div>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold leading-tight text-[#15120F] text-balance">
              Built for discerning businesses that refuse generic{' '}
              <span className="text-[#A86A3A]">templates.</span>
            </h2>
          </MotionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {WHY_TATVIUM_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx] ?? Gauge;
              return (
                <div
                  key={pillar.number}
                  data-gsap="pillar-card"
                  className="h-full will-change-transform"
                >
                  <SpotlightSurface
                    tone="light"
                    className="h-full rounded-xl border border-[#DFCEB5] bg-[#FFFDF8] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C98A55]"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E8DAC5] bg-[#FAF3E6] text-[#A86A3A]">
                        <Icon className="h-5 w-5" strokeWidth={1.65} aria-hidden="true" />
                      </span>
                      <p className="font-serif text-xl font-semibold text-[#A86A3A] tabular-nums">
                        {pillar.number}
                      </p>
                    </div>
                    <h3 className="mt-5 text-base font-semibold text-[#171411] leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#574D42]">
                      {pillar.description}
                    </p>
                  </SpotlightSurface>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. OUR PROCESS — Deep Obsidian Interactive Connected Timeline (Proof Before Ask) */}
      <section className="bg-[#12100E] text-[#FAF3E6] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
            <MotionReveal className="max-w-2xl space-y-3">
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
                Tap or hover any milestone to inspect how Tatvium turns ambitious business
                briefs into fast, dependable production software.
              </p>
            </MotionReveal>

            <Link
              href="/about#process"
              className="group inline-flex min-h-[44px] items-center gap-2 self-start lg:self-auto rounded-lg border border-[#C98A55]/50 px-5 py-2.5 text-sm font-medium text-[#FAF3E6] whitespace-nowrap transition-colors hover:border-[#C98A55] hover:bg-[#1E1A16]"
            >
              <span>Explore Our Process</span>
              <ArrowRight
                className="h-4 w-4 text-[#C98A55] transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <HomeProcessInteractive />
        </div>
      </section>

      {/* 8. CLIENT TESTIMONIALS — All 4 Verified Client Stories Visible in SSR DOM */}
      <section className="bg-[#FAF3E6] py-16 sm:py-20 lg:py-24 border-b border-[#E5D7C1]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 sm:mb-12">
            <MotionReveal className="max-w-2xl space-y-3.5">
              <div className="flex items-center gap-3">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#A86A3A]">
                  Client Stories &amp; Proof
                </p>
                <span aria-hidden="true" className="h-px w-10 bg-[#D6BC9C]" />
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-semibold leading-tight text-[#15120F] text-balance">
                Trusted by founders across India &amp; the{' '}
                <span className="text-[#A86A3A]">globe.</span>
              </h2>

              <p className="text-sm sm:text-base leading-relaxed text-[#52483E]">
                Measured operational outcomes across hospitality, custom D2C e-commerce,
                multi-branch fitness clubs, and enterprise software.
              </p>
            </MotionReveal>

            <MagneticCta
              href="#solution-blueprint"
              variant="obsidian"
              className="self-start md:self-auto"
            >
              Build Your Blueprint
            </MagneticCta>
          </div>

          <TestimonialSlider />
        </div>
      </section>

      {/* 9. CASE STUDIES & ENGINEERING GUIDES — E-E-A-T Proof & Organic Search Authority */}
      <section className="bg-[#F2E6D0] py-16 sm:py-20 lg:py-24 border-b border-[#E3D3BA]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 sm:mb-12">
            <MotionReveal className="max-w-2xl space-y-3">
              <div className="flex items-center gap-3">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#A86A3A]">
                  Case Studies &amp; Guides
                </p>
                <span aria-hidden="true" className="h-px w-10 bg-[#CFAE88]" />
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold leading-tight text-[#15120F] text-balance">
                Documented builds &amp; engineering{' '}
                <span className="text-[#A86A3A]">playbooks.</span>
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#52483E]">
                Explore real architectural breakdowns—from restaurant management software in
                India to sub-second custom e-commerce and Core Web Vitals optimization.
              </p>
            </MotionReveal>

            <MagneticCta
              href="/insights"
              variant="obsidian"
              className="self-start md:self-auto"
            >
              Explore All Case Studies
            </MagneticCta>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CASE_STUDIES.map((study) => (
              <article
                key={study.slug}
                className="group flex h-full flex-col justify-between rounded-xl border border-[#DFCEB5] bg-[#FFFDF8] p-6 sm:p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C98A55]"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#9A5E31]">
                      {study.type} · {study.category}
                    </span>
                    <span className="text-[#6B5F52] tabular-nums">{study.readTime}</span>
                  </div>

                  <h3 className="mt-3 font-serif text-2xl font-semibold leading-snug text-[#171411]">
                    <Link
                      href={`/insights/${study.slug}`}
                      className="transition-colors hover:text-[#A86A3A]"
                    >
                      {study.title}
                    </Link>
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#574D42]">
                    {study.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#EFE3D0] flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-[#171411]">
                      {study.impactMetric} · {study.clientIndustry}
                    </p>
                    <p className="text-[11px] text-[#6B5F52]">
                      By {study.authorName}, {study.authorRole}
                    </p>
                  </div>

                  <Link
                    href={`/insights/${study.slug}`}
                    className="group/read inline-flex items-center gap-1.5 text-xs font-semibold text-[#A86A3A] whitespace-nowrap transition-colors hover:text-[#171411]"
                  >
                    <span>Read {study.type}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover/read:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 10. INTERACTIVE SOLUTION BLUEPRINT EXPLORER — High-Intent Zero-Form Conversion */}
      <section
        id="solution-blueprint"
        className="scroll-mt-24 bg-[#FAF3E6] py-16 sm:py-20 lg:py-24 border-b border-[#E5D7C1]"
      >
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <InteractiveConcierge />
        </div>
      </section>

      {/* 10. HOME FAQ — Page-Specific Answers + FAQPage Schema */}
      <PageFaqSection
        kicker="Tatvium FAQ"
        heading="Questions clients often ask before we begin."
        subcopy="Everything you need to know about working with Tatvium, launch speeds, and our ready-to-deploy software products."
        faqs={HOME_FAQS}
        variant="ivory"
      />

      {/* 11. NEWSLETTER LEAD CAPTURE — CTA Gallery Framed Obsidian Spotlight */}
      <section className="bg-[#F2E6D0] py-14 sm:py-18 border-t border-[#E3D3BA]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <SpotlightSurface
            tone="dark"
            className="rounded-2xl border border-[#2C241D] bg-[#14110F] p-7 sm:p-10 shadow-[0_24px_60px_-34px_rgba(18,16,14,0.45)]"
          >
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div className="max-w-xl">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#C98A55]">
                  Tatvium Dispatch
                </p>
                <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#FAF3E6] text-balance">
                  Receive software insights &amp; product release notes.
                </h2>
                <p className="mt-2.5 text-sm text-[#B8AC9D] leading-relaxed">
                  Occasional updates on digital growth, performance engineering, and new
                  releases across our business software suite. No spam.
                </p>
              </div>

              <NewsletterForm variant="dark" />
            </div>
          </SpotlightSurface>
        </div>
      </section>

      {/* 12. CLOSING CTA BANNER */}
      <ClosingCtaBanner
        headline="Can we connect so you can know more?"
        subcopy="Explore a personalized roadmap or talk directly with Tatvium about software crafted around your vision."
        ctaLabel="Explore Your Blueprint"
      />
    </>
  );
}
