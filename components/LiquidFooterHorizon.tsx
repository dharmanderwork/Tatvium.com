'use client';

import { useRef, useState, type PointerEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  ArrowUp,
  ArrowUpRight,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { BRAND_INFO, NAV_LINKS, PRODUCTS, SERVICES } from '@/lib/tatvium-data';
import { buildQuickConnectWhatsAppUrl } from '@/lib/tatvium-utils';
import tatviumEmblem from '@/public/assets/aistudio/6_20261205_003104_0005_34eb6368.png';
import { BrandLogo } from './BrandLogo';

/**
 * Cinematic Liquid Obsidian Mountain & Scroll-Linked Trishula-Tilak Footer.
 *
 * Visual Architecture:
 * - Seamlessly continues from the #12100E obsidian surface above with zero hard seam.
 * - Strictly icon-only Tatvium Trishula-Tilak emblem uses outer-level `mix-blend-lighten`
 *   (no isolated mask wrapper) so the inverted black canvas disappears 100% into the
 *   luminous molten-copper dawn halo behind it with zero rectangular box edge.
 * - Continuous bidirectional scroll progress (`useScroll` + `useSpring`) drives the
 *   Trishula rising out of the liquid mountain crest, intensifying the copper Tilak glow,
 *   and gliding 3 sculpted liquid obsidian wave layers in fluid parallax.
 * - The 100% opaque foreground mountain peak (`z-20`, `#0A0806`) cleanly buries the lower
 *   ~43% of the Trishula inside the mountain so it never bleeds behind the footer body.
 */
export function LiquidFooterHorizon() {
  const footerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [bodyHovered, setBodyHovered] = useState(false);

  const connectWhatsappUrl = buildQuickConnectWhatsAppUrl();

  // Continuous, bidirectional scroll tracking across the entire footer entrance
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 24,
    mass: 0.35,
  });

  // Emblem & its matching Tilak glow rise cinematically out of the liquid mountain on scroll
  const emblemY = useTransform(smoothProgress, [0, 1], [62, 0]);
  const emblemScale = useTransform(smoothProgress, [0, 1], [0.89, 1]);

  // Molten copper Tilak & dawn horizon glow intensifies dynamically with scroll
  const dawnGlowOpacity = useTransform(smoothProgress, [0, 0.45, 1], [0.22, 0.68, 1]);
  const dawnGlowScale = useTransform(smoothProgress, [0, 1], [0.78, 1.12]);
  const spireBeamOpacity = useTransform(smoothProgress, [0.08, 1], [0.12, 0.9]);
  const spireBeamScaleY = useTransform(smoothProgress, [0, 1], [0.45, 1]);
  const tilakGlowOpacity = useTransform(smoothProgress, [0, 1], [0.28, 1]);
  const tilakGlowScale = useTransform(smoothProgress, [0, 1], [0.72, 1.14]);

  // Layered liquid obsidian mountain waves gliding in opposite parallax with scroll
  const backWaveX = useTransform(smoothProgress, [0, 1], [-34, 28]);
  const backWaveY = useTransform(smoothProgress, [0, 1], [16, 0]);
  const midWaveX = useTransform(smoothProgress, [0, 1], [30, -28]);
  const midWaveY = useTransform(smoothProgress, [0, 1], [10, 0]);
  const summitRimOpacity = useTransform(smoothProgress, [0, 0.5, 1], [0.32, 0.76, 1]);
  const magmaSpillOpacity = useTransform(smoothProgress, [0.15, 1], [0.24, 1]);

  // Subtle mouse-following fluid copper sheen across the dark obsidian footer body
  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(18);
  const liquidPointerAura = useMotionTemplate`radial-gradient(560px circle at ${pointerX}% ${pointerY}%, rgba(201, 138, 85, 0.085), transparent 68%)`;

  function handleBodyPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (prefersReducedMotion || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - rect.left) / rect.width) * 100);
    pointerY.set(((event.clientY - rect.top) / rect.height) * 100);
  }

  function handleBackToTop() {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  }

  return (
    <footer
      ref={footerRef}
      className="relative bg-[#0A0806] text-[#E6DDD0]"
      data-testid="liquid-tatvium-footer"
    >
      {/* =====================================================================
          CINEMATIC LIQUID MOUNTAIN & GLOWING TRISHULA-TILAK HORIZON STAGE
          Seamlessly melts from #12100E above into the sculpted liquid obsidian peak.
          Overflow-hidden + opaque z-20 foreground mountain ensures the lower half
          of the emblem is firmly pressed into the peak and NEVER shows behind footer.
      ====================================================================== */}
      <div
        aria-hidden="true"
        data-testid="trishula-horizon-stage"
        className="relative w-full h-[206px] sm:h-[240px] lg:h-[268px] overflow-hidden bg-gradient-to-b from-[#12100E] via-[#110D0A] to-[#0C0907] select-none pointer-events-none"
      >
        {/* Subtle valley horizon haze */}
        <div className="absolute inset-x-0 bottom-0 h-[76%] bg-[radial-gradient(ellipse_78%_58%_at_50%_94%,rgba(176,110,58,0.18),transparent_72%)]" />

        {/* Layer 1 (z-0): Scroll-reactive Celestial Molten-Copper Dawn Halo */}
        <motion.div
          style={
            prefersReducedMotion
              ? { opacity: 0.92 }
              : { opacity: dawnGlowOpacity, scale: dawnGlowScale }
          }
          className="absolute left-1/2 bottom-[20px] sm:bottom-[30px] lg:bottom-[36px] z-0 h-[220px] w-[420px] sm:h-[270px] sm:w-[620px] lg:h-[310px] lg:w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(238,176,118,0.38)_0%,rgba(198,128,70,0.18)_38%,rgba(138,80,38,0.06)_64%,transparent_78%)] blur-2xl will-change-transform"
        />

        {/* Layer 1B (z-[4]): Vertical cinematic spire beam rising behind the Trishula */}
        <motion.div
          style={
            prefersReducedMotion
              ? { opacity: 0.78 }
              : { opacity: spireBeamOpacity, scaleY: spireBeamScaleY }
          }
          className="absolute left-1/2 bottom-[62px] sm:bottom-[82px] lg:bottom-[92px] z-[4] h-[165px] sm:h-[205px] lg:h-[230px] w-[110px] sm:w-[150px] lg:w-[180px] -translate-x-1/2 origin-bottom bg-[radial-gradient(ellipse_52%_100%_at_50%_100%,rgba(252,206,148,0.44)_0%,rgba(208,142,84,0.16)_48%,transparent_84%)] blur-xl will-change-transform"
        />

        {/* Layer 2 (z-[6]): Distant Back Liquid Obsidian Mist Ridge (Left -> Right Scroll Parallax) */}
        <motion.div
          style={prefersReducedMotion ? undefined : { x: backWaveX, y: backWaveY }}
          className="absolute inset-x-[-6%] bottom-[-2px] z-[6] w-[112%] h-[138px] sm:h-[168px] lg:h-[192px] will-change-transform"
        >
          <svg
            viewBox="0 0 1440 200"
            preserveAspectRatio="none"
            className="h-full w-full block"
          >
            <defs>
              <linearGradient id="tatviumBackMountainFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#261C14" stopOpacity="0.86" />
                <stop offset="56%" stopColor="#16110D" stopOpacity="0.96" />
                <stop offset="100%" stopColor="#0C0907" stopOpacity="1" />
              </linearGradient>
              <linearGradient id="tatviumBackRidgeStroke" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#C98A55" stopOpacity="0" />
                <stop offset="28%" stopColor="#B87A48" stopOpacity="0.24" />
                <stop offset="50%" stopColor="#F0C28C" stopOpacity="0.52" />
                <stop offset="72%" stopColor="#B87A48" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#C98A55" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M 0 162 C 210 124, 370 154, 560 94 C 658 62, 782 62, 880 94 C 1070 154, 1230 120, 1440 156 L 1440 206 L 0 206 Z"
              fill="url(#tatviumBackMountainFill)"
            />
            <path
              d="M 0 162 C 210 124, 370 154, 560 94 C 658 62, 782 62, 880 94 C 1070 154, 1230 120, 1440 156"
              fill="none"
              stroke="url(#tatviumBackRidgeStroke)"
              strokeWidth="1.5"
            />
          </svg>
        </motion.div>

        {/* Layer 2B (z-[8]): Focused Molten-Copper Tilak Aura moving in lockstep behind the emblem */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { y: emblemY, scale: emblemScale }
          }
          className="absolute left-1/2 bottom-[20px] sm:bottom-[26px] lg:bottom-[30px] z-[8] -translate-x-1/2 w-[156px] h-[156px] sm:w-[186px] sm:h-[186px] lg:w-[208px] lg:h-[208px] origin-bottom will-change-transform"
        >
          <motion.div
            style={
              prefersReducedMotion
                ? { opacity: 0.92 }
                : { opacity: tilakGlowOpacity, scale: tilakGlowScale }
            }
            className="absolute left-1/2 top-[43%] h-[112px] w-[112px] sm:h-[136px] sm:w-[136px] lg:h-[156px] lg:w-[156px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,214,158,0.78)_0%,rgba(224,154,90,0.42)_36%,rgba(168,106,58,0.12)_64%,transparent_80%)] blur-lg will-change-transform"
          />
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : { opacity: [0.68, 1, 0.68], scale: [0.94, 1.08, 0.94] }
            }
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute left-1/2 top-[44%] h-[50px] w-[34px] sm:h-[60px] sm:w-[40px] lg:h-[68px] lg:w-[46px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,232,190,0.92)_0%,rgba(214,144,84,0.42)_54%,transparent_100%)] blur-md"
          />
        </motion.div>

        {/* Layer 3 (z-10): THE GLOWING TATVIUM TRISHULA-TILAK EMBLEM (ICON ONLY)
            `mix-blend-lighten` sits directly on the outer motion layer so the inverted
            black background melts 100% seamlessly into the golden-copper halo behind it
            with ZERO rectangular edges. */}
        <motion.div
          data-testid="trishula-emblem-motion"
          style={
            prefersReducedMotion
              ? undefined
              : { y: emblemY, scale: emblemScale }
          }
          className="absolute left-1/2 bottom-[20px] sm:bottom-[26px] lg:bottom-[30px] z-10 -translate-x-1/2 w-[156px] h-[156px] sm:w-[186px] sm:h-[186px] lg:w-[208px] lg:h-[208px] origin-bottom mix-blend-lighten will-change-transform"
        >
          <Image
            src={tatviumEmblem}
            alt=""
            fill
            sizes="(max-width: 640px) 156px, (max-width: 1024px) 186px, 208px"
            referrerPolicy="no-referrer"
            className="object-contain invert hue-rotate-180 contrast-[1.36] brightness-[1.15]"
          />
        </motion.div>

        {/* Layer 4 (z-[15]): Mid Liquid Obsidian Wave (Opposite Right -> Left Scroll Parallax) */}
        <motion.div
          style={prefersReducedMotion ? undefined : { x: midWaveX, y: midWaveY }}
          className="absolute inset-x-[-6%] bottom-[-2px] z-[15] w-[112%] h-[122px] sm:h-[146px] lg:h-[166px] will-change-transform"
        >
          <svg
            viewBox="0 0 1440 200"
            preserveAspectRatio="none"
            className="h-full w-full block"
          >
            <defs>
              <linearGradient id="tatviumMidLiquidFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#16110D" stopOpacity="0.92" />
                <stop offset="55%" stopColor="#0E0B08" stopOpacity="0.98" />
                <stop offset="100%" stopColor="#0A0806" stopOpacity="1" />
              </linearGradient>
              <linearGradient id="tatviumMidWaveRim" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#C98A55" stopOpacity="0.04" />
                <stop offset="34%" stopColor="#C98A55" stopOpacity="0.3" />
                <stop offset="52%" stopColor="#F4C792" stopOpacity="0.58" />
                <stop offset="72%" stopColor="#C98A55" stopOpacity="0.26" />
                <stop offset="100%" stopColor="#C98A55" stopOpacity="0.04" />
              </linearGradient>
            </defs>
            <path
              d="M 0 148 C 220 174, 410 112, 610 100 C 730 92, 835 126, 1020 112 C 1200 98, 1320 152, 1440 134 L 1440 206 L 0 206 Z"
              fill="url(#tatviumMidLiquidFill)"
            />
            <path
              d="M 0 148 C 220 174, 410 112, 610 100 C 730 92, 835 126, 1020 112 C 1200 98, 1320 152, 1440 134"
              fill="none"
              stroke="url(#tatviumMidWaveRim)"
              strokeWidth="1.5"
            />
          </svg>
        </motion.div>

        {/* Layer 5 (z-20): FOREGROUND 100% OPAQUE LIQUID OBSIDIAN MOUNTAIN PEAK
            Forms the sculptural liquid crest of the footer. Completely buries the lower
            ~43% of the Trishula behind opaque #0A0806 so it feels planted on a glowing
            obsidian mountain and NEVER shows behind the footer below. */}
        <div className="absolute inset-x-0 bottom-[-2px] z-20 w-full h-[112px] sm:h-[136px] lg:h-[152px]">
          <svg
            viewBox="0 0 1440 200"
            preserveAspectRatio="none"
            className="h-full w-full block"
          >
            <defs>
              <linearGradient id="tatviumSummitRimGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#6E4B2E" stopOpacity="0.18" />
                <stop offset="22%" stopColor="#A86A3A" stopOpacity="0.48" />
                <stop offset="42%" stopColor="#DE9E68" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#FFF0D4" stopOpacity="1" />
                <stop offset="58%" stopColor="#DE9E68" stopOpacity="0.9" />
                <stop offset="78%" stopColor="#A86A3A" stopOpacity="0.48" />
                <stop offset="100%" stopColor="#6E4B2E" stopOpacity="0.18" />
              </linearGradient>
              <linearGradient id="tatviumPeakSurfaceGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#130F0B" />
                <stop offset="28%" stopColor="#0C0907" />
                <stop offset="100%" stopColor="#0A0806" />
              </linearGradient>
              <filter id="tatviumSummitGlowFilter" x="-10%" y="-40%" width="120%" height="180%">
                <feGaussianBlur stdDeviation="4.5" />
              </filter>
            </defs>

            {/* 100% Opaque Liquid Mountain Body merging seamlessly into #0A0806 footer */}
            <path
              d="M 0 156 C 190 140, 340 166, 500 120 C 600 90, 668 48, 720 44 C 772 48, 840 90, 940 120 C 1100 166, 1250 140, 1440 156 L 1440 206 L 0 206 Z"
              fill="url(#tatviumPeakSurfaceGrad)"
            />

            {/* Soft molten glow halo along the mountain peak contour */}
            <motion.path
              d="M 380 138 C 520 112, 638 56, 720 44 C 802 56, 920 112, 1060 138"
              fill="none"
              stroke="url(#tatviumSummitRimGrad)"
              strokeWidth="6"
              filter="url(#tatviumSummitGlowFilter)"
              style={prefersReducedMotion ? { opacity: 0.72 } : { opacity: summitRimOpacity }}
            />

            {/* Crisp molten-copper rim light crowning the sculpted mountain wave */}
            <motion.path
              d="M 0 156 C 190 140, 340 166, 500 120 C 600 90, 668 48, 720 44 C 772 48, 840 90, 940 120 C 1100 166, 1250 140, 1440 156"
              fill="none"
              stroke="url(#tatviumSummitRimGrad)"
              strokeWidth="2.2"
              style={prefersReducedMotion ? { opacity: 0.96 } : { opacity: summitRimOpacity }}
            />
          </svg>
        </div>
      </div>

      {/* =====================================================================
          OUTSTANDING LIQUID OBSIDIAN FOOTER BODY (#0A0806, z-30)
          Physically opaque & stacked above the horizon stage — zero emblem bleed.
      ====================================================================== */}
      <div
        onPointerMove={handleBodyPointerMove}
        onPointerEnter={(e) => {
          if (e.pointerType === 'mouse') setBodyHovered(true);
        }}
        onPointerLeave={() => setBodyHovered(false)}
        className="relative z-30 -mt-[1px] overflow-hidden bg-[#0A0806]"
      >
        {/* Scroll-linked molten copper light spill cascading subtly beneath the peak */}
        <motion.div
          aria-hidden="true"
          style={prefersReducedMotion ? { opacity: 0.88 } : { opacity: magmaSpillOpacity }}
          className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-[210px] max-w-[820px] bg-[radial-gradient(ellipse_62%_55%_at_50%_0%,rgba(201,138,85,0.16),transparent_72%)]"
        />

        {/* Subtle mouse-following fluid copper sheen across the dark obsidian footer */}
        <motion.div
          aria-hidden="true"
          style={{ background: liquidPointerAura }}
          animate={{ opacity: bodyHovered && !prefersReducedMotion ? 1 : 0 }}
          transition={{ duration: 0.35 }}
          className="pointer-events-none absolute inset-0"
        />

        <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 pt-3 pb-10 sm:pt-4 sm:pb-11">
          {/* Monumental Centered Crest Signature grounding the mountain peak into the footer */}
          <div className="flex flex-col items-center text-center pb-8 sm:pb-9 border-b border-[#1E1914]">
            <div className="inline-flex items-center gap-3.5 sm:gap-5">
              <span
                aria-hidden="true"
                className="hidden sm:block h-px w-20 bg-gradient-to-r from-transparent to-[#7A5435]"
              />
              <p className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] text-[#D89B67] whitespace-nowrap">
                TATVIUM · {BRAND_INFO.tagline}
              </p>
              <span
                aria-hidden="true"
                className="hidden sm:block h-px w-20 bg-gradient-to-l from-transparent to-[#7A5435]"
              />
            </div>
            <p className="mt-2.5 max-w-xl text-xs sm:text-sm text-[#9F9384] leading-relaxed">
              Bespoke software engineering, mobile applications, custom UI/UX systems, and
              turnkey business platforms crafted to endure.
            </p>
          </div>

          {/* Primary Executive Navigation & Solutions Grid */}
          <div className="pt-8 sm:pt-10 grid grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            {/* Column 1: Brand Lockup & Socials */}
            <div className="lg:col-span-4 space-y-4">
              <Link
                href="/"
                aria-label="Tatvium Home"
                className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C98A55] rounded-sm"
              >
                <BrandLogo variant="dark" size="lg" />
              </Link>

              <p className="text-sm leading-relaxed text-[#AFA394] max-w-xs">
                Independent software solutions studio from {BRAND_INFO.domain}—turning
                ambitious business workflows into fast, search-ready digital systems.
              </p>

              <div className="flex items-center gap-2.5 pt-1">
                <a
                  href={BRAND_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Tatvium on Instagram @tatvium.com"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#28211A] bg-[#120F0C] text-[#D8B088] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C98A55] hover:bg-[#1C1611] hover:text-[#FAF3E6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C98A55]"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={connectWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Connect with Tatvium on WhatsApp to know more"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#28211A] bg-[#120F0C] text-[#D8B088] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C98A55] hover:bg-[#1C1611] hover:text-[#FAF3E6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C98A55]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={BRAND_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Connect with Tatvium on LinkedIn"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#28211A] bg-[#120F0C] text-[#D8B088] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C98A55] hover:bg-[#1C1611] hover:text-[#FAF3E6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C98A55]"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  aria-label="Email Tatvium"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#28211A] bg-[#120F0C] text-[#D8B088] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C98A55] hover:bg-[#1C1611] hover:text-[#FAF3E6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C98A55]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="lg:col-span-2">
              <h2 className="text-xs font-semibold tracking-[0.14em] text-[#C98A55] mb-3.5">
                Quick Links
              </h2>
              <ul className="space-y-2 text-sm text-[#B5A99A]">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex items-center gap-1 transition-colors hover:text-[#FAF3E6] focus-visible:outline-none focus-visible:text-[#FAF3E6]"
                    >
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Engineering Services & Software Products */}
            <div className="lg:col-span-3 space-y-5">
              <div>
                <h2 className="text-xs font-semibold tracking-[0.14em] text-[#C98A55] mb-3">
                  Engineering Services
                </h2>
                <ul className="space-y-2 text-sm text-[#B5A99A]">
                  {SERVICES.map((service) => (
                    <li key={service.slug}>
                      <Link
                        href={`/services/${service.slug}`}
                        className="transition-colors hover:text-[#FAF3E6] focus-visible:outline-none focus-visible:text-[#FAF3E6]"
                      >
                        {service.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3.5 border-t border-[#1C1713]">
                <h2 className="text-xs font-semibold tracking-[0.14em] text-[#C98A55] mb-3">
                  Software Products
                </h2>
                <ul className="space-y-2 text-sm text-[#B5A99A]">
                  {PRODUCTS.map((product) => (
                    <li key={product.slug}>
                      <Link
                        href={`/products/${product.slug}`}
                        className="transition-colors hover:text-[#FAF3E6] focus-visible:outline-none focus-visible:text-[#FAF3E6]"
                      >
                        {product.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Column 4: Direct Connection */}
            <div className="lg:col-span-3">
              <h2 className="text-xs font-semibold tracking-[0.14em] text-[#C98A55] mb-3.5">
                Can We Connect?
              </h2>
              <ul className="space-y-2.5 text-sm text-[#B5A99A]">
                <li>
                  <a
                    href={`tel:+91${BRAND_INFO.phoneRaw}`}
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-[#FAF3E6]"
                  >
                    <Phone className="h-4 w-4 text-[#C98A55] shrink-0" aria-hidden="true" />
                    <span className="tabular-nums">{BRAND_INFO.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={connectWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2.5 text-[#F2D5B3] transition-colors hover:text-[#FAF3E6]"
                  >
                    <MessageCircle
                      className="h-4 w-4 text-[#C98A55] shrink-0"
                      aria-hidden="true"
                    />
                    <span>Connect on WhatsApp to Know More</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-[#C98A55] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${BRAND_INFO.email}`}
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-[#FAF3E6]"
                  >
                    <Mail className="h-4 w-4 text-[#C98A55] shrink-0" aria-hidden="true" />
                    <span>{BRAND_INFO.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={BRAND_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-[#FAF3E6]"
                  >
                    <Instagram
                      className="h-4 w-4 text-[#C98A55] shrink-0"
                      aria-hidden="true"
                    />
                    <span>Instagram {BRAND_INFO.instagramHandle}</span>
                  </a>
                </li>
                <li className="inline-flex items-center gap-2.5 text-[#918577]">
                  <MapPin className="h-4 w-4 text-[#C98A55] shrink-0" aria-hidden="true" />
                  <span>{BRAND_INFO.location}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Legal & Back-to-Top Bar (kept cleanly clear of bottom-right WhatsApp CTA) */}
          <div className="mt-9 pt-5 border-t border-[#1E1914] flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-xs text-[#8E8375] sm:pr-56">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <p>&copy; 2026 {BRAND_INFO.legalName}. All rights reserved.</p>
              <span aria-hidden="true" className="hidden sm:inline text-[#3F342A]">
                ·
              </span>
              <p>{BRAND_INFO.domain} · Engineered for speed, clarity, and growth.</p>
            </div>

            <button
              type="button"
              onClick={handleBackToTop}
              className="group inline-flex min-h-[40px] items-center gap-2 self-start sm:self-auto rounded-lg border border-[#28211A] bg-[#120F0C] px-3.5 py-2 text-xs font-medium text-[#D4C7B7] whitespace-nowrap transition-all duration-200 hover:border-[#C98A55]/70 hover:text-[#FAF3E6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C98A55]"
            >
              <span>Back to Top</span>
              <ArrowUp
                className="h-3.5 w-3.5 text-[#C98A55] transition-transform duration-200 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
