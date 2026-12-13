import Link from 'next/link';
import { ArrowUpRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '@/lib/tatvium-data';

/**
 * Multi-client visible testimonials grid styled to Apple DESIGN.md flat white cards
 * on Snow (#F5F5F7) with hairline #00000029 borders and zero drop shadows.
 */
export function TestimonialSlider() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {TESTIMONIALS.map((item) => (
        <article
          key={item.id}
          className="flex h-full flex-col justify-between rounded-2xl border border-[#00000029] bg-[#FFFFFF] p-6 sm:p-7 transition-colors duration-200 hover:border-[#0071E3]"
        >
          <div>
            <div className="flex items-center justify-between gap-3 mb-4">
              <Quote className="h-6 w-6 text-[#00224D] shrink-0" aria-hidden="true" />
              <Link
                href={item.solutionHref}
                className="group inline-flex items-center gap-1 text-[14px] font-semibold tracking-[-0.016em] text-[#0066CC] transition-colors duration-200 hover:text-[#0076DF]"
              >
                <span>{item.solutionLabel}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <blockquote className="text-[16px] sm:text-[17px] leading-[1.47] tracking-[-0.012em] text-[#1D1D1F]">
              &ldquo;{item.quote}&rdquo;
            </blockquote>
          </div>

          <div className="mt-6 pt-4 border-t border-[#00000029] space-y-3">
            <div className="flex items-center gap-3">
              <div
                aria-hidden="true"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#00224D] font-display text-[14px] font-semibold text-[#FFFFFF] shrink-0"
              >
                {item.author
                  .split(' ')
                  .map((part) => part[0])
                  .join('')}
              </div>
              <div>
                <p className="text-[14px] font-semibold tracking-[-0.016em] text-[#1D1D1F]">
                  {item.author}
                </p>
                <p className="text-[12px] leading-[1.33] tracking-[-0.01em] text-[#444445]">
                  {item.role}, {item.company} · {item.city}
                </p>
              </div>
            </div>

            <p className="text-[13px] font-semibold text-[#0066CC] tabular-nums">
              Outcome: {item.outcome}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}
