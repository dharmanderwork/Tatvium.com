import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Check, MessageCircle } from 'lucide-react';
import { BRAND_INFO, PRODUCTS } from '@/lib/tatvium-data';
import { buildProductPageGraph } from '@/lib/tatvium-schema';
import {
  buildQuickConnectWhatsAppUrl,
  getProductBySlug,
  resolveSiteUrl,
} from '@/lib/tatvium-utils';
import { MEDIA_ASSETS } from '@/components/MediaRegistry';
import { InteractiveConcierge } from '@/components/InteractiveConcierge';
import { PageFaqSection } from '@/components/PageFaqSection';
import { ClosingCtaBanner } from '@/components/ClosingCtaBanner';

interface ProductDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: 'Product Not Found' };
  }

  const description = `${product.tagline}. Branded deployment by Tatvium (${BRAND_INFO.city}, India) — ${product.deploymentTime.toLowerCase()}.`;

  return {
    title: `${product.name} — ${product.categoryLabel} by Tatvium`,
    description,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: `${product.name} — Tatvium`,
      description,
      images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: product.name }],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    notFound();
  }

  const baseUrl = resolveSiteUrl({
    APP_URL: process.env.APP_URL,
    VERCEL_PROJECT_PRODUCTION_URL: process.env.VERCEL_PROJECT_PRODUCTION_URL,
    VERCEL_URL: process.env.VERCEL_URL,
  });

  const productImage = MEDIA_ASSETS.products[product.imageKey];
  const connectUrl = buildQuickConnectWhatsAppUrl(product.whatsappInquiryLabel);
  const otherProducts = PRODUCTS.filter((item) => item.slug !== product.slug);
  const softwareJsonLd = buildProductPageGraph(baseUrl, product);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />

      {/* Dedicated Product Hero */}
      <section className="bg-[#F5F5F7] pt-12 pb-16 sm:pt-16 sm:pb-20 border-b border-[#00000029]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[#0066CC] transition-colors duration-200 hover:text-[#0076DF]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>All Tatvium Products</span>
          </Link>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-2 text-[14px] font-semibold text-[#00224D]">
                <span>{product.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#444445] font-normal">{product.deploymentTime}</span>
              </div>

              <h1 className="mt-3 font-display text-[32px] sm:text-[48px] lg:text-[56px] font-semibold leading-[1.13] lg:leading-[1.07] tracking-[0.002em] lg:tracking-[-0.005em] text-[#1D1D1F] text-balance">
                {product.name}
              </h1>

              <p className="mt-3 font-display text-[20px] sm:text-[24px] font-normal leading-[1.24] text-[#313131]">
                {product.tagline}
              </p>

              <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.5] text-[#313131]">
                {product.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#blueprint"
                  className="inline-flex h-[44px] items-center justify-center gap-2 rounded-full bg-[#0071E3] px-[21px] text-[17px] leading-[1.47] tracking-[-0.022em] font-normal text-[#FFFFFF] whitespace-nowrap transition-colors duration-200 hover:bg-[#0076DF]"
                >
                  <span>Customize Your Setup</span>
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

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] lg:aspect-auto lg:h-full min-h-[280px] w-full overflow-hidden rounded-3xl border border-[#00000029] bg-[#000000]">
                <Image
                  src={productImage}
                  alt={`${product.name} software interface showcase by Tatvium`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Measurable Impact Strip */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {product.benefits.map((item) => (
              <div
                key={item.label}
                className="rounded-3xl border border-[#00000029] bg-[#FFFFFF] p-6"
              >
                <p className="font-display text-[32px] sm:text-[40px] font-semibold text-[#1D1D1F] leading-none tabular-nums">
                  {item.metric}
                </p>
                <p className="mt-2 text-[14px] text-[#444445]">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Modules & Highlights — Inverse Surface (#000000) */}
      <section className="bg-[#000000] text-[#FFFFFF] py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 space-y-12">
          <div className="max-w-2xl">
            <p className="text-[14px] font-semibold tracking-[-0.016em] text-[#66B2FF]">
              Platform Architecture
            </p>
            <h2 className="mt-2 font-display text-[32px] sm:text-[40px] font-semibold leading-[1.1] text-[#FFFFFF] text-balance">
              Everything required to run {product.name.toLowerCase()} smoothly.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {product.modules.map((mod, idx) => (
              <div
                key={mod.title}
                className="rounded-3xl border border-white/15 bg-[#111113] p-6 sm:p-7"
              >
                <p className="font-display text-[18px] font-semibold text-[#66B2FF] tabular-nums">
                  0{idx + 1}
                </p>
                <h3 className="mt-2 font-display text-[22px] font-semibold text-[#FFFFFF]">
                  {mod.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.5] text-[#D2D2D7]">{mod.detail}</p>
              </div>
            ))}
          </div>

          <div className="rounded-3xl border border-white/15 bg-[#111113] p-6 sm:p-8">
            <p className="text-[14px] font-semibold tracking-[-0.016em] text-[#66B2FF] mb-4">
              Included Capabilities · Ideal for {product.idealFor}
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {product.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2.5 text-[14px] text-[#F5F5F7]"
                >
                  <Check
                    className="h-4 w-4 text-[#0071E3] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Interactive Blueprint Concierge pre-scoped to this Product */}
      <section id="blueprint" className="scroll-mt-24 bg-[#F5F5F7] py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <InteractiveConcierge
            initialSlug={product.slug}
            heading={`Configure your branded ${product.name.toLowerCase()} rollout.`}
            subcopy="Tap the modules your team needs to see an instant deployment estimate and connect directly with Tatvium on WhatsApp."
          />
        </div>
      </section>

      {/* Product-Specific FAQ */}
      <PageFaqSection
        kicker={`${product.name} FAQ`}
        heading={`Questions business owners ask about ${product.name}.`}
        subcopy="Clear, honest answers about setup, customization, branding, and daily operations."
        faqs={product.faqs}
        variant="white"
      />

      {/* Other Products */}
      <section className="bg-[#F5F5F7] py-14 border-t border-[#00000029]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <h2 className="font-display text-[28px] sm:text-[34px] font-semibold text-[#1D1D1F] mb-6">
            Explore Other Tatvium Products
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherProducts.map((item) => (
              <Link
                key={item.slug}
                href={`/products/${item.slug}`}
                className="group rounded-3xl border border-[#00000029] bg-[#FFFFFF] p-6 transition-colors duration-200 hover:border-[#0071E3]"
              >
                <p className="text-[12px] font-semibold text-[#00224D]">
                  {item.categoryLabel} · {item.deploymentTime}
                </p>
                <h3 className="mt-1.5 font-display text-[24px] font-semibold text-[#1D1D1F] group-hover:text-[#0066CC] transition-colors duration-200">
                  {item.name}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.47] text-[#313131]">{item.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ClosingCtaBanner
        headline={`Want a live walkthrough of ${product.name}?`}
        subcopy="Can we connect so you can experience how Tatvium tailors this platform for your brand?"
        ctaLabel="Connect to Know More"
      />
    </>
  );
}
