'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '@/lib/tatvium-data';
import { buildFaqSchema } from '@/lib/tatvium-schema';

interface PageFaqSectionProps {
  kicker?: string;
  heading?: string;
  subcopy?: string;
  faqs: FaqItem[];
  variant?: 'ivory' | 'sand';
  id?: string;
}

/**
 * Crawlable, SSR-complete FAQ Accordion + FAQPage JSON-LD.
 * All answers stay mounted in the initial DOM using smooth CSS grid-row collapse
 * so Googlebot, Rich Results Test, and assistive technologies always read every
 * question and complete answer cleanly.
 */
export function PageFaqSection({
  kicker = 'Frequently Asked Questions',
  heading = 'Clear answers to help you decide with confidence.',
  subcopy = 'Practical details about timelines, ownership, customization, and how Tatvium works with your team.',
  faqs,
  variant = 'ivory',
  id = 'faq',
}: PageFaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const faqSchema = buildFaqSchema(faqs);

  const bgClass =
    variant === 'sand'
      ? 'bg-[#F2E6D0] border-t border-[#E3D3BA]'
      : 'bg-[#FAF3E6] border-t border-[#E5D7C1]';

  return (
    <section id={id} className={`scroll-mt-24 py-16 sm:py-20 ${bgClass}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left editorial intro */}
          <div className="lg:col-span-4 space-y-3.5">
            <div className="flex items-center gap-3">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#A86A3A]">
                {kicker}
              </p>
              <span aria-hidden="true" className="h-px w-10 bg-[#D6BC9C]" />
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold leading-tight text-[#15120F] text-balance">
              {heading}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#574D42]">
              {subcopy}
            </p>
          </div>

          {/* Right accordion list — ALL answers remain present in SSR DOM */}
          <div className="lg:col-span-8 divide-y divide-[#DFCEB5] rounded-2xl border border-[#DFCEB5] bg-[#FFFDF8] overflow-hidden">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `${id}-panel-${idx}`;
              const buttonId = `${id}-button-${idx}`;

              return (
                <div key={item.question} className="px-6 sm:px-7">
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left text-base sm:text-lg font-medium text-[#171411] transition-colors hover:text-[#A86A3A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#A86A3A]"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#A86A3A] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-6 pr-4 text-sm sm:text-base leading-relaxed text-[#574D42]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
