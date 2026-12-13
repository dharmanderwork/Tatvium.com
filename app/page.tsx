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

      {/* 1. HERO SECTION — Snow (#F5F5F7) + 3D Blue/Silver Core + Flat White Command Deck */}
      <HomeHeroShowcase />

      {/* 2. TRUST & TECHNOLOGY AUTHORITY STRIP */}
      <section
        aria-label="Industries and engineering standards"
        className="bg-[#FFFFFF] border-y border-[#00000029] py-5"
      >
        <div
          data-gsap="trust-strip"
          className="mx-auto max-w-[1280px] px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3.5 text-[13px] will-change-transform"
        >
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[#313131]">
            <span className="font-semibold text-[#00224D]">Industries Powered</span>
            <span aria-hidden="true" className="text-[#00000029]">
              —
            </span>
            <span>Hospitality &amp; Fine Dining</span>
            <span aria-hidden="true" className="text-[#00000029]">
              ·
            </span>
            <span>D2C E-Commerce</span>
            <span aria-hidden="true" className="text-[#00000029]">
              ·
            </span>
            <span>Fitness &amp; Wellness</span>
            <span aria-hidden="true" className="text-[#00000029]">
              ·
            </span>
            <span>Enterprise SaaS</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[#444445]">
            <span className="font-semibold text-[#1D1D1F]">Core Stack</span>
            <span aria-hidden="true" className="text-[#00000029]">
              —
            </span>
            <span>Next.js &amp; React</span>
            <span aria-hidden="true" className="text-[#00000029]">
              ·
            </span>
            <span>iOS &amp; Android</span>
            <span aria-hidden="true" className="text-[#00000029]">
              ·
            </span>
            <span>Cloud &amp; WhatsApp APIs</span>
          </div>
        </div>
      </section>

      {/* 3. OUR SERVICES — Inverse Surface (#000000) Asymmetric Bento */}
      <section className="relative bg-[#000000] text-[#FFFFFF] py-16 sm:py-20 lg:py-24 border-b border-white/15">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <MotionReveal className="lg:col-span-4 space-y-4 lg:sticky lg:top-28">
              <div className="flex items-center gap-3">
                <p className="text-[14px] font-semibold tracking-[-0.016em] text-[#66B2FF]">
                  Our Services
                </p>
                <span
                  aria-hidden="true"
                  className="scroll-driven-hairline h-px w-10 bg-white/25"
                />
              </div>

              <h2 className="font-display text-[32px] sm:text-[40px] font-semibold leading-[1.1] text-[#FFFFFF] text-balance">
                Designed with purpose. Built with{' '}
                <span className="text-[#0071E3]">precision.</span>
              </h2>

              <p className="font-display text-[18px] sm:text-[21px] font-normal leading-[1.28] tracking-[0.011em] text-[#D2D2D7]">
                From initial product blueprint to production scale, we deliver complete
                software solutions that anchor your digital presence.
              </p>

              <div className="pt-2">
                <Link
                  href="/services"
                  className="group inline-flex h-[44px] items-center gap-2 rounded-full border border-white/25 px-[21px] text-[15px] font-medium text-[#FFFFFF] whitespace-nowrap transition-colors duration-200 hover:border-[#0071E3] hover:bg-[#0071E3]"
                >
                  <span>Discover All Services</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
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
                      className="h-full rounded-3xl border border-white/15 bg-[#111113] transition-colors duration-200 hover:border-[#0071E3]"
                    >
                      <Link
                        href={`/services/${service.slug}`}
                        className="group flex h-full flex-col justify-between p-6 sm:p-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] rounded-3xl"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-4">
                            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#00224D] text-[#FFFFFF] transition-colors duration-200 group-hover:bg-[#0071E3] group-hover:border-[#0071E3]">
                              <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
                            </span>
                            <span className="font-display text-[18px] font-semibold text-[#66B2FF] tabular-nums">
                              {service.number}
                            </span>
                          </div>

                          <h3 className="mt-5 font-display text-[24px] sm:text-[28px] font-normal leading-[1.14] tracking-[0.007em] text-[#FFFFFF]">
                            {service.title}
                          </h3>

                          <p className="mt-2.5 text-[15px] leading-[1.5] text-[#D2D2D7]">
                            {service.shortDesc}
                          </p>

                          <p className="mt-4 text-[12px] leading-[1.33] text-[#A1A1A6]">
                            {service.deliverables.slice(0, 2).join(' · ')}
                          </p>
                        </div>

                        <div className="mt-6 pt-4 border-t border-white/15 flex items-center justify-between gap-2">
                          <span className="text-[14px] font-semibold tracking-[-0.016em] text-[#66B2FF] group-hover:text-[#FFFFFF] transition-colors duration-200">
                            {service.seoAnchorLabel}
                          </span>
                          <ArrowRight
                            className="h-4 w-4 text-[#66B2FF] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#FFFFFF]"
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

      {/* 4. ABOUT TATVIUM — Snow (#F5F5F7) Executive Authority & Metrics */}
      <section className="bg-[#F5F5F7] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <MotionReveal className="lg:col-span-6 space-y-5">
              <p className="text-[14px] font-semibold tracking-[-0.016em] text-[#00224D]">
                About Tatvium
              </p>

              <h2 className="font-display text-[32px] sm:text-[40px] font-semibold leading-[1.1] text-[#1D1D1F] text-balance">
                Disciplined software engineering built for{' '}
                <span className="text-[#0071E3]">lasting business trust.</span>
              </h2>

              <p className="text-[16px] sm:text-[17px] leading-[1.5] text-[#313131]">
                Derived from &ldquo;Tattva&rdquo;—the essential core element—Tatvium
                (tatvium.com) is an independent software solutions company focused on one
                outcome: turning complex operations into fast, reliable digital systems your
                customers and staff trust every single day.
              </p>

              <p className="text-[16px] sm:text-[17px] leading-[1.5] text-[#313131]">
                Led by {BRAND_INFO.founderName} and our senior engineering team from{' '}
                {BRAND_INFO.city}, {BRAND_INFO.region}, you work directly with architects who
                own system reliability, Core Web Vitals speed, SEO, and post-launch continuity.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <MagneticCta href="/about" variant="primary">
                  Meet Tatvium Leadership &amp; Studio
                </MagneticCta>
                <Link
                  href="/insights"
                  className="inline-flex h-[44px] items-center gap-1.5 rounded-full border border-[#0066CC] px-[21px] text-[17px] leading-[1.47] tracking-[-0.022em] text-[#0066CC] transition-colors duration-200 hover:bg-[#0076DF] hover:border-[#0076DF] hover:text-[#FFFFFF]"
                >
                  <span>Read Client Case Studies</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.06} className="lg:col-span-6 space-y-6">
              <div className="grid grid-cols-3 gap-4 rounded-3xl border border-[#00000029] bg-[#FFFFFF] p-6 sm:p-7">
                {COMPANY_METRICS.map((metric) => (
                  <div key={metric.label} className="space-y-1.5">
                    <CountUpMetric
                      value={metric.value}
                      className="font-display text-[28px] sm:text-[40px] font-semibold text-[#1D1D1F] leading-none"
                    />
                    <p className="text-[12px] sm:text-[13px] text-[#444445] leading-snug">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-3xl border border-[#00000029] bg-[#FFFFFF] divide-y divide-[#00000029] px-6 sm:px-7">
                <div data-gsap="about-row" className="py-5 will-change-transform">
                  <p className="text-[16px] font-semibold text-[#1D1D1F]">
                    100% Source Code &amp; Brand Ownership
                  </p>
                  <p className="mt-1 text-[14px] leading-[1.47] text-[#313131]">
                    Every custom platform, mobile app, and branded store ships under your
                    domain with full ownership of your data and infrastructure.
                  </p>
                </div>

                <div data-gsap="about-row" className="py-5 will-change-transform">
                  <p className="text-[16px] font-semibold text-[#1D1D1F]">
                    Engineered for Speed &amp; Google SEO
                  </p>
                  <p className="mt-1 text-[14px] leading-[1.47] text-[#313131]">
                    Clean semantic markup, structured Schema.org data, and Core Web Vitals
                    discipline built into every release from line one.
                  </p>
                </div>

                <div data-gsap="about-row" className="py-5 will-change-transform">
                  <p className="text-[16px] font-semibold text-[#1D1D1F]">
                    Direct Founder &amp; Engineering Accountability
                  </p>
                  <p className="mt-1 text-[14px] leading-[1.47] text-[#313131]">
                    Clear milestone demos, predictable delivery timelines, and direct WhatsApp
                    access whenever you need guidance or rapid updates.
                  </p>
                </div>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* 5. OUR FLAGSHIP PRODUCTS — White Surface (#FFFFFF) with Flat Snow Cards */}
      <section className="bg-[#FFFFFF] py-16 sm:py-20 lg:py-24 border-y border-[#00000029]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <MotionReveal className="max-w-2xl">
              <p className="text-[14px] font-semibold tracking-[-0.016em] text-[#00224D]">
                Our Software Products
              </p>
              <h2 className="mt-2 font-display text-[32px] sm:text-[40px] font-semibold leading-[1.1] text-[#1D1D1F] text-balance">
                Products built to turn daily operations into{' '}
                <span className="text-[#0071E3]">impact.</span>
              </h2>
              <p className="mt-3 font-display text-[18px] sm:text-[21px] font-normal leading-[1.28] tracking-[0.011em] text-[#313131]">
                Ready-to-deploy software products tailored to your brand and business workflow.
              </p>
            </MotionReveal>

            <MagneticCta href="/products" variant="primary" className="self-start md:self-auto">
              View All Products
            </MagneticCta>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRODUCTS.map((product) => {
              const imageSrc = MEDIA_ASSETS.products[product.imageKey];
              const whatsappUrl = buildQuickConnectWhatsAppUrl(product.whatsappInquiryLabel);

              return (
                <div
                  key={product.slug}
                  data-gsap="product-card"
                  className="h-full will-change-transform"
                >
                  <TiltCard3D maxTilt={2.5} className="rounded-3xl">
                    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#00000029] bg-[#F5F5F7] transition-colors duration-200 hover:border-[#0071E3]">
                      <Link
                        href={`/products/${product.slug}`}
                        className="relative aspect-[4/3] w-full overflow-hidden bg-[#000000] block"
                      >
                        <Image
                          src={imageSrc}
                          alt={`${product.name} — ${product.tagline}`}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          referrerPolicy="no-referrer"
                          className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-[1.03]"
                        />
                      </Link>

                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <div className="flex items-center gap-2 text-[12px] font-semibold text-[#00224D]">
                            <span>{product.categoryLabel}</span>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#444445] font-normal">
                              {product.deploymentTime}
                            </span>
                          </div>

                          <h3 className="mt-2 font-display text-[24px] sm:text-[28px] font-normal leading-[1.14] tracking-[0.007em] text-[#1D1D1F]">
                            <Link
                              href={`/products/${product.slug}`}
                              className="transition-colors duration-200 hover:text-[#0066CC]"
                            >
                              {product.name}
                            </Link>
                          </h3>

                          <p className="mt-2.5 text-[14px] sm:text-[15px] leading-[1.47] text-[#313131]">
                            {product.summary}
                          </p>
                        </div>

                        <div className="mt-6 pt-4 border-t border-[#00000029] flex flex-wrap items-center justify-between gap-2.5">
                          <Link
                            href={`/products/${product.slug}`}
                            className="group/link inline-flex items-center gap-1.5 text-[14px] font-semibold tracking-[-0.016em] text-[#0066CC] transition-colors duration-200 hover:text-[#0076DF]"
                          >
                            <span>{product.seoAnchorLabel}</span>
                            <ArrowRight
                              className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover/link:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </Link>

                          <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#444445] whitespace-nowrap transition-colors duration-200 hover:text-[#1D1D1F]"
                          >
                            <MessageCircle
                              className="h-3.5 w-3.5 text-[#0066CC]"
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

      {/* 6. WHY FOUNDERS CHOOSE TATVIUM — Snow (#F5F5F7) + Flat White Cards */}
      <section className="bg-[#F5F5F7] py-16 sm:py-20 border-b border-[#00000029]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <MotionReveal className="max-w-2xl mb-12">
            <p className="text-[14px] font-semibold tracking-[-0.016em] text-[#00224D]">
              Why Tatvium
            </p>
            <h2 className="mt-2 font-display text-[32px] sm:text-[40px] font-semibold leading-[1.1] text-[#1D1D1F] text-balance">
              Built for discerning businesses that refuse generic{' '}
              <span className="text-[#0071E3]">templates.</span>
            </h2>
          </MotionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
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
                    className="h-full rounded-3xl border border-[#00000029] bg-[#FFFFFF] p-6 transition-colors duration-200 hover:border-[#0071E3]"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F5F7] border border-[#00000029] text-[#00224D]">
                        <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
                      </span>
                      <p className="font-display text-[18px] font-semibold text-[#0066CC] tabular-nums">
                        {pillar.number}
                      </p>
                    </div>
                    <h3 className="mt-5 font-display text-[20px] font-semibold text-[#1D1D1F] leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.47] text-[#313131]">
                      {pillar.description}
                    </p>
                  </SpotlightSurface>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. OUR PROCESS — Inverse Surface (#000000) Interactive Connected Timeline */}
      <section className="bg-[#000000] text-[#FFFFFF] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
            <MotionReveal className="max-w-2xl space-y-3">
              <p className="text-[14px] font-semibold tracking-[-0.016em] text-[#66B2FF]">
                Our Process
              </p>

              <h2 className="font-display text-[32px] sm:text-[40px] font-semibold leading-[1.1] text-[#FFFFFF] text-balance">
                From idea to <span className="text-[#0071E3]">innovation.</span>
              </h2>

              <p className="font-display text-[18px] sm:text-[21px] font-normal leading-[1.28] tracking-[0.011em] text-[#D2D2D7]">
                Tap or hover any milestone to inspect how Tatvium turns ambitious business
                briefs into fast, dependable production software.
              </p>
            </MotionReveal>

            <Link
              href="/about#process"
              className="group inline-flex h-[44px] items-center gap-2 self-start lg:self-auto rounded-full border border-white/25 px-[21px] text-[15px] font-medium text-[#FFFFFF] whitespace-nowrap transition-colors duration-200 hover:border-[#0071E3] hover:bg-[#0071E3]"
            >
              <span>Explore Our Process</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <HomeProcessInteractive />
        </div>
      </section>

      {/* 8. CLIENT TESTIMONIALS — All 4 Verified Client Stories Visible in SSR DOM */}
      <section className="bg-[#F5F5F7] py-16 sm:py-20 lg:py-24 border-b border-[#00000029]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 sm:mb-12">
            <MotionReveal className="max-w-2xl space-y-3">
              <p className="text-[14px] font-semibold tracking-[-0.016em] text-[#00224D]">
                Client Stories &amp; Proof
              </p>

              <h2 className="font-display text-[32px] sm:text-[40px] font-semibold leading-[1.1] text-[#1D1D1F] text-balance">
                Trusted by founders across India &amp; the{' '}
                <span className="text-[#0071E3]">globe.</span>
              </h2>

              <p className="font-display text-[18px] sm:text-[21px] font-normal leading-[1.28] tracking-[0.011em] text-[#313131]">
                Measured operational outcomes across hospitality, custom D2C e-commerce,
                multi-branch fitness clubs, and enterprise software.
              </p>
            </MotionReveal>

            <MagneticCta
              href="#solution-blueprint"
              variant="primary"
              className="self-start md:self-auto"
            >
              Build Your Blueprint
            </MagneticCta>
          </div>

          <TestimonialSlider />
        </div>
      </section>

      {/* 9. CASE STUDIES & ENGINEERING GUIDES — White Surface (#FFFFFF) */}
      <section className="bg-[#FFFFFF] py-16 sm:py-20 lg:py-24 border-b border-[#00000029]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 sm:mb-12">
            <MotionReveal className="max-w-2xl space-y-3">
              <p className="text-[14px] font-semibold tracking-[-0.016em] text-[#00224D]">
                Case Studies &amp; Guides
              </p>
              <h2 className="font-display text-[32px] sm:text-[40px] font-semibold leading-[1.1] text-[#1D1D1F] text-balance">
                Documented builds &amp; engineering{' '}
                <span className="text-[#0071E3]">playbooks.</span>
              </h2>
              <p className="font-display text-[18px] sm:text-[21px] font-normal leading-[1.28] tracking-[0.011em] text-[#313131]">
                Explore real architectural breakdowns—from restaurant management software in
                India to sub-second custom e-commerce and Core Web Vitals optimization.
              </p>
            </MotionReveal>

            <MagneticCta
              href="/insights"
              variant="outline"
              className="self-start md:self-auto"
            >
              Explore All Case Studies
            </MagneticCta>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CASE_STUDIES.map((study) => (
              <article
                key={study.slug}
                className="group flex h-full flex-col justify-between rounded-3xl border border-[#00000029] bg-[#F5F5F7] p-6 sm:p-7 transition-colors duration-200 hover:border-[#0071E3]"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
                    <span className="font-semibold text-[#00224D]">
                      {study.type} · {study.category}
                    </span>
                    <span className="text-[#444445] tabular-nums">{study.readTime}</span>
                  </div>

                  <h3 className="mt-3 font-display text-[24px] sm:text-[28px] font-normal leading-[1.14] tracking-[0.007em] text-[#1D1D1F]">
                    <Link
                      href={`/insights/${study.slug}`}
                      className="transition-colors duration-200 hover:text-[#0066CC]"
                    >
                      {study.title}
                    </Link>
                  </h3>

                  <p className="mt-2.5 text-[15px] leading-[1.47] text-[#313131]">
                    {study.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#00000029] flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-[13px] font-semibold text-[#1D1D1F]">
                      {study.impactMetric} · {study.clientIndustry}
                    </p>
                    <p className="text-[12px] text-[#444445]">
                      By {study.authorName}, {study.authorRole}
                    </p>
                  </div>

                  <Link
                    href={`/insights/${study.slug}`}
                    className="group/read inline-flex items-center gap-1.5 text-[14px] font-semibold tracking-[-0.016em] text-[#0066CC] whitespace-nowrap transition-colors duration-200 hover:text-[#0076DF]"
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

      {/* 10. INTERACTIVE SOLUTION BLUEPRINT EXPLORER */}
      <section
        id="solution-blueprint"
        className="scroll-mt-24 bg-[#F5F5F7] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <InteractiveConcierge />
        </div>
      </section>

      {/* 11. HOME FAQ — SSR-Complete Accordion + FAQPage Schema */}
      <PageFaqSection
        kicker="Tatvium FAQ"
        heading="Questions clients often ask before we begin."
        subcopy="Everything you need to know about working with Tatvium, launch speeds, and our ready-to-deploy software products."
        faqs={HOME_FAQS}
        variant="white"
      />

      {/* 12. NEWSLETTER LEAD CAPTURE */}
      <section className="bg-[#F5F5F7] py-14 sm:py-18 border-t border-[#00000029]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="rounded-3xl border border-[#00000029] bg-[#FFFFFF] p-7 sm:p-10">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div className="max-w-xl">
                <p className="text-[14px] font-semibold tracking-[-0.016em] text-[#00224D]">
                  Tatvium Dispatch
                </p>
                <h2 className="mt-2 font-display text-[28px] sm:text-[34px] font-semibold leading-[1.18] tracking-[-0.011em] text-[#1D1D1F] text-balance">
                  Receive software insights &amp; product release notes.
                </h2>
                <p className="mt-2.5 text-[15px] text-[#313131] leading-[1.47]">
                  Occasional updates on digital growth, performance engineering, and new
                  releases across our business software suite. No spam.
                </p>
              </div>

              <NewsletterForm variant="light" />
            </div>
          </div>
        </div>
      </section>

      {/* 13. CLOSING CTA BANNER -> FLOWS INTO #000000 LIQUID MOUNTAIN FOOTER */}
      <ClosingCtaBanner
        headline="Can we connect so you can know more?"
        subcopy="Explore a personalized roadmap or talk directly with Tatvium about software crafted around your vision."
        ctaLabel="Explore Your Blueprint"
      />
    </>
  );
}
