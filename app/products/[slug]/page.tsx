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
      <section className="bg-[#FAF3E6] pt-12 pb-16 sm:pt-16 sm:pb-20 border-b border-[#E5D7C1]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#6B5F52] transition-colors hover:text-[#171411]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#A86A3A]" aria-hidden="true" />
            <span>All Tatvium Products</span>
          </Link>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#A86A3A]">
                <span>{product.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#6B5F52]">{product.deploymentTime}</span>
              </div>

              <h1 className="mt-3 font-serif text-[clamp(2.35rem,4.4vw,3.8rem)] font-semibold leading-[1.06] text-[#15120F] text-balance">
                {product.name}
              </h1>

              <p className="mt-3 text-base sm:text-lg font-medium text-[#3D352D]">
                {product.tagline}
              </p>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#574D42]">
                {product.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#blueprint"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#12100E] px-6 py-3 text-sm font-medium text-[#FAF3E6] whitespace-nowrap transition-colors hover:bg-[#29231D]"
                >
                  <span>Customize Your Setup</span>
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

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] lg:aspect-auto lg:h-full min-h-[280px] w-full overflow-hidden rounded-2xl border border-[#DFCEB5] bg-[#1A1714] shadow-[0_24px_60px_-30px_rgba(22,19,16,0.28)]">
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
          <div className="mt-12 pt-8 border-t border-[#E4D5BE] grid grid-cols-1 sm:grid-cols-3 gap-6">
            {product.benefits.map((item) => (
              <div key={item.label}>
                <p className="font-serif text-3xl sm:text-4xl font-semibold text-[#171411] tabular-nums">
                  {item.metric}
                </p>
                <p className="mt-1 text-sm text-[#574D42]">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Modules & Highlights */}
      <section className="bg-[#12100E] text-[#FAF3E6] py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 space-y-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#C98A55]">
              Platform Architecture
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#FAF3E6] text-balance">
              Everything required to run {product.name.toLowerCase()} smoothly.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {product.modules.map((mod, idx) => (
              <div
                key={mod.title}
                className="rounded-xl border border-[#2C241D] bg-[#181512] p-6"
              >
                <p className="font-serif text-xl font-medium text-[#C98A55] tabular-nums">
                  0{idx + 1}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-[#FAF3E6]">{mod.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A89C8E]">{mod.detail}</p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-[#2C241D] bg-[#171411] p-6 sm:p-8">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#C98A55] mb-4">
              Included Capabilities · Ideal for {product.idealFor}
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {product.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2.5 text-sm text-[#E5DACB]">
                  <Check className="h-4 w-4 text-[#C98A55] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Interactive Blueprint Concierge pre-scoped to this Product */}
      <section id="blueprint" className="scroll-mt-24 bg-[#FAF3E6] py-16 sm:py-20">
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
        variant="sand"
      />

      {/* Other Products */}
      <section className="bg-[#FAF3E6] py-14 border-t border-[#E5D7C1]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#15120F] mb-6">
            Explore Other Tatvium Products
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherProducts.map((item) => (
              <Link
                key={item.slug}
                href={`/products/${item.slug}`}
                className="group rounded-xl border border-[#DFCEB5] bg-[#FFFDF8] p-6 transition-all hover:-translate-y-0.5 hover:border-[#C98A55]"
              >
                <p className="text-xs font-medium text-[#A86A3A]">
                  {item.categoryLabel} · {item.deploymentTime}
                </p>
                <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#171411] group-hover:text-[#A86A3A] transition-colors">
                  {item.name}
                </h3>
                <p className="mt-2 text-sm text-[#574D42]">{item.summary}</p>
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
