'use client';

import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from 'react';
import Link from 'next/link';
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import { ArrowRight } from 'lucide-react';

/**
 * 2px Vivid Blue (#0071E3) scroll progress indicator.
 * Uses compositor-only scaleX with zero layout cost.
 */
export function ScrollProgressBeam() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-[#0071E3]"
    />
  );
}

interface SpotlightSurfaceProps {
  children: ReactNode;
  className?: string;
  tone?: 'dark' | 'light';
}

/**
 * Subtle cursor-tracking tonal highlight container (flat, zero drop shadows).
 */
export function SpotlightSurface({
  children,
  className = '',
  tone = 'light',
}: SpotlightSurfaceProps) {
  const prefersReducedMotion = useReducedMotion();
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);
  const [hovered, setHovered] = useState(false);

  const glowColor =
    tone === 'dark' ? 'rgba(0, 113, 227, 0.14)' : 'rgba(0, 113, 227, 0.06)';

  const background = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, ${glowColor}, transparent 72%)`;

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (prefersReducedMotion || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  }

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
      className={`relative overflow-hidden ${className}`}
    >
      <motion.div
        aria-hidden="true"
        style={{ background }}
        animate={{ opacity: hovered && !prefersReducedMotion ? 1 : 0 }}
        transition={{ duration: 0.25, ease: [0.4, 0, 0.6, 1] }}
        className="pointer-events-none absolute inset-0 z-0"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

interface TiltCard3DProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

/**
 * Subtle 3D perspective card with clean specular sheen (no drop shadows).
 */
export function TiltCard3D({
  children,
  className = '',
  maxTilt = 3.5,
}: TiltCard3DProps) {
  const prefersReducedMotion = useReducedMotion();
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(50);
  const [active, setActive] = useState(false);

  const smoothRotateX = useSpring(rotateX, { stiffness: 240, damping: 26 });
  const smoothRotateY = useSpring(rotateY, { stiffness: 240, damping: 26 });
  const sheenBg = useMotionTemplate`radial-gradient(300px circle at ${sheenX}% ${sheenY}%, rgba(0, 113, 227, 0.07), transparent 68%)`;

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (prefersReducedMotion || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    rotateX.set((0.5 - py) * maxTilt * 2);
    rotateY.set((px - 0.5) * maxTilt * 2);
    sheenX.set(px * 100);
    sheenY.set(py * 100);
  }

  function handlePointerLeave() {
    setActive(false);
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <div style={{ perspective: 1100 }} className="h-full">
      <motion.div
        onPointerMove={handlePointerMove}
        onPointerEnter={(e) => {
          if (e.pointerType === 'mouse') setActive(true);
        }}
        onPointerLeave={handlePointerLeave}
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX: smoothRotateX,
                rotateY: smoothRotateY,
                transformStyle: 'preserve-3d',
              }
        }
        className={`relative h-full will-change-transform ${className}`}
      >
        {children}
        <motion.div
          aria-hidden="true"
          style={{ background: sheenBg }}
          animate={{ opacity: active && !prefersReducedMotion ? 1 : 0 }}
          transition={{ duration: 0.25, ease: [0.4, 0, 0.6, 1] }}
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
        />
      </motion.div>
    </div>
  );
}

interface MagneticCtaProps {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'outline' | 'dark' | 'obsidian' | 'copper';
  className?: string;
  external?: boolean;
}

/**
 * Apple DESIGN.md pill-shaped button (rounded-full, 44px height, 11px 21px padding,
 * 17px label-md typography, <= 0.3s transitions, zero drop shadows).
 */
export function MagneticCta({
  href,
  children,
  variant = 'primary',
  className = '',
  external = false,
}: MagneticCtaProps) {
  const prefersReducedMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 280, damping: 24 });
  const springY = useSpring(y, { stiffness: 280, damping: 24 });

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) / rect.width;
    const dy = (event.clientY - (rect.top + rect.height / 2)) / rect.height;
    x.set(dx * 5);
    y.set(dy * 4);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  const normalizedVariant =
    variant === 'copper'
      ? 'primary'
      : variant === 'obsidian'
        ? 'primary'
        : variant;

  const baseStyles =
    'group relative inline-flex min-h-[44px] items-center justify-center gap-2 overflow-hidden rounded-full px-[21px] py-[11px] text-[17px] leading-[1.47] tracking-[-0.022em] font-normal whitespace-nowrap shrink-0 transition-colors duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2';

  const variantStyles = {
    primary:
      'bg-[#0071E3] text-[#FFFFFF] hover:bg-[#0076DF] focus-visible:ring-offset-[#F5F5F7]',
    dark:
      'bg-[#000000] text-[#FFFFFF] hover:bg-[#1D1D1F] focus-visible:ring-offset-[#F5F5F7]',
    outline:
      'border border-[#0066CC] bg-transparent text-[#0066CC] hover:bg-[#0076DF] hover:border-[#0076DF] hover:text-[#FFFFFF] focus-visible:ring-offset-[#F5F5F7]',
  }[normalizedVariant];

  const innerContent = (
    <>
      <span className="relative z-10">{children}</span>
      <span
        aria-hidden="true"
        className="relative z-10 inline-flex h-4 w-4 overflow-hidden items-center justify-center"
      >
        <ArrowRight className="h-4 w-4 transition-transform duration-200 ease-in-out group-hover:translate-x-5" />
        <ArrowRight className="absolute h-4 w-4 -translate-x-5 transition-transform duration-200 ease-in-out group-hover:translate-x-0" />
      </span>
    </>
  );

  const isHashOrExternal = external || href.startsWith('#') || href.startsWith('http');
  const isMobileFull = className.split(/\s+/).includes('w-full');
  const wrapperWidthClass = isMobileFull
    ? 'flex w-full sm:inline-flex sm:w-auto'
    : 'inline-flex';

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={prefersReducedMotion ? undefined : { x: springX, y: springY }}
      className={wrapperWidthClass}
    >
      {isHashOrExternal ? (
        <a
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          className={`${baseStyles} ${variantStyles} ${className}`}
        >
          {innerContent}
        </a>
      ) : (
        <Link href={href} className={`${baseStyles} ${variantStyles} ${className}`}>
          {innerContent}
        </Link>
      )}
    </motion.div>
  );
}

interface CountUpMetricProps {
  value: string;
  className?: string;
}

/**
 * Smooth tabular-nums metric counter.
 * Renders the full SEO value immediately, then smoothly counts on first scroll into view.
 */
export function CountUpMetric({ value, className = '' }: CountUpMetricProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!isInView || prefersReducedMotion) return;

    const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
    if (!match) return;

    const target = Number.parseFloat(match[1]);
    const decimals = match[1].includes('.') ? match[1].split('.')[1].length : 0;
    const suffix = match[2] ?? '';
    const duration = 900;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      setDisplay(`${current.toFixed(decimals)}${suffix}`);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, prefersReducedMotion, value]);

  return (
    <p ref={ref} className={`tabular-nums ${className}`}>
      {display}
    </p>
  );
}
