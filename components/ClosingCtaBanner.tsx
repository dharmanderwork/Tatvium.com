import Image from 'next/image';
import { MEDIA_ASSETS } from './MediaRegistry';
import { MagneticCta } from './PremiumInteractions';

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
      <div className="absolute inset-0 overflow-hidden">
        <div data-gsap="cta-backdrop" className="absolute inset-0 will-change-transform">
          <Image
            src={MEDIA_ASSETS.ctaWavesBackdrop}
            alt=""
            fill
            sizes="100vw"
            referrerPolicy="no-referrer"
            className="object-cover opacity-55"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#12100E]/92 via-[#12100E]/75 to-[#12100E]/88"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-transparent to-[#12100E]"
        />
      </div>

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 pt-14 pb-10 sm:pt-16 sm:pb-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#FAF3E6] text-balance">
              {headline}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#C5B9AA] leading-relaxed">
              {subcopy}
            </p>
          </div>

          <MagneticCta href={ctaHref} variant="copper" className="w-full sm:w-auto px-7">
            {ctaLabel}
          </MagneticCta>
        </div>
      </div>
    </section>
  );
}
