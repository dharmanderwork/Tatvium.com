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
 * Monumental >=50vw Liquid Mountain & Scroll-Linked Trishula-Tilak Footer
 * Styled to Apple DESIGN.md inverse-surface (#000000) with Vivid Blue (#0071E3)
 * and Sapphire (#0066CC) dawn radiance, SF Pro typography, and pill-shaped controls.
 */
export function LiquidFooterHorizon() {
  const horizonRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [bodyHovered, setBodyHovered] = useState(false);

  const connectWhatsappUrl = buildQuickConnectWhatsAppUrl();

  const { scrollYProgress } = useScroll({
    target: horizonRef,
    offset: ['start end', 'end 56%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.38,
  });

  const emblemY = useTransform(smoothProgress, [0, 1], [120, 0]);
  const emblemScale = useTransform(smoothProgress, [0, 1], [0.86, 1]);

  const dawnGlowOpacity = useTransform(smoothProgress, [0, 0.45, 1], [0.22, 0.72, 1]);
  const dawnGlowScale = useTransform(smoothProgress, [0, 1], [0.76, 1.12]);
  const spireBeamOpacity = useTransform(smoothProgress, [0.06, 1], [0.12, 0.92]);
  const spireBeamScaleY = useTransform(smoothProgress, [0, 1], [0.42, 1]);
  const tilakGlowOpacity = useTransform(smoothProgress, [0, 1], [0.28, 1]);
  const tilakGlowScale = useTransform(smoothProgress, [0, 1], [0.72, 1.15]);

  const backWaveX = useTransform(smoothProgress, [0, 1], [-42, 34]);
  const backWaveY = useTransform(smoothProgress, [0, 1], [22, 0]);
  const midWaveX = useTransform(smoothProgress, [0, 1], [36, -34]);
  const midWaveY = useTransform(smoothProgress, [0, 1], [14, 0]);
  const summitRimOpacity = useTransform(smoothProgress, [0, 0.5, 1], [0.35, 0.8, 1]);
  const magmaSpillOpacity = useTransform(smoothProgress, [0.15, 1], [0.22, 1]);

  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(18);
  const liquidPointerAura = useMotionTemplate`radial-gradient(620px circle at ${pointerX}% ${pointerY}%, rgba(0, 113, 227, 0.11), transparent 68%)`;

  function handleBodyPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (prefersReducedMotion || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - rect.left) / rect.width) * 100);
    pointerY.set(((event.clientY - rect.top) / rect.height) * 100);
  }

  function handleBackToTop() {
    if (prefersReducedMotion) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    window.dispatchEvent(new Event('tatvium:scroll-top'));
    if (!document.documentElement.classList.contains('lenis')) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  return (
    <footer
      className="relative bg-[#000000] text-[#F5F5F7]"
      data-testid="liquid-tatvium-footer"
    >
      {/* =====================================================================
          MONUMENTAL >=50vw LIQUID MOUNTAIN & GLOWING TRISHULA-TILAK HORIZON STAGE
          Seamlessly continues from #000000 inverse surface above with sapphire-blue
          celestial radiance; opaque z-20 peak cleanly buries lower half with zero bleed.
      ====================================================================== */}
      <div
        ref={horizonRef}
        aria-hidden="true"
        data-testid="trishula-horizon-stage"
        className="relative w-full h-[240px] sm:h-[315px] lg:h-[clamp(365px,28vw,405px)] overflow-hidden bg-[#000000] select-none pointer-events-none"
      >
        {/* Subtle valley horizon haze */}
        <div className="absolute inset-x-0 bottom-0 h-[78%] bg-[radial-gradient(ellipse_82%_60%_at_50%_94%,rgba(0,113,227,0.22),transparent_74%)]" />

        {/* Layer 1 (z-0): Scroll-reactive Celestial Sapphire Dawn Halo scaled to 50vw crest */}
        <motion.div
          style={
            prefersReducedMotion
              ? { opacity: 0.92 }
              : { opacity: dawnGlowOpacity, scale: dawnGlowScale }
          }
          className="absolute left-1/2 bottom-[20px] sm:bottom-[34px] lg:bottom-[44px] z-0 h-[clamp(210px,29vw,390px)] w-[min(92vw,1160px)] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(96,178,255,0.4)_0%,rgba(0,113,227,0.2)_38%,rgba(0,34,77,0.08)_64%,transparent_78%)] blur-3xl will-change-transform"
        />

        {/* Layer 1B (z-[4]): Vertical spire light shaft rising behind the 50vw Trishula */}
        <motion.div
          style={
            prefersReducedMotion
              ? { opacity: 0.8 }
              : { opacity: spireBeamOpacity, scaleY: spireBeamScaleY }
          }
          className="absolute left-1/2 bottom-[58px] sm:bottom-[86px] lg:bottom-[104px] z-[4] h-[clamp(165px,24vw,335px)] w-[clamp(130px,22vw,300px)] -translate-x-1/2 origin-bottom bg-[radial-gradient(ellipse_50%_100%_at_50%_100%,rgba(147,205,255,0.46)_0%,rgba(0,113,227,0.18)_50%,transparent_84%)] blur-2xl will-change-transform"
        />

        {/* Layer 2 (z-[6]): Distant Back Liquid Mountain Mist Ridge */}
        <motion.div
          style={prefersReducedMotion ? undefined : { x: backWaveX, y: backWaveY }}
          className="absolute inset-x-[-6%] bottom-[-2px] z-[6] w-[112%] h-[clamp(118px,16.5vw,235px)] will-change-transform"
        >
          <svg
            viewBox="0 0 1440 200"
            preserveAspectRatio="none"
            className="h-full w-full block"
          >
            <defs>
              <linearGradient id="tatviumBackMountainFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#081426" stopOpacity="0.88" />
                <stop offset="56%" stopColor="#040A14" stopOpacity="0.96" />
                <stop offset="100%" stopColor="#000000" stopOpacity="1" />
              </linearGradient>
              <linearGradient id="tatviumBackRidgeStroke" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#0071E3" stopOpacity="0" />
                <stop offset="26%" stopColor="#0066CC" stopOpacity="0.32" />
                <stop offset="50%" stopColor="#8AC7FF" stopOpacity="0.65" />
                <stop offset="74%" stopColor="#0066CC" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#0071E3" stopOpacity="0" />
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
              strokeWidth="1.6"
            />
          </svg>
        </motion.div>

        {/* Layer 2B (z-[8]): Focused Vivid Blue Tilak Aura locked directly behind >=50vw emblem */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { y: emblemY, scale: emblemScale }
          }
          className="absolute left-1/2 bottom-[-14px] sm:bottom-[-38px] lg:bottom-[-5.4vw] z-[8] -translate-x-1/2 w-[74vw] sm:w-[58vw] lg:w-[50vw] max-w-[780px] aspect-[3/2] origin-bottom will-change-transform"
        >
          <motion.div
            style={
              prefersReducedMotion
                ? { opacity: 0.92 }
                : { opacity: tilakGlowOpacity, scale: tilakGlowScale }
            }
            className="absolute left-1/2 top-[44%] h-[62%] w-[44%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(147,205,255,0.78)_0%,rgba(0,113,227,0.44)_38%,rgba(0,34,77,0.12)_66%,transparent_80%)] blur-2xl will-change-transform"
          />
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : { opacity: [0.7, 1, 0.7], scale: [0.95, 1.07, 0.95] }
            }
            transition={{ duration: 1, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
            className="absolute left-1/2 top-[44%] h-[34%] w-[16%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(224,242,255,0.92)_0%,rgba(0,113,227,0.46)_54%,transparent_100%)] blur-xl"
          />
        </motion.div>

        {/* Layer 3 (z-10): MONUMENTAL >=50vw GLOWING TATVIUM TRISHULA-TILAK EMBLEM (ICON ONLY) */}
        <motion.div
          data-testid="trishula-emblem-motion"
          style={
            prefersReducedMotion
              ? undefined
              : { y: emblemY, scale: emblemScale }
          }
          className="absolute left-1/2 bottom-[-14px] sm:bottom-[-38px] lg:bottom-[-5.4vw] z-10 -translate-x-1/2 w-[74vw] sm:w-[58vw] lg:w-[50vw] max-w-[780px] aspect-[3/2] origin-bottom mix-blend-lighten will-change-transform"
        >
          <Image
            src={tatviumEmblem}
            alt=""
            fill
            sizes="(max-width: 640px) 74vw, (max-width: 1024px) 58vw, 50vw"
            referrerPolicy="no-referrer"
            className="object-contain invert hue-rotate-180 contrast-[1.38] brightness-[1.18]"
          />
        </motion.div>

        {/* Layer 4 (z-[15]): Mid Liquid Mountain Wave */}
        <motion.div
          style={prefersReducedMotion ? undefined : { x: midWaveX, y: midWaveY }}
          className="absolute inset-x-[-6%] bottom-[-2px] z-[15] w-[112%] h-[clamp(104px,14.5vw,206px)] will-change-transform"
        >
          <svg
            viewBox="0 0 1440 200"
            preserveAspectRatio="none"
            className="h-full w-full block"
          >
            <defs>
              <linearGradient id="tatviumMidLiquidFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#071120" stopOpacity="0.94" />
                <stop offset="55%" stopColor="#03070E" stopOpacity="0.98" />
                <stop offset="100%" stopColor="#000000" stopOpacity="1" />
              </linearGradient>
              <linearGradient id="tatviumMidWaveRim" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#0071E3" stopOpacity="0.04" />
                <stop offset="32%" stopColor="#0071E3" stopOpacity="0.34" />
                <stop offset="52%" stopColor="#99CEFF" stopOpacity="0.65" />
                <stop offset="72%" stopColor="#0071E3" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#0071E3" stopOpacity="0.04" />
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
              strokeWidth="1.6"
            />
          </svg>
        </motion.div>

        {/* Layer 5 (z-20): FOREGROUND 100% OPAQUE LIQUID BLACK MOUNTAIN PEAK */}
        <div className="absolute inset-x-0 bottom-[-2px] z-20 w-full h-[clamp(92px,12.5vw,182px)]">
          <svg
            viewBox="0 0 1440 200"
            preserveAspectRatio="none"
            className="h-full w-full block"
          >
            <defs>
              <linearGradient id="tatviumSummitRimGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#00224D" stopOpacity="0.22" />
                <stop offset="20%" stopColor="#0066CC" stopOpacity="0.54" />
                <stop offset="40%" stopColor="#0071E3" stopOpacity="0.95" />
                <stop offset="50%" stopColor="#E6F3FF" stopOpacity="1" />
                <stop offset="60%" stopColor="#0071E3" stopOpacity="0.95" />
                <stop offset="80%" stopColor="#0066CC" stopOpacity="0.54" />
                <stop offset="100%" stopColor="#00224D" stopOpacity="0.22" />
              </linearGradient>
              <linearGradient id="tatviumPeakSurfaceGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#050A12" />
                <stop offset="26%" stopColor="#020408" />
                <stop offset="100%" stopColor="#000000" />
              </linearGradient>
              <filter id="tatviumSummitGlowFilter" x="-10%" y="-40%" width="120%" height="180%">
                <feGaussianBlur stdDeviation="5" />
              </filter>
            </defs>

            <path
              d="M 0 156 C 190 140, 340 166, 500 120 C 600 90, 668 48, 720 44 C 772 48, 840 90, 940 120 C 1100 166, 1250 140, 1440 156 L 1440 206 L 0 206 Z"
              fill="url(#tatviumPeakSurfaceGrad)"
            />

            <motion.path
              d="M 350 142 C 505 114, 635 56, 720 44 C 805 56, 935 114, 1090 142"
              fill="none"
              stroke="url(#tatviumSummitRimGrad)"
              strokeWidth="7"
              filter="url(#tatviumSummitGlowFilter)"
              style={prefersReducedMotion ? { opacity: 0.78 } : { opacity: summitRimOpacity }}
            />

            <motion.path
              d="M 0 156 C 190 140, 340 166, 500 120 C 600 90, 668 48, 720 44 C 772 48, 840 90, 940 120 C 1100 166, 1250 140, 1440 156"
              fill="none"
              stroke="url(#tatviumSummitRimGrad)"
              strokeWidth="2.4"
              style={prefersReducedMotion ? { opacity: 0.96 } : { opacity: summitRimOpacity }}
            />
          </svg>
        </div>
      </div>

      {/* =====================================================================
          APPLE INVERSE-SURFACE (#000000) FOOTER BODY (z-30, zero emblem bleed)
      ====================================================================== */}
      <div
        onPointerMove={handleBodyPointerMove}
        onPointerEnter={(e) => {
          if (e.pointerType === 'mouse') setBodyHovered(true);
        }}
        onPointerLeave={() => setBodyHovered(false)}
        className="relative z-30 -mt-[1px] overflow-hidden bg-[#000000]"
      >
        <motion.div
          aria-hidden="true"
          style={prefersReducedMotion ? { opacity: 0.88 } : { opacity: magmaSpillOpacity }}
          className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-[200px] max-w-[920px] bg-[radial-gradient(ellipse_64%_55%_at_50%_0%,rgba(0,113,227,0.18),transparent_72%)]"
        />

        <motion.div
          aria-hidden="true"
          style={{ background: liquidPointerAura }}
          animate={{ opacity: bodyHovered && !prefersReducedMotion ? 1 : 0 }}
          transition={{ duration: 0.25, ease: [0.4, 0, 0.6, 1] }}
          className="pointer-events-none absolute inset-0"
        />

        <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 pt-2 pb-7 sm:pt-3 sm:pb-8">
          {/* Centered Crest Signature */}
          <div className="flex flex-col items-center text-center pb-6 border-b border-white/15">
            <div className="inline-flex items-center gap-3.5 sm:gap-5">
              <span
                aria-hidden="true"
                className="hidden sm:block h-px w-20 bg-gradient-to-r from-transparent to-[#0071E3]/60"
              />
              <p className="text-[12px] font-semibold tracking-[0.16em] text-[#66B2FF] whitespace-nowrap">
                TATVIUM · {BRAND_INFO.tagline}
              </p>
              <span
                aria-hidden="true"
                className="hidden sm:block h-px w-20 bg-gradient-to-l from-transparent to-[#0071E3]/60"
              />
            </div>
            <p className="mt-2 max-w-xl text-[14px] text-[#D2D2D7] leading-[1.45]">
              Bespoke software engineering, mobile applications, custom UI/UX systems, and
              turnkey business platforms crafted to endure.
            </p>
          </div>

          {/* Executive Navigation & Solutions Grid */}
          <div className="pt-7 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-7">
            {/* Column 1: Brand Lockup & Pill Socials */}
            <div className="lg:col-span-4 space-y-4">
              <Link
                href="/"
                aria-label="Tatvium Home"
                className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] rounded-full"
              >
                <BrandLogo variant="dark" size="lg" />
              </Link>

              <p className="text-[14px] leading-[1.5] text-[#D2D2D7] max-w-xs">
                Independent software solutions studio from {BRAND_INFO.domain}—turning
                ambitious business workflows into fast, search-ready digital systems.
              </p>

              <div className="flex items-center gap-2.5 pt-1">
                <a
                  href={BRAND_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Tatvium on Instagram @tatvium.com"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-[#FFFFFF] transition-colors duration-200 hover:border-[#0071E3] hover:bg-[#0071E3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={connectWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Connect with Tatvium on WhatsApp to know more"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-[#FFFFFF] transition-colors duration-200 hover:border-[#0071E3] hover:bg-[#0071E3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={BRAND_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Connect with Tatvium on LinkedIn"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-[#FFFFFF] transition-colors duration-200 hover:border-[#0071E3] hover:bg-[#0071E3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  aria-label="Email Tatvium"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-[#FFFFFF] transition-colors duration-200 hover:border-[#0071E3] hover:bg-[#0071E3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="lg:col-span-2">
              <h2 className="text-[12px] font-semibold tracking-[0.06em] uppercase text-[#66B2FF] mb-3.5">
                Quick Links
              </h2>
              <ul className="space-y-2.5 text-[14px] text-[#D2D2D7]">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex items-center gap-1 transition-colors duration-200 hover:text-[#FFFFFF] focus-visible:outline-none focus-visible:text-[#FFFFFF]"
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
                <h2 className="text-[12px] font-semibold tracking-[0.06em] uppercase text-[#66B2FF] mb-3">
                  Engineering Services
                </h2>
                <ul className="space-y-2 text-[14px] text-[#D2D2D7]">
                  {SERVICES.map((service) => (
                    <li key={service.slug}>
                      <Link
                        href={`/services/${service.slug}`}
                        className="transition-colors duration-200 hover:text-[#FFFFFF] focus-visible:outline-none focus-visible:text-[#FFFFFF]"
                      >
                        {service.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-white/15">
                <h2 className="text-[12px] font-semibold tracking-[0.06em] uppercase text-[#66B2FF] mb-3">
                  Software Products
                </h2>
                <ul className="space-y-2 text-[14px] text-[#D2D2D7]">
                  {PRODUCTS.map((product) => (
                    <li key={product.slug}>
                      <Link
                        href={`/products/${product.slug}`}
                        className="transition-colors duration-200 hover:text-[#FFFFFF] focus-visible:outline-none focus-visible:text-[#FFFFFF]"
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
              <h2 className="text-[12px] font-semibold tracking-[0.06em] uppercase text-[#66B2FF] mb-3.5">
                Can We Connect?
              </h2>
              <ul className="space-y-2.5 text-[14px] text-[#D2D2D7]">
                <li>
                  <a
                    href={`tel:+91${BRAND_INFO.phoneRaw}`}
                    className="inline-flex items-center gap-2.5 transition-colors duration-200 hover:text-[#FFFFFF]"
                  >
                    <Phone className="h-4 w-4 text-[#0071E3] shrink-0" aria-hidden="true" />
                    <span className="tabular-nums">{BRAND_INFO.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={connectWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2.5 text-[#66B2FF] transition-colors duration-200 hover:text-[#FFFFFF]"
                  >
                    <MessageCircle
                      className="h-4 w-4 text-[#0071E3] shrink-0"
                      aria-hidden="true"
                    />
                    <span>Connect on WhatsApp to Know More</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-[#66B2FF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${BRAND_INFO.email}`}
                    className="inline-flex items-center gap-2.5 transition-colors duration-200 hover:text-[#FFFFFF]"
                  >
                    <Mail className="h-4 w-4 text-[#0071E3] shrink-0" aria-hidden="true" />
                    <span>{BRAND_INFO.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={BRAND_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 transition-colors duration-200 hover:text-[#FFFFFF]"
                  >
                    <Instagram
                      className="h-4 w-4 text-[#0071E3] shrink-0"
                      aria-hidden="true"
                    />
                    <span>Instagram {BRAND_INFO.instagramHandle}</span>
                  </a>
                </li>
                <li className="inline-flex items-start gap-2.5 text-[#A1A1A6]">
                  <MapPin className="h-4 w-4 text-[#0071E3] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    {BRAND_INFO.streetAddress}, {BRAND_INFO.city}, {BRAND_INFO.region}{' '}
                    {BRAND_INFO.postalCode}, {BRAND_INFO.countryName}
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Legal & Pill Back-to-Top Bar */}
          <div className="mt-7 pt-4 border-t border-white/15 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between text-[12px] leading-[1.33] tracking-[-0.01em] text-[#A1A1A6] sm:pr-56">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <p>&copy; 2026 {BRAND_INFO.legalName}. All rights reserved.</p>
              <span aria-hidden="true" className="hidden sm:inline text-white/25">
                ·
              </span>
              <p>{BRAND_INFO.domain} · Engineered for speed, clarity, and growth.</p>
            </div>

            <button
              type="button"
              onClick={handleBackToTop}
              className="group inline-flex h-[40px] items-center gap-2 self-start sm:self-auto rounded-full border border-white/20 bg-white/5 px-4 text-[12px] font-medium text-[#FFFFFF] whitespace-nowrap transition-colors duration-200 hover:border-[#0071E3] hover:bg-[#0071E3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]"
            >
              <span>Back to Top</span>
              <ArrowUp
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
