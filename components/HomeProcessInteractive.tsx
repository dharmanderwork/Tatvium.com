'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check, Code2, Cog, Lightbulb, Rocket } from 'lucide-react';
import { PROCESS_STEPS } from '@/lib/tatvium-data';

const PROCESS_ICONS = {
  lightbulb: Lightbulb,
  code: Code2,
  cog: Cog,
  rocket: Rocket,
} as const;

const PHASE_DETAILS: Record<
  string,
  {
    cadence: string;
    deliverables: readonly string[];
  }
> = {
  '01': {
    cadence: 'Days 1–3 · Discovery & Alignment',
    deliverables: [
      'Workflow audit & feature scope',
      'User journey & conversion mapping',
      'Clear milestone & timeline blueprint',
    ],
  },
  '02': {
    cadence: 'Days 4–10 · Architecture & UI/UX',
    deliverables: [
      'High-fidelity brand-matched interface system',
      'Mobile-first responsive prototypes',
      'SEO URL structure & database schema',
    ],
  },
  '03': {
    cadence: 'Sprints · Clean Full-Stack Build',
    deliverables: [
      'Fast, Core Web Vitals-tuned codebase',
      'WhatsApp, payment & automation hooks',
      'Live staging links for direct founder review',
    ],
  },
  '04': {
    cadence: 'Launch & Ongoing Growth',
    deliverables: [
      'Zero-downtime deployment & SEO indexing',
      'Hands-on staff & team onboarding',
      'Direct WhatsApp engineering continuity',
    ],
  },
};

export function HomeProcessInteractive() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const activeStep = PROCESS_STEPS[activeIndex];
  const detail = PHASE_DETAILS[activeStep.number] ?? PHASE_DETAILS['01'];

  const progressRatio = activeIndex / Math.max(PROCESS_STEPS.length - 1, 1);

  return (
    <div className="space-y-8">
      {/* Interactive 4-Step Connected Timeline */}
      <div className="relative">
        {/* Base dark track + live animated copper progress beam */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute left-[12.5%] right-[12.5%] top-12 h-[1.5px] bg-[#2C241D]"
        >
          <motion.div
            initial={false}
            animate={{ scaleX: progressRatio }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="h-full w-full origin-left bg-gradient-to-r from-[#A86A3A] via-[#D89B67] to-[#E5B88B]"
          />
        </div>

        <div
          role="tablist"
          aria-label="Tatvium engineering process milestones"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 relative"
        >
          {PROCESS_STEPS.map((step, idx) => {
            const Icon = PROCESS_ICONS[step.iconKey];
            const isActive = idx === activeIndex;
            const isCompleted = idx < activeIndex;

            return (
              <button
                key={step.number}
                type="button"
                role="tab"
                aria-label={`Phase ${step.number}: ${step.title}`}
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                onMouseEnter={() => setActiveIndex(idx)}
                className={`group text-left sm:text-center flex sm:flex-col items-start sm:items-center gap-4 sm:gap-0 rounded-xl border p-4 sm:p-5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C98A55] ${
                  isActive
                    ? 'border-[#C98A55]/75 bg-[#1C1814] shadow-[0_16px_40px_-24px_rgba(201,138,85,0.45)]'
                    : 'border-[#26201A] bg-[#161310]/80 hover:border-[#4A3B2D] hover:bg-[#1A1612]'
                }`}
              >
                <div
                  className={`relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                    isActive
                      ? 'border-[#D89B67] bg-[#241D16] text-[#E5B88B] scale-105 shadow-[0_0_24px_-4px_rgba(201,138,85,0.45)]'
                      : isCompleted
                        ? 'border-[#A86A3A]/70 bg-[#1B1713] text-[#C98A55]'
                        : 'border-[#3A3026] bg-[#171411] text-[#A89C8E] group-hover:border-[#C98A55]/60 group-hover:text-[#C98A55]'
                  }`}
                >
                  <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                </div>

                <div className="sm:mt-4">
                  <p
                    className={`font-serif text-sm font-medium tabular-nums transition-colors ${
                      isActive ? 'text-[#E5B88B]' : 'text-[#C98A55]'
                    }`}
                  >
                    {step.number}
                  </p>
                  <p className="mt-1 text-base font-semibold text-[#FAF3E6] leading-snug">
                    {step.title}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A89C8E]">
                    {step.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Phase Deliverables Panel */}
      <div
        role="tabpanel"
        aria-live="polite"
        className="rounded-xl border border-[#2C241D] bg-[#181512] p-5 sm:p-6"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep.number}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col md:flex-row md:items-center md:justify-between gap-5"
          >
            <div>
              <p className="text-xs font-semibold tracking-[0.12em] text-[#C98A55]">
                Phase {activeStep.number} · {detail.cadence}
              </p>
              <p className="mt-1 font-serif text-xl sm:text-2xl font-semibold text-[#FAF3E6]">
                {activeStep.title}
              </p>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:max-w-2xl">
              {detail.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-[#D6CBBF] leading-snug"
                >
                  <Check
                    className="h-4 w-4 mt-0.5 shrink-0 text-[#C98A55]"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
