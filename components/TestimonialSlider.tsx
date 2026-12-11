import Link from 'next/link';
import { ArrowUpRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '@/lib/tatvium-data';

/**
 * Multi-client visible editorial testimonials grid.
 * Renders all 4 verified client stories in SSR HTML (never hiding stories behind
 * unmounted carousel slides) with city context, measurable results, and direct links
 * to the corresponding Tatvium solution.
 */
export function TestimonialSlider() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
      {TESTIMONIALS.map((item) => (
        <article
          key={item.id}
          className="flex h-full flex-col justify-between rounded-xl border border-[#DFCEB5] bg-[#FFFDF8] p-6 sm:p-7 shadow-[0_14px_34px_-24px_rgba(22,19,16,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C98A55]"
        >
          <div>
            <div className="flex items-center justify-between gap-3 mb-4">
              <Quote className="h-6 w-6 text-[#C98A55] shrink-0" aria-hidden="true" />
              <Link
                href={item.solutionHref}
                className="group inline-flex items-center gap-1 text-xs font-medium text-[#9A5E31] transition-colors hover:text-[#171411]"
              >
                <span>{item.solutionLabel}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <blockquote className="text-sm sm:text-[15px] leading-relaxed text-[#25201A]">
              &ldquo;{item.quote}&rdquo;
            </blockquote>
          </div>

          <div className="mt-6 pt-4 border-t border-[#EFE3D0] space-y-3">
            <div className="flex items-center gap-3">
              <div
                aria-hidden="true"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#12100E] font-serif text-sm font-semibold text-[#E5B889] shrink-0"
              >
                {item.author
                  .split(' ')
                  .map((part) => part[0])
                  .join('')}
              </div>
              <div>
                <p className="text-sm font-semibold text-[#171411]">{item.author}</p>
                <p className="text-xs text-[#6B5F52]">
                  {item.role}, {item.company} · {item.city}
                </p>
              </div>
            </div>

            <p className="text-xs font-semibold text-[#9A5E31] tabular-nums">
              Outcome: {item.outcome}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}
