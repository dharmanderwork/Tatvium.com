import type { Metadata } from 'next';
import {
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ExternalLink,
} from 'lucide-react';
import { BRAND_INFO, CONTACT_FAQS } from '@/lib/tatvium-data';
import { buildQuickConnectWhatsAppUrl } from '@/lib/tatvium-utils';
import { InteractiveConcierge } from '@/components/InteractiveConcierge';
import { PageFaqSection } from '@/components/PageFaqSection';
import { NewsletterForm } from '@/components/NewsletterForm';

export const metadata: Metadata = {
  title: 'Connect With Tatvium — Interactive Blueprint & Direct WhatsApp',
  description:
    'Explore your custom software blueprint in 30 seconds and connect directly with Tatvium in Noida, India on WhatsApp (+91 93553 24174) or email.',
  alternates: { canonical: '/contact' },
};

interface ContactPageProps {
  searchParams: Promise<{ interest?: string; slug?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const initialSlug = typeof params?.slug === 'string' ? params.slug : undefined;
  const directConnectUrl = buildQuickConnectWhatsAppUrl();

  return (
    <>
      {/* Hero */}
      <section className="bg-[#F5F5F7] pt-14 pb-12 sm:pt-20 sm:pb-14 border-b border-[#00000029]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-[14px] font-semibold tracking-[-0.016em] text-[#00224D]">
              Connect With Tatvium
            </p>

            <h1 className="mt-3 font-display text-[32px] sm:text-[48px] lg:text-[56px] font-semibold leading-[1.13] lg:leading-[1.07] tracking-[0.002em] lg:tracking-[-0.005em] text-[#1D1D1F] text-balance">
              Can we connect so you can know{' '}
              <span className="text-[#0071E3]">more?</span>
            </h1>

            <p className="mt-5 font-display text-[18px] sm:text-[21px] font-normal leading-[1.28] tracking-[0.011em] text-[#313131]">
              Skip tedious contact forms. Tap through our interactive Solution Blueprint below
              to see your estimated launch window immediately—then share it straight to our
              WhatsApp in a single tap.
            </p>
          </div>
        </div>
      </section>

      {/* Zero-Form Interactive Solution Blueprint */}
      <section className="bg-[#F5F5F7] py-14 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <InteractiveConcierge initialSlug={initialSlug} compactHeader />

          {/* Direct Channels Strip */}
          <div className="mt-14 pt-12 border-t border-[#00000029] grid grid-cols-1 md:grid-cols-3 gap-6">
            <a
              href={directConnectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-3xl bg-[#000000] text-[#FFFFFF] p-6 sm:p-7 border border-white/15 transition-colors duration-200 hover:border-[#0071E3]"
            >
              <MessageCircle className="h-5 w-5 text-[#0071E3]" aria-hidden="true" />
              <h2 className="mt-4 font-display text-[24px] font-semibold">
                Direct WhatsApp Chat
              </h2>
              <p className="mt-1.5 text-[14px] text-[#D2D2D7] leading-[1.47]">
                Can we connect right now to discuss your idea or walk through a product?
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#66B2FF] group-hover:text-[#FFFFFF] transition-colors duration-200">
                <span>Open WhatsApp ({BRAND_INFO.phoneDisplay})</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>

            <a
              href={`tel:+91${BRAND_INFO.phoneRaw}`}
              className="group rounded-3xl border border-[#00000029] bg-[#FFFFFF] p-6 sm:p-7 transition-colors duration-200 hover:border-[#0071E3]"
            >
              <Phone className="h-5 w-5 text-[#00224D]" aria-hidden="true" />
              <h2 className="mt-4 font-display text-[24px] font-semibold text-[#1D1D1F]">
                Speak Directly
              </h2>
              <p className="mt-1.5 text-[14px] text-[#313131] leading-[1.47]">
                Prefer a quick phone conversation before deciding? Reach us directly.
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0066CC] tabular-nums group-hover:text-[#0076DF] transition-colors duration-200">
                <span>Call {BRAND_INFO.phoneDisplay}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>

            <div className="rounded-3xl border border-[#00000029] bg-[#FFFFFF] p-6 sm:p-7 space-y-3">
              <p className="text-[14px] font-semibold tracking-[-0.016em] text-[#00224D]">
                Official Channels
              </p>
              <div className="space-y-2.5 text-[14px]">
                <a
                  href={BRAND_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between text-[#1D1D1F] hover:text-[#0066CC] transition-colors duration-200"
                >
                  <span className="inline-flex items-center gap-2 font-medium">
                    <Instagram className="h-4 w-4 text-[#00224D]" aria-hidden="true" />
                    <span>Instagram · {BRAND_INFO.instagramHandle}</span>
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#444445]" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="flex items-center justify-between text-[#1D1D1F] hover:text-[#0066CC] transition-colors duration-200"
                >
                  <span className="inline-flex items-center gap-2 font-medium">
                    <Mail className="h-4 w-4 text-[#00224D]" aria-hidden="true" />
                    <span>{BRAND_INFO.email}</span>
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#444445]" aria-hidden="true" />
                </a>
                <p className="inline-flex items-start gap-2 text-[12px] text-[#444445] pt-1">
                  <MapPin
                    className="h-3.5 w-3.5 text-[#00224D] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    {BRAND_INFO.streetAddress}, {BRAND_INFO.city}, {BRAND_INFO.region}{' '}
                    {BRAND_INFO.postalCode}, {BRAND_INFO.countryName}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Page FAQ */}
      <PageFaqSection
        kicker="Connection FAQ"
        heading="Questions about connecting with Tatvium."
        subcopy="How our interactive blueprint works, typical response speed, and what happens on our first call."
        faqs={CONTACT_FAQS}
        variant="white"
      />

      {/* Newsletter Lead Capture Strip -> Flows seamlessly into #000000 Liquid Footer */}
      <section className="bg-[#000000] text-[#FFFFFF] py-14 border-t border-white/15">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-xl">
            <p className="text-[14px] font-semibold tracking-[-0.016em] text-[#66B2FF]">
              Newsletter
            </p>
            <h2 className="mt-2 font-display text-[28px] sm:text-[34px] font-semibold leading-[1.18]">
              Stay connected with Tatvium updates.
            </h2>
            <p className="mt-2 text-[15px] text-[#D2D2D7]">
              Subscribe to receive product launches, software guides, and digital strategy
              notes directly in your inbox.
            </p>
          </div>
          <NewsletterForm variant="dark" />
        </div>
      </section>
    </>
  );
}
