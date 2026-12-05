'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { NAV_LINKS } from '@/lib/tatvium-data';
import { BrandLogo } from './BrandLogo';

export function SiteHeader() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const mobileOpen = openPath === pathname;

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenPath(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF3E6]/95 backdrop-blur-md border-b border-[#E6D9C5]">
      <div className="mx-auto flex h-[68px] md:h-[76px] max-w-[1280px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          href="/"
          aria-label="Tatvium Home"
          className="whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A86A3A] rounded-sm"
        >
          <BrandLogo variant="light" size="md" />
        </Link>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 lg:gap-9"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === '/'
                ? pathname === '/'
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A86A3A] rounded-sm ${
                  isActive
                    ? 'text-[#161310]'
                    : 'text-[#5A5045] hover:text-[#161310]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#A86A3A] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/contact"
            className="hidden md:inline-flex items-center gap-2 rounded-lg bg-[#12100E] px-5 py-2.5 text-sm font-medium text-[#FAF3E6] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#2A241E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A86A3A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF3E6]"
          >
            <span>Let&apos;s Talk</span>
            <ArrowRight className="h-4 w-4 text-[#C98A55]" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setOpenPath((prev) => (prev === pathname ? null : pathname))}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-lg border border-[#DECDB4] text-[#161310] transition-colors hover:bg-[#F2E6D0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A86A3A]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden border-t border-[#E6D9C5] bg-[#FAF3E6] px-5 pb-6 pt-4 shadow-lg"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`flex min-h-[44px] items-center justify-between rounded-md px-3 py-2 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[#F0E3CC] text-[#161310]'
                        : 'text-[#4D4338] hover:bg-[#F3E7D3] hover:text-[#161310]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="text-xs font-medium text-[#A86A3A]">Current</span>
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-4 pt-4 border-t border-[#E6D9C5]">
              <Link
                href="/contact"
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#12100E] px-5 py-3 text-sm font-medium text-[#FAF3E6] transition-colors hover:bg-[#29231D]"
              >
                <span>Let&apos;s Talk</span>
                <ArrowRight className="h-4 w-4 text-[#C98A55]" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
