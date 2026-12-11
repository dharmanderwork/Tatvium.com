'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * GSAP + ScrollTrigger Choreography Layer for the Tatvium Home Page.
 *
 * Uses compositor-only transforms (`y`, `scale`, `clipPath`) and scrubbed parallax
 * while never hiding SEO text at opacity 0 on load. Automatically reverts all
 * ScrollTriggers cleanly on unmount and honors `prefers-reduced-motion`.
 */
export function HomeGsapOrchestrator() {
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // 1. Trust Authority Strip subtle parallax glide
      const trustStrip = document.querySelector('[data-gsap="trust-strip"]');
      if (trustStrip) {
        gsap.fromTo(
          trustStrip,
          { y: 18 },
          {
            y: 0,
            ease: 'power3.out',
            duration: 0.75,
            scrollTrigger: {
              trigger: trustStrip,
              start: 'top 92%',
              toggleActions: 'play none none reverse',
            },
          },
        );
      }

      // 2. Services Asymmetric Bento — Staggered architectural elevation on scroll
      const serviceCards = gsap.utils.toArray<HTMLElement>('[data-gsap="service-card"]');
      if (serviceCards.length > 0) {
        gsap.fromTo(
          serviceCards,
          { y: 34, scale: 0.98 },
          {
            y: 0,
            scale: 1,
            duration: 0.75,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: serviceCards[0],
              start: 'top 86%',
              toggleActions: 'play none none reverse',
            },
          },
        );
      }

      // 3. Executive About Commitments — Sequential architectural lift
      const aboutRows = gsap.utils.toArray<HTMLElement>('[data-gsap="about-row"]');
      if (aboutRows.length > 0) {
        gsap.fromTo(
          aboutRows,
          { y: 24 },
          {
            y: 0,
            duration: 0.65,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: aboutRows[0],
              start: 'top 88%',
              toggleActions: 'play none none reverse',
            },
          },
        );
      }

      // 4. Flagship Products — Live scroll-scrubbed editorial stagger depth (desktop only)
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        const productCards = gsap.utils.toArray<HTMLElement>('[data-gsap="product-card"]');
        productCards.forEach((card, index) => {
          const offset = index === 1 ? -22 : 18;
          gsap.fromTo(
            card,
            { y: offset },
            {
              y: -offset * 0.45,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.8,
              },
            },
          );
        });
      });

      // 5. Why Tatvium Pillars — Crisp staggered entrance
      const pillarCards = gsap.utils.toArray<HTMLElement>('[data-gsap="pillar-card"]');
      if (pillarCards.length > 0) {
        gsap.fromTo(
          pillarCards,
          { y: 28, scale: 0.985 },
          {
            y: 0,
            scale: 1,
            duration: 0.7,
            stagger: 0.075,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: pillarCards[0],
              start: 'top 88%',
              toggleActions: 'play none none reverse',
            },
          },
        );
      }

      // 6. Closing CTA Waves Backdrop — Continuous scrubbed vertical parallax into the Liquid Footer
      const ctaBackdrop = document.querySelector('[data-gsap="cta-backdrop"]');
      if (ctaBackdrop) {
        gsap.fromTo(
          ctaBackdrop,
          { yPercent: -10, scale: 1.08 },
          {
            yPercent: 10,
            scale: 1.02,
            ease: 'none',
            scrollTrigger: {
              trigger: ctaBackdrop.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.65,
            },
          },
        );
      }
    });

    return () => {
      ctx.revert();
    };
  }, []);

  return null;
}
