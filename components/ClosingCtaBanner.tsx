import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { MEDIA_ASSETS } from './MediaRegistry';

interface ClosingCtaBannerProps {
  headline?: string;
  subcopy?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export function ClosingCtaBanner({
  headline = 'Let’s Build Something Extraordinary Together.',
  subcopy = 'Partner with Tatvium for tailored software, refined digital experiences, and ready-to-launch business platforms.',
  ctaLabel = 'Start a Project',
  ctaHref = '/contact',
}: ClosingCtaBannerProps) {
  return (
    <section className="relative overflow-hidden bg-[#12100E] border-t border-[#26201A]">
      <div className="absolute inset-0">
        <Image
          src={MEDIA_ASSETS.ctaWavesBackdrop}
          alt=""
          fill
          sizes="100vw"
          referrerPolicy="no-referrer"
          className="object-cover opacity-55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#12100E]/92 via-[#12100E]/75 to-[#12100E]/88"
        />
      </div>

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 py-14 sm:py-16">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#FAF3E6] text-balance">
              {headline}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#C5B9AA] leading-relaxed">
              {subcopy}
            </p>
          </div>

          <Link
            href={ctaHref}
            className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg bg-[#C98A55] px-7 py-3 text-sm font-semibold text-[#12100E] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#D89B67] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF3E6]"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
