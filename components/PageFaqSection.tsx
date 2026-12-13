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
  variant?: 'ivory' | 'sand' | 'snow' | 'white';
  id?: string;
}

/**
 * Crawlable, SSR-complete FAQ Accordion + FAQPage JSON-LD
 * Styled with Apple DESIGN.md flat tonal surfaces (#F5F5F7 / #FFFFFF) and #00000029 borders.
 */
export function PageFaqSection({
  kicker = 'Frequently Asked Questions',
  heading = 'Clear answers to help you decide with confidence.',
  subcopy = 'Practical details about timelines, ownership, customization, and how Tatvium works with your team.',
  faqs,
  variant = 'snow',
  id = 'faq',
}: PageFaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const faqSchema = buildFaqSchema(faqs);

  const isWhiteBg = variant === 'sand' || variant === 'white';
  const sectionBgClass = isWhiteBg
    ? 'bg-[#FFFFFF] border-t border-[#00000029]'
    : 'bg-[#F5F5F7] border-t border-[#00000029]';
  const cardBgClass = isWhiteBg ? 'bg-[#F5F5F7]' : 'bg-[#FFFFFF]';

  return (
    <section id={id} className={`scroll-mt-24 py-16 sm:py-20 ${sectionBgClass}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left editorial intro */}
          <div className="lg:col-span-4 space-y-3">
            <p className="text-[14px] font-semibold leading-[1.29] tracking-[-0.016em] text-[#00224D]">
              {kicker}
            </p>
            <h2 className="font-display text-[32px] sm:text-[40px] font-semibold leading-[1.1] text-[#1D1D1F] text-balance">
              {heading}
            </h2>
            <p className="text-[16px] leading-[1.47] text-[#313131]">
              {subcopy}
            </p>
          </div>

          {/* Right accordion list — ALL answers remain present in SSR DOM */}
          <div
            className={`lg:col-span-8 divide-y divide-[#00000029] rounded-3xl border border-[#00000029] ${cardBgClass} overflow-hidden`}
          >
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
                      className="flex w-full items-center justify-between gap-4 py-5 text-left text-[17px] leading-[1.4] tracking-[-0.018em] font-semibold text-[#1D1D1F] transition-colors duration-200 hover:text-[#0066CC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0071E3]"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#0066CC] transition-transform duration-200 ${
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
                    className={`grid transition-[grid-template-rows,opacity] duration-250 ease-in-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-6 pr-4 text-[15px] sm:text-[16px] leading-[1.5] text-[#313131]">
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
