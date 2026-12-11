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
      <section className="bg-[#FAF3E6] pt-14 pb-12 sm:pt-20 sm:pb-14 border-b border-[#E5D7C1]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#A86A3A]">
                Connect With Tatvium
              </p>
              <span aria-hidden="true" className="h-px w-10 bg-[#D6BC9C]" />
            </div>

            <h1 className="mt-4 font-serif text-[clamp(2.35rem,4.4vw,3.75rem)] font-semibold leading-[1.08] text-[#15120F] text-balance">
              Can we connect so you can know{' '}
              <span className="text-[#A86A3A]">more?</span>
            </h1>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#52483E]">
              Skip tedious contact forms. Tap through our interactive Solution Blueprint below
              to see your estimated launch window immediately—then share it straight to our
              WhatsApp in a single tap.
            </p>
          </div>
        </div>
      </section>

      {/* Zero-Form Interactive Solution Blueprint */}
      <section className="bg-[#FAF3E6] py-14 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <InteractiveConcierge initialSlug={initialSlug} compactHeader />

          {/* Direct Channels Strip */}
          <div className="mt-14 pt-12 border-t border-[#E4D5BE] grid grid-cols-1 md:grid-cols-3 gap-6">
            <a
              href={directConnectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl bg-[#12100E] text-[#FAF3E6] p-6 border border-[#2C241D] transition-all hover:-translate-y-0.5 hover:border-[#C98A55]"
            >
              <MessageCircle className="h-5 w-5 text-[#C98A55]" aria-hidden="true" />
              <h2 className="mt-4 font-serif text-2xl font-semibold">
                Direct WhatsApp Chat
              </h2>
              <p className="mt-1.5 text-sm text-[#B5A99A]">
                Can we connect right now to discuss your idea or walk through a product?
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#C98A55] group-hover:text-[#F0C79E]">
                <span>Open WhatsApp ({BRAND_INFO.phoneDisplay})</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>

            <a
              href={`tel:+91${BRAND_INFO.phoneRaw}`}
              className="group rounded-xl border border-[#DFCEB5] bg-[#FFFDF8] p-6 transition-all hover:-translate-y-0.5 hover:border-[#C98A55]"
            >
              <Phone className="h-5 w-5 text-[#A86A3A]" aria-hidden="true" />
              <h2 className="mt-4 font-serif text-2xl font-semibold text-[#171411]">
                Speak Directly
              </h2>
              <p className="mt-1.5 text-sm text-[#574D42]">
                Prefer a quick phone conversation before deciding? Reach us directly.
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#A86A3A] tabular-nums">
                <span>Call {BRAND_INFO.phoneDisplay}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>

            <div className="rounded-xl border border-[#DFCEB5] bg-[#FFFDF8] p-6 space-y-3">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#A86A3A]">
                Official Channels
              </p>
              <div className="space-y-2.5 text-sm">
                <a
                  href={BRAND_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between text-[#171411] hover:text-[#A86A3A] transition-colors"
                >
                  <span className="inline-flex items-center gap-2 font-medium">
                    <Instagram className="h-4 w-4 text-[#A86A3A]" aria-hidden="true" />
                    <span>Instagram · {BRAND_INFO.instagramHandle}</span>
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#8A7D6F]" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="flex items-center justify-between text-[#171411] hover:text-[#A86A3A] transition-colors"
                >
                  <span className="inline-flex items-center gap-2 font-medium">
                    <Mail className="h-4 w-4 text-[#A86A3A]" aria-hidden="true" />
                    <span>{BRAND_INFO.email}</span>
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#8A7D6F]" aria-hidden="true" />
                </a>
                <p className="inline-flex items-start gap-2 text-xs text-[#6B5F52] pt-1">
                  <MapPin className="h-3.5 w-3.5 text-[#A86A3A] shrink-0 mt-0.5" aria-hidden="true" />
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
        variant="ivory"
      />

      {/* Newsletter Lead Capture Strip */}
      <section className="bg-[#12100E] text-[#FAF3E6] py-14 border-t border-[#26201A]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#C98A55]">
              Newsletter
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold">
              Stay connected with Tatvium updates.
            </h2>
            <p className="mt-2 text-sm text-[#B5A99A]">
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
