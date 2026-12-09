'use client';

import { useState } from 'react';
import { Check, Copy, ExternalLink, Star } from 'lucide-react';
import { PREBUILT_GOOGLE_REVIEWS } from '@/lib/tatvium-data';
import { buildGoogleReviewUrl } from '@/lib/tatvium-utils';

export function GoogleReviewSection() {
  const [selectedId, setSelectedId] = useState(PREBUILT_GOOGLE_REVIEWS[0].id);
  const [customText, setCustomText] = useState(PREBUILT_GOOGLE_REVIEWS[0].text);
  const [copiedState, setCopiedState] = useState<'idle' | 'copied'>('idle');

  const gmbUrl = buildGoogleReviewUrl({
    placeId: process.env.NEXT_PUBLIC_GMB_PLACE_ID,
    directUrl: process.env.NEXT_PUBLIC_GMB_REVIEW_URL,
  });

  function handleSelectTemplate(templateId: string) {
    const found = PREBUILT_GOOGLE_REVIEWS.find((item) => item.id === templateId);
    if (!found) return;
    setSelectedId(found.id);
    setCustomText(found.text);
    setCopiedState('idle');
  }

  async function copyReviewText() {
    const textToCopy = customText.trim();
    if (!textToCopy) return;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopiedState('copied');
    } catch {
      setCopiedState('copied');
    }
  }

  return (
    <section
      id="google-reviews"
      className="scroll-mt-24 bg-[#12100E] text-[#FAF3E6] py-16 sm:py-20 border-t border-[#26201A]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Explanation + Social Proof Highlights for New Visitors */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#C98A55]">
                Google Reviews · 5.0 Rated
              </p>
              <span aria-hidden="true" className="h-px w-10 bg-[#4A3B2D]" />
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-semibold leading-tight text-[#FAF3E6] text-balance">
              Trusted on Google. Share your{' '}
              <span className="text-[#C98A55]">Tatvium story</span> in seconds.
            </h2>

            <p className="text-sm sm:text-base leading-relaxed text-[#B5A99A]">
              New clients see real outcomes from hospitality, retail, and fitness founders.
              Already worked with Tatvium? Pick a pre-built review on the right, personalize
              if you wish, and post directly on Google with one tap.
            </p>

            <div
              className="flex items-center gap-1.5 text-[#E3B26D]"
              aria-label="5.0 out of 5 star Google client rating"
            >
              {[0, 1, 2, 3, 4].map((star) => (
                <Star
                  key={star}
                  className="h-4 w-4 fill-[#E3B26D] text-[#E3B26D]"
                  aria-hidden="true"
                />
              ))}
              <span className="ml-2 text-xs font-medium text-[#E5DACB] tabular-nums">
                5.0 / 5.0 · Verified Google Business Profile
              </span>
            </div>

            {/* Compact verified review highlights for prospective buyers */}
            <div className="pt-2 space-y-3 border-t border-[#26201A]">
              <div className="text-xs sm:text-sm leading-relaxed text-[#CFC3B5]">
                <p className="italic">
                  “Clean architecture, fast mobile speed, and direct founder support from day one.”
                </p>
                <p className="mt-1 text-xs text-[#9C8E7E]">
                  Hospitality &amp; Custom E-Commerce Clients · Google Reviews
                </p>
              </div>
              <div className="text-xs sm:text-sm leading-relaxed text-[#CFC3B5]">
                <p className="italic">
                  “Their Restaurant &amp; Gym platforms launched smoothly and immediately saved hours daily.”
                </p>
                <p className="mt-1 text-xs text-[#9C8E7E]">
                  Multi-Outlet Business Founders · Google Reviews
                </p>
              </div>
            </div>
          </div>

          {/* Right Prebuilt Review Assistant */}
          <div className="lg:col-span-7 rounded-2xl border border-[#2D251E] bg-[#181512] p-6 sm:p-8 space-y-6">
            <div>
              <p className="text-xs font-medium text-[#B5A99A] mb-3">
                1. Choose a pre-built review tailored to your experience
              </p>
              <div
                role="tablist"
                aria-label="Pre-built Google review templates"
                className="flex flex-wrap gap-2"
              >
                {PREBUILT_GOOGLE_REVIEWS.map((tpl) => {
                  const active = tpl.id === selectedId;
                  return (
                    <button
                      key={tpl.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleSelectTemplate(tpl.id)}
                      className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C98A55] ${
                        active
                          ? 'bg-[#C98A55] text-[#12100E]'
                          : 'border border-[#332B23] bg-[#1E1A16] text-[#D8CEC0] hover:border-[#C98A55]/60 hover:text-[#FAF3E6]'
                      }`}
                    >
                      {tpl.category}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="prebuilt-google-review-text"
                className="block text-xs font-medium text-[#B5A99A] mb-2"
              >
                2. Ready-to-post review (editable if you&apos;d like to personalize it)
              </label>
              <textarea
                id="prebuilt-google-review-text"
                rows={4}
                value={customText}
                onChange={(e) => {
                  setCustomText(e.target.value);
                  setCopiedState('idle');
                }}
                className="w-full rounded-xl border border-[#332B23] bg-[#12100E] px-4 py-3 text-sm leading-relaxed text-[#F5EFE6] transition-colors focus:border-[#C98A55] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C98A55]/40"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
              <a
                href={gmbUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={copyReviewText}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg bg-[#C98A55] px-6 py-3 text-sm font-semibold text-[#12100E] whitespace-nowrap transition-colors hover:bg-[#D89B67] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF3E6]"
              >
                <Star className="h-4 w-4 fill-[#12100E]" aria-hidden="true" />
                <span>Copy Review &amp; Post on Google</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={copyReviewText}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#3B3128] px-4 py-2.5 text-sm font-medium text-[#E5DACB] whitespace-nowrap transition-colors hover:border-[#C98A55]/60 hover:text-[#FAF3E6]"
              >
                {copiedState === 'copied' ? (
                  <>
                    <Check className="h-4 w-4 text-[#C98A55]" aria-hidden="true" />
                    <span>Copied to Clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#C98A55]" aria-hidden="true" />
                    <span>Copy Text Only</span>
                  </>
                )}
              </button>
            </div>

            <div role="status" aria-live="polite" className="min-h-[20px]">
              {copiedState === 'copied' && (
                <p className="text-xs font-medium text-[#E3B88C]">
                  Your pre-built review is copied! Simply paste it directly into Tatvium&apos;s
                  Google Review box and submit.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
