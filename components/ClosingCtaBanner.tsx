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
    <section className="relative overflow-hidden bg-[#000000] border-t border-white/15">
      <div
        aria-hidden="true"
        data-gsap="cta-backdrop"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_50%_0%,rgba(0,113,227,0.22),transparent_72%)]"
      />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 pt-14 pb-10 sm:pt-16 sm:pb-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-[32px] sm:text-[40px] font-semibold leading-[1.1] tracking-[-0.005em] text-[#FFFFFF] text-balance">
              {headline}
            </h2>
            <p className="mt-3 text-[17px] sm:text-[21px] leading-[1.32] tracking-[0.011em] text-[#D2D2D7]">
              {subcopy}
            </p>
          </div>

          <MagneticCta href={ctaHref} variant="primary" className="w-full sm:w-auto px-7">
            {ctaLabel}
          </MagneticCta>
        </div>
      </div>
    </section>
  );
}
