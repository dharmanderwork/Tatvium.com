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
          <div className="flex items-center gap-3">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#A86A3A]">
              Interactive Solution Blueprint
            </p>
            <span aria-hidden="true" className="h-px w-10 bg-[#D6BC9C]" />
          </div>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold leading-tight text-[#15120F] text-balance">
            {heading}
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#52483E]">
            {subcopy}
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Left Interactive Selector Steps */}
        <div className="lg:col-span-7 rounded-2xl border border-[#DFCEB5] bg-[#FFFDF8] p-6 sm:p-8 space-y-7">
          {/* Step 1: Pick Solution */}
          <div>
            <p className="text-xs font-semibold text-[#A86A3A] mb-3">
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
                    className={`flex flex-col items-start text-left rounded-xl border px-4 py-3 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A86A3A] ${
                      active
                        ? 'border-[#12100E] bg-[#12100E] text-[#FAF3E6]'
                        : 'border-[#E4D5BE] bg-[#FAF3E6]/45 text-[#171411] hover:border-[#C98A55]'
                    }`}
                  >
                    <span className="text-sm font-semibold leading-snug">{option.title}</span>
                    <span
                      className={`mt-0.5 text-xs ${
                        active ? 'text-[#C98A55]' : 'text-[#6B5F52]'
                      }`}
                    >
                      {option.subtitle}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Toggle Capabilities */}
          <div>
            <p className="text-xs font-semibold text-[#A86A3A] mb-3">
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
                    className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg border px-3.5 py-2 text-xs sm:text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A86A3A] ${
                      chosen
                        ? 'border-[#A86A3A] bg-[#F5E8D5] text-[#171411]'
                        : 'border-[#E4D5BE] bg-white text-[#574D42] hover:border-[#C98A55]'
                    }`}
                  >
                    <Check
                      className={`h-3.5 w-3.5 shrink-0 transition-opacity ${
                        chosen ? 'opacity-100 text-[#A86A3A]' : 'opacity-25'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Scale & Pace */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-1">
            <div>
              <p className="text-xs font-semibold text-[#A86A3A] mb-2.5">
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
                      className={`w-full text-left min-h-[40px] rounded-lg border px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors ${
                        active
                          ? 'border-[#12100E] bg-[#12100E] text-[#FAF3E6]'
                          : 'border-[#E4D5BE] bg-[#FAF3E6]/40 text-[#3B332B] hover:border-[#C98A55]'
                      }`}
                    >
                      {scale}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#A86A3A] mb-2.5">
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
                      className={`w-full text-left min-h-[40px] rounded-lg border px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors ${
                        active
                          ? 'border-[#12100E] bg-[#12100E] text-[#FAF3E6]'
                          : 'border-[#E4D5BE] bg-[#FAF3E6]/40 text-[#3B332B] hover:border-[#C98A55]'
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

        {/* Right Live Tailored Blueprint Card */}
        <div className="lg:col-span-5 rounded-2xl bg-[#12100E] text-[#FAF3E6] border border-[#2C241D] p-6 sm:p-8 space-y-6 lg:sticky lg:top-24">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C98A55]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Your Live Tatvium Blueprint</span>
              </p>
              <h3 className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-[#FAF3E6]">
                {activeSolution.title}
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 py-4 border-y border-[#29221B]">
            <div>
              <p className="text-xs text-[#9C9081]">Estimated Launch</p>
              <p className="mt-1 font-serif text-xl font-semibold text-[#E5B889] tabular-nums">
                {blueprint.estimatedLaunch}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#9C9081]">Recommended Setup</p>
              <p className="mt-1 text-sm font-semibold text-[#FAF3E6] leading-snug">
                {blueprint.recommendedTier}
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs font-medium text-[#B5A99A] mb-2.5">
              Included Capabilities ({selectedFeatures.length})
            </p>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[#DFD5C7]">
              {(selectedFeatures.length > 0
                ? selectedFeatures
                : ['Full tailored architecture consultation']
              ).map((feat) => (
                <li key={feat} className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-[#C98A55] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Effortless optional personalization — feels like naming your blueprint, not filling a form */}
          <div className="pt-2 space-y-2.5">
            <p className="text-xs text-[#B5A99A]">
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
                  className="min-h-[42px] w-full rounded-lg border border-[#332B23] bg-[#1A1612] px-3.5 py-2 text-sm text-[#FAF3E6] placeholder:text-[#7E7265] focus:border-[#C98A55] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C98A55]/40"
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
                  className="min-h-[42px] w-full rounded-lg border border-[#332B23] bg-[#1A1612] px-3.5 py-2 text-sm text-[#FAF3E6] placeholder:text-[#7E7265] focus:border-[#C98A55] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C98A55]/40"
                />
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-1">
            <a
              href={blueprint.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#C98A55] px-5 py-3 text-sm font-semibold text-[#12100E] whitespace-nowrap transition-colors hover:bg-[#D89B67] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF3E6]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Can We Connect? Share Blueprint</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border border-[#332B23] px-4 py-2 text-xs font-medium text-[#CFC3B5] transition-colors hover:border-[#C98A55]/60 hover:text-[#FAF3E6]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#C98A55]" aria-hidden="true" />
                  <span>Blueprint Summary Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#C98A55]" aria-hidden="true" />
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
