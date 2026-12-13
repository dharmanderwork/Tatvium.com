import type { Metadata } from 'next';
import { PRODUCTS_OVERVIEW_FAQS } from '@/lib/tatvium-data';
import { ProductsShowcaseClient } from '@/components/ProductsShowcaseClient';
import { PageFaqSection } from '@/components/PageFaqSection';
import { ClosingCtaBanner } from '@/components/ClosingCtaBanner';

export const metadata: Metadata = {
  title: 'Products — Restaurant, Custom E-Commerce & Gym Management Software',
  description:
    'Discover Tatvium ready-to-launch business software: Complete Restaurant Management System with table booking & order tracking, Custom E-Commerce Store, and Gym Management Software.',
  alternates: { canonical: '/products' },
};

export default function ProductsPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="bg-[#F5F5F7] pt-14 pb-14 sm:pt-20 sm:pb-16 border-b border-[#00000029]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-[14px] font-semibold tracking-[-0.016em] text-[#00224D]">
              Tatvium Software Suite
            </p>

            <h1 className="mt-3 font-display text-[32px] sm:text-[48px] lg:text-[56px] font-semibold leading-[1.13] lg:leading-[1.07] tracking-[0.002em] lg:tracking-[-0.005em] text-[#1D1D1F] text-balance">
              Purpose-built products ready for your{' '}
              <span className="text-[#0071E3]">business.</span>
            </h1>

            <p className="mt-5 font-display text-[18px] sm:text-[21px] font-normal leading-[1.28] tracking-[0.011em] text-[#313131]">
              Launch faster with proven Tatvium platforms—customized to your brand identity,
              hosted for high speed, and paired with direct WhatsApp conversations whenever
              you want to know more.
            </p>
          </div>
        </div>
      </section>

      {/* Filterable Product Showcase */}
      <section className="bg-[#F5F5F7] py-14 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <ProductsShowcaseClient />
        </div>
      </section>

      {/* Deployment Assurance Strip */}
      <section className="bg-[#FFFFFF] py-14 sm:py-16 border-t border-[#00000029]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-3xl border border-[#00000029] bg-[#F5F5F7] p-6 sm:p-7">
              <p className="font-display text-[18px] font-semibold text-[#0066CC] tabular-nums">
                01
              </p>
              <h2 className="mt-2 font-display text-[22px] font-semibold text-[#1D1D1F]">
                Tailored to Your Brand
              </h2>
              <p className="mt-2 text-[14px] leading-[1.5] text-[#313131]">
                Every product deployment is configured with your domain, visual identity,
                pricing rules, and operational preferences.
              </p>
            </div>
            <div className="rounded-3xl border border-[#00000029] bg-[#F5F5F7] p-6 sm:p-7">
              <p className="font-display text-[18px] font-semibold text-[#0066CC] tabular-nums">
                02
              </p>
              <h2 className="mt-2 font-display text-[22px] font-semibold text-[#1D1D1F]">
                Staff Onboarding Included
              </h2>
              <p className="mt-2 text-[14px] leading-[1.5] text-[#313131]">
                We walk your restaurant hosts, store managers, or gym trainers through live
                workflows so adoption is effortless from day one.
              </p>
            </div>
            <div className="rounded-3xl border border-[#00000029] bg-[#F5F5F7] p-6 sm:p-7">
              <p className="font-display text-[18px] font-semibold text-[#0066CC] tabular-nums">
                03
              </p>
              <h2 className="mt-2 font-display text-[22px] font-semibold text-[#1D1D1F]">
                Direct Connection Whenever You Need
              </h2>
              <p className="mt-2 text-[14px] leading-[1.5] text-[#313131]">
                Connect with Tatvium&apos;s engineers directly on WhatsApp whenever you want
                to explore extensions or know more about upcoming releases.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Page FAQ */}
      <PageFaqSection
        kicker="Products FAQ"
        heading="Common questions about Tatvium’s software products."
        subcopy="Answers on branding, white-label customization, staff onboarding, and live product walkthroughs."
        faqs={PRODUCTS_OVERVIEW_FAQS}
        variant="snow"
      />

      <ClosingCtaBanner
        headline="Want a live walkthrough of any Tatvium product?"
        subcopy="Can we connect so you can see Restaurant Management, Custom E-Commerce, or Gym Management in action?"
        ctaLabel="Connect to Know More"
      />
    </>
  );
}
