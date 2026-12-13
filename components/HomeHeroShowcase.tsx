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
      'Modern architectural headquarters representing Tatvium custom software engineering',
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
  const [deckHovered, setDeckHovered] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const deckTiltX = useMotionValue(0);
  const deckTiltY = useMotionValue(0);
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(30);

  const smoothTiltX = useSpring(deckTiltX, { stiffness: 200, damping: 26 });
  const smoothTiltY = useSpring(deckTiltY, { stiffness: 200, damping: 26 });
  const deckSheen = useMotionTemplate`radial-gradient(500px circle at ${sheenX}% ${sheenY}%, rgba(0, 113, 227, 0.06), transparent 64%)`;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const scrollTiltX = useTransform(scrollYProgress, [0, 0.45], [2.5, 0]);

  const activeWorld = COMMAND_WORLDS[worldIndex];
  const activeModule = activeWorld.modules[moduleIndex] ?? activeWorld.modules[0];

  function handleSelectWorld(index: number) {
    setWorldIndex(index);
    setModuleIndex(0);
  }

  function handleDeckPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (prefersReducedMotion || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    deckTiltX.set((0.5 - py) * 3.5);
    deckTiltY.set((px - 0.5) * 3.5);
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
      className="relative overflow-hidden bg-[#F5F5F7] text-[#1D1D1F] pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      {/* Interactive Three.js 3D Architectural Core on Apple Snow Canvas */}
      <HeroThreeCanvas activeWorldIndex={worldIndex} />

      {/* Clean radial Snow readability scrim behind centered headline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(ellipse_66%_44%_at_50%_20%,rgba(245,245,247,0.84),transparent_78%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Centered Apple Flagship Headline Statement */}
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: [0.4, 0, 0.6, 1] }}
            className="inline-flex items-center justify-center gap-3"
          >
            <p className="text-[14px] font-semibold leading-[1.29] tracking-[-0.016em] text-[#00224D] whitespace-nowrap">
              Tatvium · The Core Element of Future Tech
            </p>
          </motion.div>

          <h1 className="mt-4 font-display text-[32px] sm:text-[48px] lg:text-[56px] font-semibold leading-[1.13] lg:leading-[1.07] tracking-[0.002em] lg:tracking-[-0.005em] text-[#1D1D1F] text-balance">
            {HERO_WORDS_PRIMARY.map((word, idx) => (
              <Fragment key={`${word}-${idx}`}>
                <span className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]">
                  <motion.span
                    initial={prefersReducedMotion ? false : { y: '100%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.3,
                      delay: 0.02 + idx * 0.025,
                      ease: [0.4, 0, 0.6, 1],
                    }}
                    className="inline-block"
                  >
                    {word}
                  </motion.span>
                </span>{' '}
              </Fragment>
            ))}
            <span className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]">
              <motion.span
                initial={prefersReducedMotion ? false : { y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{
                  duration: 0.3,
                  delay: 0.22,
                  ease: [0.4, 0, 0.6, 1],
                }}
                className="inline-block text-[#0071E3]"
              >
                vision.
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.16, ease: [0.4, 0, 0.6, 1] }}
            className="mx-auto mt-5 max-w-2xl font-display text-[17px] sm:text-[21px] font-normal leading-[1.32] sm:leading-[1.24] tracking-[0.011em] text-[#313131]"
          >
            Bespoke software development, mobile apps, custom UI/UX design, and turnkey
            Restaurant, E-Commerce, and Gym platforms—engineered for speed, search visibility,
            and long-term scale.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.22, ease: [0.4, 0, 0.6, 1] }}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5"
          >
            <MagneticCta
              href="#solution-blueprint"
              variant="primary"
              className="w-full sm:w-auto"
            >
              Build Your Blueprint
            </MagneticCta>

            <Link
              href="/products"
              className="inline-flex h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#0066CC] bg-transparent px-[21px] py-[11px] text-[17px] leading-[1.47] tracking-[-0.022em] font-normal text-[#0066CC] whitespace-nowrap transition-colors duration-200 hover:bg-[#0076DF] hover:border-[#0076DF] hover:text-[#FFFFFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]"
            >
              <span>Explore Our Products</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </motion.div>
        </div>

        {/* Flat Tonal White Interactive Software Command Deck (Zero Shadows) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, delay: 0.26, ease: [0.4, 0, 0.6, 1] }}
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
            className="relative overflow-hidden rounded-3xl border border-[#00000029] bg-[#FFFFFF] will-change-transform"
          >
            {/* Subtle blue specular cursor highlight */}
            <motion.div
              aria-hidden="true"
              style={{ background: deckSheen }}
              animate={{ opacity: deckHovered && !prefersReducedMotion ? 1 : 0 }}
              transition={{ duration: 0.25, ease: [0.4, 0, 0.6, 1] }}
              className="pointer-events-none absolute inset-0 z-20"
            />

            {/* Deck Top Navigation Bar: Pill-Shaped Segmented Control */}
            <div className="relative z-10 border-b border-[#00000029] bg-[#F5F5F7] px-3 py-3 sm:px-5 sm:py-3.5">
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
                        className={`relative flex h-[44px] items-center justify-center sm:justify-start gap-2 rounded-full px-4 text-[14px] font-semibold tracking-[-0.016em] whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] ${
                          isSelected
                            ? 'text-[#FFFFFF]'
                            : 'text-[#313131] hover:text-[#1D1D1F]'
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="hero-command-deck-tab"
                            transition={{ duration: 0.25, ease: [0.4, 0, 0.6, 1] }}
                            aria-hidden="true"
                            className="absolute inset-0 rounded-full bg-[#0071E3]"
                          />
                        )}
                        <Icon
                          className={`relative z-10 h-4 w-4 shrink-0 ${
                            isSelected ? 'text-[#FFFFFF]' : 'text-[#00224D]'
                          }`}
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                        <span className="relative z-10">{world.tabLabel}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="hidden lg:flex items-center gap-2 pl-4 border-l border-[#00000029] text-[12px] leading-[1.33] tracking-[-0.01em] text-[#444445] whitespace-nowrap">
                  <Layers className="h-3.5 w-3.5 text-[#00224D]" aria-hidden="true" />
                  <span>tatvium.com · Live Product Preview</span>
                </div>
              </div>
            </div>

            {/* Deck Interior: Visual Stage + Flat Interactive Module Inspector */}
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12">
              {/* Left 7 Cols: Framed Visual Stage */}
              <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[400px] overflow-hidden bg-[#000000] border-b lg:border-b-0 lg:border-r border-[#00000029]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeWorld.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.4, 0, 0.6, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={activeWorld.imageSrc}
                      alt={activeWorld.imageAlt}
                      fill
                      priority={activeWorld.id === 'software'}
                      fetchPriority={activeWorld.id === 'software' ? 'high' : 'auto'}
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 88vw, 660px"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#000000]/80 via-[#000000]/15 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <p className="text-[12px] font-semibold tracking-[0.04em] uppercase text-[#66B2FF]">
                    {activeWorld.index} · {activeWorld.domain}
                  </p>
                  <p className="mt-1 font-display text-[24px] sm:text-[28px] font-normal leading-[1.14] tracking-[0.007em] text-[#FFFFFF]">
                    {activeWorld.title}
                  </p>
                </div>
              </div>

              {/* Right 5 Cols: Interactive Module Architecture Inspector */}
              <div className="lg:col-span-5 flex flex-col justify-between p-5 sm:p-7 bg-[#FFFFFF]">
                <div>
                  <p className="text-[14px] font-semibold leading-[1.29] tracking-[-0.016em] text-[#00224D]">
                    Interactive Module Explorer
                  </p>
                  <p className="mt-1 text-[12px] leading-[1.33] tracking-[-0.01em] text-[#444445]">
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
                          className={`w-full text-left rounded-2xl border px-4 py-3 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] ${
                            isCurrent
                              ? 'border-[#0071E3] bg-[#F5F5F7] text-[#1D1D1F]'
                              : 'border-[#00000029] bg-[#FFFFFF] text-[#313131] hover:bg-[#F5F5F7] hover:text-[#1D1D1F]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[14px] font-semibold tracking-[-0.016em] leading-snug">
                              {mod.label}
                            </span>
                            <Check
                              className={`h-4 w-4 shrink-0 transition-opacity duration-200 ${
                                isCurrent ? 'text-[#0071E3] opacity-100' : 'opacity-25 text-[#444445]'
                              }`}
                              aria-hidden="true"
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Active module explanation */}
                  <div className="mt-4 pt-4 border-t border-[#00000029] min-h-[68px]">
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={`${activeWorld.id}-${moduleIndex}`}
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                        transition={{ duration: 0.2, ease: [0.4, 0, 0.6, 1] }}
                        className="text-[14px] leading-[1.45] text-[#313131]"
                      >
                        {activeModule.detail}
                      </motion.p>
                    </AnimatePresence>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#00000029] flex flex-wrap items-center justify-between gap-3">
                  <p className="text-[12px] leading-[1.33] tracking-[-0.01em] text-[#444445]">
                    {activeWorld.cadence}
                  </p>

                  <Link
                    href={activeWorld.href}
                    className="group inline-flex h-[40px] items-center gap-1.5 rounded-full border border-[#0066CC] bg-transparent px-4 text-[14px] font-semibold tracking-[-0.016em] text-[#0066CC] whitespace-nowrap transition-colors duration-200 hover:bg-[#0076DF] hover:border-[#0076DF] hover:text-[#FFFFFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]"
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
