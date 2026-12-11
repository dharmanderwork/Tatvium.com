'use client';

import { useEffect, type ReactNode } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SmoothScrollProviderProps {
  children: ReactNode;
}

/**
 * Global Lenis Inertial Smooth Scroll Provider synchronized frame-by-frame
 * with GSAP ScrollTrigger's ticker.
 *
 * - Automatically respects `prefers-reduced-motion: reduce`.
 * - Smoothly intercepts same-page hash anchors (e.g. `#solution-blueprint`).
 * - Exposes a `tatvium:scroll-top` custom event so buttons like "Back to Top"
 *   glide cleanly via Lenis instead of fighting native scroll.
 */
export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.35,
      autoRaf: false,
    });

    document.documentElement.classList.add('lenis', 'lenis-smooth');

    // Sync Lenis scroll updates straight into GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    // Smoothly handle same-page hash links (#solution-blueprint, etc.)
    const handleAnchorClick = (event: MouseEvent) => {
      const target = (event.target as HTMLElement | null)?.closest('a[href^="#"]');
      if (!target) return;
      const href = target.getAttribute('href');
      if (!href || href.length <= 1) return;
      const dest = document.querySelector(href);
      if (!dest) return;
      event.preventDefault();
      lenis.scrollTo(dest as HTMLElement, { offset: -84, duration: 1.15 });
    };

    const handleScrollTopEvent = () => {
      lenis.scrollTo(0, { duration: 1.25 });
    };

    document.addEventListener('click', handleAnchorClick);
    window.addEventListener('tatvium:scroll-top', handleScrollTopEvent);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      window.removeEventListener('tatvium:scroll-top', handleScrollTopEvent);
      gsap.ticker.remove(onTick);
      lenis.destroy();
      document.documentElement.classList.remove('lenis', 'lenis-smooth');
    };
  }, []);

  return <>{children}</>;
}
