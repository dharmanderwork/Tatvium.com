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
    <div className="space-y-7">
      {/* Interactive 4-Step Connected Timeline */}
      <div className="relative">
        <div
          aria-hidden="true"
          className="hidden lg:block absolute left-[12.5%] right-[12.5%] top-12 h-[1.5px] bg-white/15"
        >
          <motion.div
            initial={false}
            animate={{ scaleX: progressRatio }}
            transition={{ duration: 0.28, ease: [0.4, 0, 0.6, 1] }}
            className="h-full w-full origin-left bg-[#0071E3]"
          />
        </div>

        <div
          role="tablist"
          aria-label="Tatvium engineering process milestones"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative"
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
                className={`group text-left sm:text-center flex sm:flex-col items-start sm:items-center gap-4 sm:gap-0 rounded-2xl border p-5 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] ${
                  isActive
                    ? 'border-[#0071E3] bg-[#1D1D1F]'
                    : 'border-white/15 bg-[#0A0A0C] hover:border-white/30 hover:bg-[#141416]'
                }`}
              >
                <div
                  className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                    isActive
                      ? 'border-[#0071E3] bg-[#0071E3] text-[#FFFFFF]'
                      : isCompleted
                        ? 'border-[#0066CC] bg-[#00224D] text-[#FFFFFF]'
                        : 'border-white/20 bg-[#000000] text-[#D2D2D7] group-hover:border-[#0071E3] group-hover:text-[#FFFFFF]'
                  }`}
                >
                  <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </div>

                <div className="sm:mt-4">
                  <p
                    className={`text-[12px] font-semibold tabular-nums transition-colors duration-200 ${
                      isActive ? 'text-[#66B2FF]' : 'text-[#A1A1A6]'
                    }`}
                  >
                    {step.number}
                  </p>
                  <p className="mt-1 font-display text-[20px] font-semibold text-[#FFFFFF] leading-snug">
                    {step.title}
                  </p>
                  <p className="mt-1.5 text-[13px] leading-[1.45] text-[#D2D2D7]">
                    {step.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Flat Phase Deliverables Panel */}
      <div
        role="tabpanel"
        aria-live="polite"
        className="rounded-2xl border border-white/15 bg-[#111113] p-6"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep.number}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.4, 0, 0.6, 1] }}
            className="flex flex-col md:flex-row md:items-center md:justify-between gap-5"
          >
            <div>
              <p className="text-[12px] font-semibold tracking-[0.04em] uppercase text-[#66B2FF]">
                Phase {activeStep.number} · {detail.cadence}
              </p>
              <p className="mt-1 font-display text-[28px] font-normal leading-[1.14] tracking-[0.007em] text-[#FFFFFF]">
                {activeStep.title}
              </p>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:max-w-2xl">
              {detail.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[14px] text-[#F5F5F7] leading-snug"
                >
                  <Check
                    className="h-4 w-4 mt-0.5 shrink-0 text-[#0071E3]"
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
