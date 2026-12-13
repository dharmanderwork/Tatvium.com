'use client';

import { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { PRODUCTS, SERVICES } from '@/lib/tatvium-data';
import { buildConciergeBlueprint } from '@/lib/tatvium-utils';

interface ConciergeOption {
  slug: string;
  title: string;
  type: 'service' | 'product';
  subtitle: string;
  features: string[];
}

const ALL_SOLUTIONS: ConciergeOption[] = [
  ...PRODUCTS.map((p) => ({
    slug: p.slug,
    title: p.name,
    type: 'product' as const,
    subtitle: p.categoryLabel,
    features: p.conciergeFeatures,
  })),
  ...SERVICES.map((s) => ({
    slug: s.slug,
    title: s.title,
    type: 'service' as const,
    subtitle: 'Bespoke Studio Service',
    features: s.conciergeFeatures,
  })),
];

const SCALE_OPTIONS = [
  'Single Location / New Brand',
  'Multi-Outlet / Growing Team',
  'Enterprise Scale',
] as const;

const TIMELINE_OPTIONS = [
  'Ready to Start Soon (1–3 Weeks)',
  'Planning for Next 1–2 Months',
  'Exploring & Comparing Options',
] as const;

interface InteractiveConciergeProps {
  initialSlug?: string;
  heading?: string;
  subcopy?: string;
  compactHeader?: boolean;
}

export function InteractiveConcierge({
  initialSlug,
  heading = 'Explore your tailored software blueprint in 30 seconds.',
  subcopy = 'No tedious forms to fill out. Simply tap what fits your business—our interactive planner builds your roadmap live and prepares a one-tap WhatsApp conversation.',
  compactHeader = false,
}: InteractiveConciergeProps) {
  const defaultSolution =
    ALL_SOLUTIONS.find((item) => item.slug === initialSlug) || ALL_SOLUTIONS[0];

  const [selectedSlug, setSelectedSlug] = useState<string>(defaultSolution.slug);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(
    defaultSolution.features.slice(0, 2),
  );
  const [businessScale, setBusinessScale] = useState<string>(SCALE_OPTIONS[0]);
  const [targetTimeline, setTargetTimeline] = useState<string>(TIMELINE_OPTIONS[0]);
  const [visitorName, setVisitorName] = useState('');
  const [brandName, setBrandName] = useState('');
  const [copied, setCopied] = useState(false);

  const activeSolution =
    ALL_SOLUTIONS.find((item) => item.slug === selectedSlug) || ALL_SOLUTIONS[0];

  function handleSelectSolution(option: ConciergeOption) {
    setSelectedSlug(option.slug);
    setSelectedFeatures(option.features.slice(0, 2));
    setCopied(false);
  }

  function toggleFeature(feature: string) {
    setSelectedFeatures((prev) =>
      prev.includes(feature) ? prev.filter((item) => item !== feature) : [...prev, feature],
    );
    setCopied(false);
  }

  const blueprint = useMemo(
    () =>
      buildConciergeBlueprint({
        solutionTitle: activeSolution.title,
        solutionType: activeSolution.type,
        selectedFeatures,
        businessScale,
        targetTimeline,
        visitorName,
        brandName,
      }),
    [
      activeSolution.title,
      activeSolution.type,
      selectedFeatures,
      businessScale,
      targetTimeline,
      visitorName,
      brandName,
    ],
  );

  async function handleCopySummary() {
    try {
      await navigator.clipboard.writeText(blueprint.whatsappMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="space-y-8">
      {!compactHeader && (
        <div className="max-w-3xl">
          <p className="text-[14px] font-semibold leading-[1.29] tracking-[-0.016em] text-[#00224D]">
            Interactive Solution Blueprint
          </p>
          <h2 className="mt-2 font-display text-[32px] sm:text-[40px] font-semibold leading-[1.1] text-[#1D1D1F] text-balance">
            {heading}
          </h2>
          <p className="mt-3 font-display text-[17px] sm:text-[21px] font-normal leading-[1.28] tracking-[0.011em] text-[#313131]">
            {subcopy}
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Interactive Selector Steps — Flat White Surface */}
        <div className="lg:col-span-7 rounded-3xl border border-[#00000029] bg-[#FFFFFF] p-6 sm:p-8 space-y-7">
          {/* Step 1: Pick Solution */}
          <div>
            <p className="text-[14px] font-semibold tracking-[-0.016em] text-[#00224D] mb-3">
              01 · What would you like to explore?
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {ALL_SOLUTIONS.map((option) => {
                const active = option.slug === activeSolution.slug;
                return (
                  <button
                    key={option.slug}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleSelectSolution(option)}
                    className={`flex flex-col items-start text-left rounded-2xl border px-4 py-3 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] ${
                      active
                        ? 'border-[#0071E3] bg-[#0071E3] text-[#FFFFFF]'
                        : 'border-[#00000029] bg-[#F5F5F7] text-[#1D1D1F] hover:border-[#0071E3]'
                    }`}
                  >
                    <span className="text-[14px] font-semibold tracking-[-0.016em] leading-snug">
                      {option.title}
                    </span>
                    <span
                      className={`mt-0.5 text-[12px] leading-[1.33] ${
                        active ? 'text-[#FFFFFF]/85' : 'text-[#444445]'
                      }`}
                    >
                      {option.subtitle}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Pill Capability Chips */}
          <div>
            <p className="text-[14px] font-semibold tracking-[-0.016em] text-[#00224D] mb-3">
              02 · Tap the capabilities that matter most to your business
            </p>
            <div className="flex flex-wrap gap-2">
              {activeSolution.features.map((feature) => {
                const chosen = selectedFeatures.includes(feature);
                return (
                  <button
                    key={feature}
                    type="button"
                    aria-pressed={chosen}
                    onClick={() => toggleFeature(feature)}
                    className={`inline-flex h-[40px] items-center gap-2 rounded-full border px-4 text-[14px] font-medium tracking-[-0.016em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] ${
                      chosen
                        ? 'border-[#0071E3] bg-[#0071E3] text-[#FFFFFF]'
                        : 'border-[#00000029] bg-[#F5F5F7] text-[#313131] hover:border-[#0066CC] hover:text-[#1D1D1F]'
                    }`}
                  >
                    <Check
                      className={`h-3.5 w-3.5 shrink-0 transition-opacity duration-200 ${
                        chosen ? 'opacity-100 text-[#FFFFFF]' : 'opacity-30 text-[#444445]'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Scale & Pace Pill Selectors */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-1">
            <div>
              <p className="text-[14px] font-semibold tracking-[-0.016em] text-[#00224D] mb-2.5">
                03 · Current Business Scale
              </p>
              <div className="space-y-2">
                {SCALE_OPTIONS.map((scale) => {
                  const active = businessScale === scale;
                  return (
                    <button
                      key={scale}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setBusinessScale(scale)}
                      className={`w-full text-left min-h-[42px] rounded-full border px-4 py-2 text-[14px] font-medium tracking-[-0.016em] transition-colors duration-200 ${
                        active
                          ? 'border-[#000000] bg-[#000000] text-[#FFFFFF]'
                          : 'border-[#00000029] bg-[#F5F5F7] text-[#313131] hover:border-[#0071E3]'
                      }`}
                    >
                      {scale}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-[14px] font-semibold tracking-[-0.016em] text-[#00224D] mb-2.5">
                04 · Target Launch Horizon
              </p>
              <div className="space-y-2">
                {TIMELINE_OPTIONS.map((timeline) => {
                  const active = targetTimeline === timeline;
                  return (
                    <button
                      key={timeline}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setTargetTimeline(timeline)}
                      className={`w-full text-left min-h-[42px] rounded-full border px-4 py-2 text-[14px] font-medium tracking-[-0.016em] transition-colors duration-200 ${
                        active
                          ? 'border-[#000000] bg-[#000000] text-[#FFFFFF]'
                          : 'border-[#00000029] bg-[#F5F5F7] text-[#313131] hover:border-[#0071E3]'
                      }`}
                    >
                      {timeline}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right Live Tailored Blueprint Card — Apple Inverse Surface (#000000) */}
        <div className="lg:col-span-5 rounded-3xl bg-[#000000] text-[#FFFFFF] border border-white/15 p-6 sm:p-8 space-y-6 lg:sticky lg:top-24">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[12px] font-semibold tracking-[0.04em] uppercase text-[#66B2FF]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Your Live Tatvium Blueprint</span>
            </p>
            <h3 className="mt-1.5 font-display text-[28px] font-semibold leading-[1.14] text-[#FFFFFF]">
              {activeSolution.title}
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-4 py-4 border-y border-white/15">
            <div>
              <p className="text-[12px] text-[#A1A1A6]">Estimated Launch</p>
              <p className="mt-1 font-display text-[22px] font-semibold text-[#66B2FF] tabular-nums">
                {blueprint.estimatedLaunch}
              </p>
            </div>
            <div>
              <p className="text-[12px] text-[#A1A1A6]">Recommended Setup</p>
              <p className="mt-1 text-[14px] font-semibold text-[#FFFFFF] leading-snug">
                {blueprint.recommendedTier}
              </p>
            </div>
          </div>

          <div>
            <p className="text-[12px] font-medium text-[#D2D2D7] mb-2.5">
              Included Capabilities ({selectedFeatures.length})
            </p>
            <ul className="space-y-1.5 text-[14px] text-[#F5F5F7]">
              {(selectedFeatures.length > 0
                ? selectedFeatures
                : ['Full tailored architecture consultation']
              ).map((feat) => (
                <li key={feat} className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-[#0071E3] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Optional Personalization Pill Inputs */}
          <div className="pt-1 space-y-2.5">
            <p className="text-[12px] text-[#A1A1A6]">
              Personalize your blueprint label (optional):
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label htmlFor="blueprint-visitor-name" className="sr-only">
                  Your first name (optional)
                </label>
                <input
                  id="blueprint-visitor-name"
                  type="text"
                  value={visitorName}
                  onChange={(e) => setVisitorName(e.target.value)}
                  placeholder="Your name"
                  className="h-[44px] w-full rounded-full border border-white/20 bg-[#1D1D1F] px-4 text-[14px] text-[#FFFFFF] placeholder:text-[#A1A1A6] focus:border-[#0071E3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]"
                />
              </div>
              <div>
                <label htmlFor="blueprint-brand-name" className="sr-only">
                  Your business or brand name (optional)
                </label>
                <input
                  id="blueprint-brand-name"
                  type="text"
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  placeholder="Business / Brand"
                  className="h-[44px] w-full rounded-full border border-white/20 bg-[#1D1D1F] px-4 text-[14px] text-[#FFFFFF] placeholder:text-[#A1A1A6] focus:border-[#0071E3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]"
                />
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-1">
            <a
              href={blueprint.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#0071E3] px-[21px] text-[17px] leading-[1.47] tracking-[-0.022em] font-normal text-[#FFFFFF] whitespace-nowrap transition-colors duration-200 hover:bg-[#0076DF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Share Blueprint on WhatsApp</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex h-[44px] w-full items-center justify-center gap-2 rounded-full border border-white/25 px-[21px] text-[14px] font-semibold tracking-[-0.016em] text-[#FFFFFF] transition-colors duration-200 hover:border-[#0071E3] hover:bg-[#0071E3]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Blueprint Summary Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy Blueprint Summary</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
