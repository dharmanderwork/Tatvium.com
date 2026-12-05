import type { Metadata } from 'next';
import { ProductsShowcaseClient } from '@/components/ProductsShowcaseClient';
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
      <section className="bg-[#FAF3E6] pt-14 pb-14 sm:pt-20 sm:pb-16 border-b border-[#E5D7C1]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#A86A3A]">
                Tatvium Software Suite
              </p>
              <span aria-hidden="true" className="h-px w-10 bg-[#D6BC9C]" />
            </div>

            <h1 className="mt-4 font-serif text-[clamp(2.35rem,4.4vw,3.75rem)] font-semibold leading-[1.08] text-[#15120F] text-balance">
              Purpose-built products ready for your{' '}
              <span className="text-[#A86A3A]">business.</span>
            </h1>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#52483E]">
              Launch faster with proven Tatvium platforms—customized to your brand identity,
              hosted for high speed, and backed by direct WhatsApp customer support.
            </p>
          </div>
        </div>
      </section>

      {/* Filterable Product Showcase */}
      <section className="bg-[#FAF3E6] py-14 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <ProductsShowcaseClient />
        </div>
      </section>

      {/* Deployment Assurance Strip */}
      <section className="bg-[#F2E6D0] py-14 sm:py-16 border-t border-[#E3D3BA]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <p className="font-serif text-xl font-semibold text-[#A86A3A] tabular-nums">01</p>
              <h2 className="mt-1.5 text-lg font-semibold text-[#171411]">
                Tailored to Your Brand
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#574D42]">
                Every product deployment is configured with your domain, visual identity,
                pricing rules, and operational preferences.
              </p>
            </div>
            <div>
              <p className="font-serif text-xl font-semibold text-[#A86A3A] tabular-nums">02</p>
              <h2 className="mt-1.5 text-lg font-semibold text-[#171411]">
                Staff Onboarding Included
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#574D42]">
                We walk your restaurant hosts, store managers, or gym trainers through live
                workflows so adoption is effortless from day one.
              </p>
            </div>
            <div>
              <p className="font-serif text-xl font-semibold text-[#A86A3A] tabular-nums">03</p>
              <h2 className="mt-1.5 text-lg font-semibold text-[#171411]">
                Direct WhatsApp Support
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#574D42]">
                Reach Tatvium&apos;s support engineers directly on WhatsApp whenever you need
                assistance or future feature extensions.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ClosingCtaBanner
        headline="Want a live walkthrough of any Tatvium product?"
        subcopy="Book a tailored demo for Restaurant Management, Custom E-Commerce, or Gym Management Software."
        ctaLabel="Schedule a Product Demo"
      />
    </>
  );
}
