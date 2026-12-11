'use client';

import { Fragment, useRef, useState, type PointerEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Code2,
  Dumbbell,
  Layers,
  ShoppingBag,
  UtensilsCrossed,
} from 'lucide-react';
import { MEDIA_ASSETS } from './MediaRegistry';
import { MagneticCta } from './PremiumInteractions';
import { HeroThreeCanvas } from './HeroThreeCanvas';

interface DeckModule {
  label: string;
  detail: string;
}

interface CommandWorld {
  id: string;
  index: string;
  tabLabel: string;
  domain: string;
  title: string;
  cadence: string;
  href: string;
  ctaLabel: string;
  imageSrc: typeof MEDIA_ASSETS.heroArchitecture;
  imageAlt: string;
  icon: 'software' | 'restaurant' | 'ecommerce' | 'gym';
  modules: readonly DeckModule[];
}

const COMMAND_WORLDS: readonly CommandWorld[] = [
  {
    id: 'software',
    index: '01',
    tabLabel: 'Custom Software',
    domain: 'Bespoke Engineering Suite',
    title: 'Full-Stack Web, Mobile & Custom UI/UX',
    cadence: 'Milestone-driven delivery · 100% code ownership',
    href: '/services/software-development',
    ctaLabel: 'Custom Software Services',
    imageSrc: MEDIA_ASSETS.heroArchitecture,
    imageAlt:
      'Modern architectural concrete and bronze glass headquarters representing Tatvium software engineering',
    icon: 'software',
    modules: [
      {
        label: 'Custom Web & SaaS Architecture',
        detail:
          'Fast, SEO-native Next.js platforms and internal ERP/CRM tools engineered for reliability.',
      },
      {
        label: 'iOS & Android Mobile Apps',
        detail:
          'Fluid native and cross-platform customer and staff apps synced in real time.',
      },
      {
        label: 'Bespoke UI/UX Design Systems',
        detail:
          'Brand-distinct interfaces built to convert high-value visitors without template clutter.',
      },
    ],
  },
  {
    id: 'restaurant',
    index: '02',
    tabLabel: 'Restaurant OS',
    domain: 'Turnkey Hospitality Software',
    title: 'Restaurant Management System',
    cadence: 'Branded launch in 7–14 days',
    href: '/products/restaurant-management-system',
    ctaLabel: 'Explore Restaurant OS',
    imageSrc: MEDIA_ASSETS.products.restaurant,
    imageAlt:
      'Tatvium Restaurant Management System showing interactive floor-plan table booking and live kitchen order tracking',
    icon: 'restaurant',
    modules: [
      {
        label: 'Interactive Floor-Plan Table Booking',
        detail:
          'Real-time table availability, instant guest confirmations, and zero double bookings.',
      },
      {
        label: 'Live Kitchen Order Tracking (KOT)',
        detail:
          'Synchronize dine-in, takeaway, and kitchen prep stations with live status visibility.',
      },
      {
        label: 'QR Digital Menu & Split-Check POS',
        detail:
          'Direct table ordering, GST-ready billing, and multi-outlet revenue analytics.',
      },
    ],
  },
  {
    id: 'ecommerce',
    index: '03',
    tabLabel: 'Custom E-Commerce',
    domain: 'Retail & D2C Commerce Engine',
    title: 'Custom E-Commerce Store',
    cadence: 'Custom brand launch in 2–3 weeks',
    href: '/products/custom-ecommerce-store',
    ctaLabel: 'Explore E-Commerce',
    imageSrc: MEDIA_ASSETS.products.ecommerce,
    imageAlt:
      'Tatvium Custom E-Commerce Store luxury retail storefront and high-conversion product catalog',
    icon: 'ecommerce',
    modules: [
      {
        label: 'Sub-Second SEO Storefront',
        detail:
          'Core Web Vitals optimized product pages with rich Schema.org search indexing.',
      },
      {
        label: 'Frictionless Checkout & Payments',
        detail:
          'UPI, cards, wallets, order tracking, and instant WhatsApp order updates built in.',
      },
      {
        label: 'Inventory & Customer Accounts',
        detail:
          'Real-time variant stock control, coupons, and repeat-buyer order history dashboards.',
      },
    ],
  },
  {
    id: 'gym',
    index: '04',
    tabLabel: 'Gym Software',
    domain: 'Fitness & Club Operations',
    title: 'Gym Management Software',
    cadence: 'Branded launch in 7–10 days',
    href: '/products/gym-management-software',
    ctaLabel: 'Explore Gym Suite',
    imageSrc: MEDIA_ASSETS.products.gym,
    imageAlt:
      'Tatvium Gym Management Software dashboard displaying personalized workout plans and member attendance tracking',
    icon: 'gym',
    modules: [
      {
        label: 'Personalized Workout Plans',
        detail:
          'Assign goal-specific routines, sets, nutrition guides, and body progress logs per member.',
      },
      {
        label: 'QR & Biometric Attendance Tracking',
        detail:
          'Instant front-desk check-ins, trainer schedules, and peak-hour occupancy analytics.',
      },
      {
        label: 'Automated Membership Renewals',
        detail:
          'Automatic WhatsApp expiry reminders, fee tracking, and multi-branch revenue control.',
      },
    ],
  },
] as const;

const WORLD_ICONS = {
  software: Code2,
  restaurant: UtensilsCrossed,
  ecommerce: ShoppingBag,
  gym: Dumbbell,
} as const;

const HERO_WORDS_PRIMARY = [
  'Software',
  'engineered',
  'around',
  'the',
  'core',
  'of',
  'your',
] as const;

export function HomeHeroShowcase() {
  const [worldIndex, setWorldIndex] = useState(0);
  const [moduleIndex, setModuleIndex] = useState(0);
  const [heroHovered, setHeroHovered] = useState(false);
  const [deckHovered, setDeckHovered] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // Canvas ambient copper spotlight following pointer
  const bgMouseX = useMotionValue(50);
  const bgMouseY = useMotionValue(28);
  const canvasGlow = useMotionTemplate`radial-gradient(680px circle at ${bgMouseX}% ${bgMouseY}%, rgba(201, 138, 85, 0.14), transparent 65%)`;

  // 3D Command Deck interactive pointer tilt + scroll-driven perspective settle
  const deckTiltX = useMotionValue(0);
  const deckTiltY = useMotionValue(0);
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(30);

  const smoothTiltX = useSpring(deckTiltX, { stiffness: 170, damping: 24 });
  const smoothTiltY = useSpring(deckTiltY, { stiffness: 170, damping: 24 });
  const deckSheen = useMotionTemplate`radial-gradient(520px circle at ${sheenX}% ${sheenY}%, rgba(224, 169, 116, 0.18), transparent 64%)`;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const scrollTiltX = useTransform(scrollYProgress, [0, 0.45], [3.5, 0]);

  const activeWorld = COMMAND_WORLDS[worldIndex];
  const activeModule = activeWorld.modules[moduleIndex] ?? activeWorld.modules[0];

  function handleSelectWorld(index: number) {
    setWorldIndex(index);
    setModuleIndex(0);
  }

  function handleHeroPointerMove(event: PointerEvent<HTMLElement>) {
    if (prefersReducedMotion || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    bgMouseX.set(((event.clientX - rect.left) / rect.width) * 100);
    bgMouseY.set(((event.clientY - rect.top) / rect.height) * 100);
  }

  function handleDeckPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (prefersReducedMotion || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    deckTiltX.set((0.5 - py) * 5);
    deckTiltY.set((px - 0.5) * 5);
    sheenX.set(px * 100);
    sheenY.set(py * 100);
  }

  function handleDeckPointerLeave() {
    setDeckHovered(false);
    deckTiltX.set(0);
    deckTiltY.set(0);
  }

  return (
    <section
      ref={sectionRef}
      onPointerMove={handleHeroPointerMove}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') setHeroHovered(true);
      }}
      onPointerLeave={() => setHeroHovered(false)}
      className="relative overflow-hidden bg-[#0D0B09] text-[#FAF3E6] pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      {/* Architectural coordinate grid backdrop (subtle, engineered, GPU-composited) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(201,138,85,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(201,138,85,0.16) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage:
            'radial-gradient(ellipse 85% 65% at 50% 18%, black 30%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 65% at 50% 18%, black 30%, transparent 100%)',
        }}
      />

      {/* Ambient top copper horizon illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-24 mx-auto h-[360px] max-w-[920px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(201,138,85,0.22),transparent_70%)] blur-2xl"
      />

      {/* Interactive Three.js 3D Architectural Core & Burnished Copper Orbital Sculpture */}
      <HeroThreeCanvas activeWorldIndex={worldIndex} />

      {/* Subtle readability scrim behind centered headline (no backdrop-blur over WebGL) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(ellipse_62%_42%_at_50%_22%,rgba(13,11,9,0.52),transparent_78%)]"
      />

      {/* Pointer-following subtle copper light field (mouse only) */}
      <motion.div
        aria-hidden="true"
        style={{ background: canvasGlow }}
        animate={{ opacity: heroHovered && !prefersReducedMotion ? 1 : 0 }}
        transition={{ duration: 0.35 }}
        className="pointer-events-none absolute inset-0 z-[3]"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Centered Flagship Statement — Breaks away from traditional left/right split */}
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center justify-center gap-3.5"
          >
            <span aria-hidden="true" className="hidden sm:block h-px w-12 bg-[#6E4B2E]" />
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.12em] sm:tracking-[0.18em] text-[#D89B67] whitespace-nowrap">
              Tatvium · The Core Element of Future Tech
            </p>
            <span aria-hidden="true" className="hidden sm:block h-px w-12 bg-[#6E4B2E]" />
          </motion.div>

          <h1 className="mt-6 font-serif text-[clamp(2.55rem,5.5vw,5rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-[#FAF3E6] text-balance">
            {HERO_WORDS_PRIMARY.map((word, idx) => (
              <Fragment key={`${word}-${idx}`}>
                <span className="inline-block overflow-hidden align-bottom pb-[0.15em] -mb-[0.15em] pt-[0.04em] -mt-[0.04em]">
                  <motion.span
                    initial={prefersReducedMotion ? false : { y: '105%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.04 + idx * 0.04,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="inline-block"
                  >
                    {word}
                  </motion.span>
                </span>{' '}
              </Fragment>
            ))}
            <span className="relative inline-block overflow-hidden align-bottom pb-[0.15em] -mb-[0.15em] pt-[0.04em] -mt-[0.04em]">
              <motion.span
                initial={prefersReducedMotion ? false : { y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{
                  duration: 0.6,
                  delay: 0.34,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="inline-block bg-gradient-to-r from-[#E6B88A] via-[#C98A55] to-[#F4D6B4] bg-clip-text text-transparent"
              >
                vision.
              </motion.span>
              <motion.span
                aria-hidden="true"
                initial={prefersReducedMotion ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.65, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="absolute left-0 right-0 bottom-[0.12em] h-[2px] origin-left bg-gradient-to-r from-[#A86A3A] via-[#E6B88A] to-[#A86A3A]"
              />
            </span>
          </h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-6 max-w-2xl text-sm sm:text-base lg:text-lg leading-relaxed text-[#C2B6A7]"
          >
            Bespoke software development, mobile apps, custom UI/UX design, and turnkey
            Restaurant, E-Commerce, and Gym platforms—engineered for speed, search visibility,
            and long-term scale.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4"
          >
            <MagneticCta
              href="#solution-blueprint"
              variant="copper"
              className="w-full sm:w-auto px-7"
            >
              Build Your Blueprint
            </MagneticCta>

            <Link
              href="/products"
              className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-[#3E3328] bg-[#171411]/85 px-6 py-3 text-sm font-medium text-[#FAF3E6] whitespace-nowrap transition-all duration-200 hover:border-[#C98A55]/75 hover:bg-[#1E1A16] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C98A55]"
            >
              <span>Explore Our Products</span>
              <ArrowUpRight className="h-4 w-4 text-[#C98A55]" aria-hidden="true" />
            </Link>
          </motion.div>
        </div>

        {/* Interactive 3D Floating Software Command Deck */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 sm:mt-14 lg:mt-16 mx-auto max-w-[1160px]"
          style={{ perspective: 1400 }}
        >
          <motion.div
            onPointerMove={handleDeckPointerMove}
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') setDeckHovered(true);
            }}
            onPointerLeave={handleDeckPointerLeave}
            style={
              prefersReducedMotion
                ? undefined
                : {
                    rotateX: deckHovered ? smoothTiltX : scrollTiltX,
                    rotateY: smoothTiltY,
                    transformStyle: 'preserve-3d',
                  }
            }
            className="relative overflow-hidden rounded-2xl border border-[#322920] bg-[#14110E]/95 shadow-[0_40px_110px_-34px_rgba(0,0,0,0.9),0_0_0_1px_rgba(201,138,85,0.12)] will-change-transform"
          >
            {/* Subtle top luminous copper hairline edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#D89B67]/80 to-transparent"
            />

            {/* Pointer-reactive specular copper sheen across the deck */}
            <motion.div
              aria-hidden="true"
              style={{ background: deckSheen }}
              animate={{ opacity: deckHovered && !prefersReducedMotion ? 1 : 0 }}
              transition={{ duration: 0.25 }}
              className="pointer-events-none absolute inset-0 z-20"
            />

            {/* Deck Top Navigation Bar: Switch between Tatvium's 4 Flagship Software Worlds */}
            <div className="relative z-10 border-b border-[#26201A] bg-[#110E0C] px-3 py-3 sm:px-5 sm:py-3.5">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
                <div
                  role="tablist"
                  aria-label="Explore Tatvium software worlds"
                  className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 flex-1"
                >
                  {COMMAND_WORLDS.map((world, idx) => {
                    const Icon = WORLD_ICONS[world.icon];
                    const isSelected = idx === worldIndex;

                    return (
                      <button
                        key={world.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => handleSelectWorld(idx)}
                        className={`relative flex min-h-[44px] items-center justify-center sm:justify-start gap-2 rounded-lg px-3.5 py-2 text-xs sm:text-[13px] font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C98A55] ${
                          isSelected
                            ? 'text-[#12100E]'
                            : 'text-[#B5A99A] hover:text-[#FAF3E6]'
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="hero-command-deck-tab"
                            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                            aria-hidden="true"
                            className="absolute inset-0 rounded-lg bg-[#C98A55]"
                          />
                        )}
                        <Icon
                          className={`relative z-10 h-3.5 w-3.5 shrink-0 ${
                            isSelected ? 'text-[#12100E]' : 'text-[#C98A55]'
                          }`}
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                        <span className="relative z-10">{world.tabLabel}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="hidden lg:flex items-center gap-2 pl-4 border-l border-[#26201A] text-xs text-[#9E9183] whitespace-nowrap">
                  <Layers className="h-3.5 w-3.5 text-[#C98A55]" aria-hidden="true" />
                  <span>tatvium.com · Live Product Preview</span>
                </div>
              </div>
            </div>

            {/* Deck Interior: Full-Resolution Showcase + Interactive Module Inspector */}
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12">
              {/* Left 7 Cols: Framed Visual Stage */}
              <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[400px] overflow-hidden bg-[#181411] border-b lg:border-b-0 lg:border-r border-[#26201A]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeWorld.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.035 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.99 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={activeWorld.imageSrc}
                      alt={activeWorld.imageAlt}
                      fill
                      priority={activeWorld.id === 'software'}
                      fetchPriority={activeWorld.id === 'software' ? 'high' : 'auto'}
                      quality={80}
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 88vw, 660px"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12100E]/85 via-[#12100E]/15 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.14em] text-[#E0A974]">
                      {activeWorld.index} · {activeWorld.domain}
                    </p>
                    <p className="mt-1 font-serif text-xl sm:text-2xl font-semibold text-[#FAF3E6] leading-snug">
                      {activeWorld.title}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right 5 Cols: Interactive Module Architecture Inspector */}
              <div className="lg:col-span-5 flex flex-col justify-between p-5 sm:p-7 bg-[#15120F]">
                <div>
                  <p className="text-xs font-semibold tracking-[0.12em] text-[#C98A55]">
                    Interactive Module Explorer
                  </p>
                  <p className="mt-1.5 text-xs text-[#9E9183]">
                    Tap any capability below to inspect how Tatvium engineers it.
                  </p>

                  <div className="mt-4 space-y-2">
                    {activeWorld.modules.map((mod, idx) => {
                      const isCurrent = idx === moduleIndex;
                      return (
                        <button
                          key={mod.label}
                          type="button"
                          aria-pressed={isCurrent}
                          onClick={() => setModuleIndex(idx)}
                          className={`w-full text-left rounded-xl border px-4 py-3 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C98A55] ${
                            isCurrent
                              ? 'border-[#C98A55]/70 bg-[#1F1A15] text-[#FAF3E6]'
                              : 'border-[#26201A] bg-[#181411] text-[#B8AC9D] hover:border-[#4A3B2D] hover:text-[#FAF3E6]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs sm:text-sm font-medium leading-snug">
                              {mod.label}
                            </span>
                            <Check
                              className={`h-4 w-4 shrink-0 transition-opacity ${
                                isCurrent ? 'text-[#C98A55] opacity-100' : 'opacity-25'
                              }`}
                              aria-hidden="true"
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Active module explanation */}
                  <div className="mt-4 pt-4 border-t border-[#26201A] min-h-[68px]">
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={`${activeWorld.id}-${moduleIndex}`}
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="text-xs sm:text-sm leading-relaxed text-[#D4C9BA]"
                      >
                        {activeModule.detail}
                      </motion.p>
                    </AnimatePresence>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#26201A] flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs text-[#9E9183]">{activeWorld.cadence}</p>

                  <Link
                    href={activeWorld.href}
                    className="group inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#C98A55]/60 bg-[#1C1713] px-4 py-2 text-xs font-semibold text-[#F4D6B4] whitespace-nowrap transition-all duration-200 hover:bg-[#C98A55] hover:text-[#12100E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C98A55]"
                  >
                    <span>{activeWorld.ctaLabel}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
