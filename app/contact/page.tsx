import type { Metadata } from 'next';
import {
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ExternalLink,
} from 'lucide-react';
import { BRAND_INFO } from '@/lib/tatvium-data';
import { buildQuickSupportWhatsAppUrl } from '@/lib/tatvium-utils';
import { WhatsAppContactForm } from '@/components/WhatsAppContactForm';
import { NewsletterForm } from '@/components/NewsletterForm';

export const metadata: Metadata = {
  title: 'Contact & WhatsApp Support — Tatvium',
  description:
    'Connect with Tatvium (tatvium.com) via our direct WhatsApp contact form, customer support line (+91 93553 24174), email, or Instagram @tatvium.com.',
  alternates: { canonical: '/contact' },
};

interface ContactPageProps {
  searchParams: Promise<{ interest?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const defaultInterest = typeof params?.interest === 'string' ? params.interest : '';
  const directSupportUrl = buildQuickSupportWhatsAppUrl();

  return (
    <>
      {/* Hero */}
      <section className="bg-[#FAF3E6] pt-14 pb-12 sm:pt-20 sm:pb-14 border-b border-[#E5D7C1]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#A86A3A]">
                Contact &amp; Customer Support
              </p>
              <span aria-hidden="true" className="h-px w-10 bg-[#D6BC9C]" />
            </div>

            <h1 className="mt-4 font-serif text-[clamp(2.35rem,4.4vw,3.75rem)] font-semibold leading-[1.08] text-[#15120F] text-balance">
              Let&apos;s bring your next digital product to{' '}
              <span className="text-[#A86A3A]">life.</span>
            </h1>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#52483E]">
              Submit your brief below to send a structured message directly to Tatvium on
              WhatsApp, or connect immediately with our customer support desk.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="bg-[#FAF3E6] py-14 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left: WhatsApp Contact Form */}
            <div className="lg:col-span-7">
              <WhatsAppContactForm defaultInterest={defaultInterest} />
            </div>

            {/* Right: Direct Support Channels & Social Links */}
            <div className="lg:col-span-5 space-y-6">
              {/* Direct WhatsApp Support Card */}
              <div className="rounded-xl bg-[#12100E] text-[#FAF3E6] p-7 border border-[#2C241D]">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#C98A55]">
                  Direct Customer Support
                </p>
                <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold">
                  Instant WhatsApp Desk
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#B5A99A]">
                  Have a quick question about custom software, Restaurant Management,
                  E-Commerce, or Gym Management? Chat with our specialists directly.
                </p>

                <div className="mt-6 flex flex-col gap-3">
                  <a
                    href={directSupportUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#C98A55] px-5 py-3 text-sm font-semibold text-[#12100E] whitespace-nowrap transition-colors hover:bg-[#D89B67]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Open WhatsApp Support</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  <a
                    href={`tel:+91${BRAND_INFO.phoneRaw}`}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#342B23] px-5 py-2.5 text-sm font-medium text-[#FAF3E6] whitespace-nowrap transition-colors hover:border-[#C98A55]/60 hover:bg-[#1C1814]"
                  >
                    <Phone className="h-4 w-4 text-[#C98A55]" aria-hidden="true" />
                    <span className="tabular-nums">Call {BRAND_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              {/* Other Ways to Connect */}
              <div className="rounded-xl border border-[#DFCEB5] bg-[#FFFDF8] p-7 space-y-4">
                <h2 className="font-serif text-2xl font-semibold text-[#171411]">
                  Official Channels
                </h2>

                <ul className="space-y-3.5 text-sm">
                  <li>
                    <a
                      href={BRAND_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 rounded-lg border border-[#EFE3D0] p-3.5 transition-colors hover:border-[#C98A55] hover:bg-[#FAF3E6]"
                    >
                      <span className="flex items-center gap-3 text-[#171411] font-medium">
                        <Instagram className="h-4 w-4 text-[#A86A3A]" aria-hidden="true" />
                        <span>Instagram · {BRAND_INFO.instagramHandle}</span>
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 text-[#8A7D6F]" aria-hidden="true" />
                    </a>
                  </li>

                  <li>
                    <a
                      href={`mailto:${BRAND_INFO.email}`}
                      className="flex items-center justify-between gap-3 rounded-lg border border-[#EFE3D0] p-3.5 transition-colors hover:border-[#C98A55] hover:bg-[#FAF3E6]"
                    >
                      <span className="flex items-center gap-3 text-[#171411] font-medium">
                        <Mail className="h-4 w-4 text-[#A86A3A]" aria-hidden="true" />
                        <span>{BRAND_INFO.email}</span>
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 text-[#8A7D6F]" aria-hidden="true" />
                    </a>
                  </li>

                  <li className="flex items-center gap-3 px-3.5 py-2 text-[#574D42]">
                    <MapPin className="h-4 w-4 text-[#A86A3A] shrink-0" aria-hidden="true" />
                    <span>{BRAND_INFO.location}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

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
