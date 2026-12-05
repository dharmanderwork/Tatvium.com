'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { TESTIMONIALS } from '@/lib/tatvium-data';

export function TestimonialSlider() {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIALS[index];

  function handlePrev() {
    setIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  }

  function handleNext() {
    setIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  }

  return (
    <div className="relative">
      <div className="rounded-xl border border-[#E3D3BA] bg-[#FFFDF8] p-7 sm:p-9 shadow-[0_14px_36px_-22px_rgba(22,19,16,0.18)]">
        <Quote className="h-8 w-8 text-[#C98A55] mb-4" aria-hidden="true" />

        <div className="min-h-[155px] sm:min-h-[135px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              <blockquote className="text-base sm:text-lg leading-relaxed text-[#25201A]">
                &ldquo;{current.quote}&rdquo;
              </blockquote>

              <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-5 border-t border-[#EFE3D0]">
                <div className="flex items-center gap-3.5">
                  <div
                    aria-hidden="true"
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-[#12100E] font-serif text-base font-semibold text-[#E5B889] shrink-0"
                  >
                    {current.author
                      .split(' ')
                      .map((part) => part[0])
                      .join('')}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#171411]">{current.author}</p>
                    <p className="text-xs text-[#6B5F52]">
                      {current.role} · {current.company}
                    </p>
                  </div>
                </div>

                <p className="text-xs font-medium text-[#9A5E31] tabular-nums">
                  {current.outcome}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Controls & Indicator Dots */}
      <div className="mt-6 flex items-center justify-between">
        <div className="flex items-center gap-2" role="tablist" aria-label="Client testimonials">
          {TESTIMONIALS.map((item, i) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`View testimonial from ${item.author}`}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-all duration-200 ${
                i === index
                  ? 'w-7 bg-[#A86A3A]'
                  : 'w-2 bg-[#D6C4AA] hover:bg-[#B99E7D]'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D4C2A8] bg-[#FAF3E6] text-[#171411] transition-colors hover:border-[#A86A3A] hover:bg-[#F1E4CD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A86A3A]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D4C2A8] bg-[#FAF3E6] text-[#171411] transition-colors hover:border-[#A86A3A] hover:bg-[#F1E4CD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A86A3A]"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
