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
 * Ultra-subtle 2px burnished copper reading progress beam.
 * Uses compositor-only scaleX with zero layout impact or sticky height cost.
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
      className="pointer-events-none fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#A86A3A] via-[#D89B67] to-[#A86A3A]"
    />
  );
}

interface SpotlightSurfaceProps {
  children: ReactNode;
  className?: string;
  tone?: 'dark' | 'light';
}

/**
 * 21st.dev / ReactBits-inspired cursor-tracking spotlight container.
 * Updates radial gradient via MotionValues with zero React re-renders.
 */
export function SpotlightSurface({
  children,
  className = '',
  tone = 'dark',
}: SpotlightSurfaceProps) {
  const prefersReducedMotion = useReducedMotion();
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);
  const [hovered, setHovered] = useState(false);

  const glowColor =
    tone === 'dark' ? 'rgba(201, 138, 85, 0.16)' : 'rgba(168, 106, 58, 0.11)';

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
        transition={{ duration: 0.25 }}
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
 * ThreeUI / Amicro-inspired interactive 3D perspective card with subtle
 * copper specular sheen. Active only for mouse pointers; smooth on mobile touch.
 */
export function TiltCard3D({
  children,
  className = '',
  maxTilt = 4.5,
}: TiltCard3DProps) {
  const prefersReducedMotion = useReducedMotion();
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(50);
  const [active, setActive] = useState(false);

  const smoothRotateX = useSpring(rotateX, { stiffness: 220, damping: 24 });
  const smoothRotateY = useSpring(rotateY, { stiffness: 220, damping: 24 });
  const sheenBg = useMotionTemplate`radial-gradient(320px circle at ${sheenX}% ${sheenY}%, rgba(250, 243, 230, 0.18), transparent 68%)`;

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
          transition={{ duration: 0.25 }}
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
        />
      </motion.div>
    </div>
  );
}

interface MagneticCtaProps {
  href: string;
  children: ReactNode;
  variant?: 'obsidian' | 'copper' | 'outline';
  className?: string;
  external?: boolean;
}

/**
 * CTA Gallery + Amicro-inspired primary button with gentle magnetic pull,
 * subtle copper light sweep, and dual-arrow kinetic hover swap.
 */
export function MagneticCta({
  href,
  children,
  variant = 'obsidian',
  className = '',
  external = false,
}: MagneticCtaProps) {
  const prefersReducedMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20 });
  const springY = useSpring(y, { stiffness: 260, damping: 20 });

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) / rect.width;
    const dy = (event.clientY - (rect.top + rect.height / 2)) / rect.height;
    x.set(dx * 8);
    y.set(dy * 6);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  const baseStyles =
    'group relative inline-flex min-h-[48px] items-center justify-center gap-2.5 overflow-hidden rounded-lg px-6 py-3 text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A86A3A] focus-visible:ring-offset-2';

  const variantStyles = {
    obsidian:
      'bg-[#12100E] text-[#FAF3E6] hover:bg-[#1E1A16] focus-visible:ring-offset-[#FAF3E6] shadow-[0_10px_28px_-14px_rgba(18,16,14,0.55)]',
    copper:
      'bg-[#C98A55] text-[#12100E] font-semibold hover:bg-[#D89B67] focus-visible:ring-offset-[#12100E] shadow-[0_12px_28px_-14px_rgba(201,138,85,0.55)]',
    outline:
      'border border-[#B98659] bg-[#FFFDF8]/70 text-[#171411] hover:bg-[#F2E6D0] hover:border-[#A86A3A] focus-visible:ring-offset-[#FAF3E6]',
  }[variant];

  const arrowColor =
    variant === 'obsidian'
      ? 'text-[#C98A55]'
      : variant === 'copper'
        ? 'text-[#12100E]'
        : 'text-[#A86A3A]';

  const innerContent = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
      />
      <span className="relative z-10">{children}</span>
      <span
        aria-hidden="true"
        className={`relative z-10 inline-flex h-4 w-4 overflow-hidden items-center justify-center ${arrowColor}`}
      >
        <ArrowRight className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-5" />
        <ArrowRight className="absolute h-4 w-4 -translate-x-5 transition-transform duration-200 ease-out group-hover:translate-x-0" />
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
 * ReactBits-inspired smooth tabular-nums metric counter.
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
    const duration = 950;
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
