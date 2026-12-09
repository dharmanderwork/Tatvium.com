'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { NAV_LINKS, PRODUCTS, SERVICES } from '@/lib/tatvium-data';
import { BrandLogo } from './BrandLogo';

type DropdownKey = 'services' | 'products' | null;

export function SiteHeader() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [hoveredDropdown, setHoveredDropdown] = useState<DropdownKey>(null);
  const [pinnedDropdown, setPinnedDropdown] = useState<DropdownKey>(null);
  const [mobileSubmenu, setMobileSubmenu] = useState<DropdownKey>(null);
  const navRef = useRef<HTMLElement>(null);

  const mobileOpen = openPath === pathname;
  const activeDropdown = hoveredDropdown ?? pinnedDropdown;

  const closeAllDropdowns = () => {
    setHoveredDropdown(null);
    setPinnedDropdown(null);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenPath(null);
        setHoveredDropdown(null);
        setPinnedDropdown(null);
      }
    };
    const onClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setHoveredDropdown(null);
        setPinnedDropdown(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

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

        {/* Zone 2: 5 concise single-line links with dropdowns on Services & Products */}
        <nav
          ref={navRef}
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 lg:gap-9"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === '/'
                ? pathname === '/'
                : pathname.startsWith(link.href);

            const dropdownType = 'hasDropdown' in link ? link.hasDropdown : null;

            if (!dropdownType) {
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeAllDropdowns}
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
            }

            const isDropdownOpen = activeDropdown === dropdownType;

            return (
              <div
                key={link.href}
                className="relative"
                onMouseEnter={() => {
                  setHoveredDropdown(dropdownType);
                  if (pinnedDropdown && pinnedDropdown !== dropdownType) {
                    setPinnedDropdown(null);
                  }
                }}
                onMouseLeave={() => setHoveredDropdown(null)}
              >
                <div className="inline-flex items-center gap-1">
                  <Link
                    href={link.href}
                    onClick={closeAllDropdowns}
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
                  <button
                    type="button"
                    aria-label={`Toggle ${link.label} menu`}
                    aria-expanded={isDropdownOpen}
                    onClick={() => {
                      if (pinnedDropdown === dropdownType) {
                        setPinnedDropdown(null);
                        setHoveredDropdown(null);
                      } else {
                        setPinnedDropdown(dropdownType);
                      }
                    }}
                    className="inline-flex h-6 w-6 items-center justify-center rounded text-[#6B5F52] transition-colors hover:text-[#161310] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A86A3A]"
                  >
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        isDropdownOpen ? 'rotate-180 text-[#A86A3A]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                <AnimatePresence>
                  {isDropdownOpen && (
                    <motion.div
                      data-testid={`nav-dropdown-${dropdownType}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute left-1/2 top-full pt-3 -translate-x-1/2 w-[340px] z-50"
                    >
                      <div className="rounded-xl border border-[#DFCEB5] bg-[#FFFDF8] p-2.5 shadow-[0_22px_50px_-20px_rgba(18,16,14,0.28)]">
                        <div className="space-y-0.5">
                          {dropdownType === 'services'
                            ? SERVICES.map((service) => (
                                <Link
                                  key={service.slug}
                                  href={`/services/${service.slug}`}
                                  onClick={closeAllDropdowns}
                                  className="group flex items-start justify-between gap-3 rounded-lg px-3.5 py-2.5 transition-colors hover:bg-[#FAF3E6]"
                                >
                                  <div>
                                    <p className="text-sm font-semibold text-[#171411] group-hover:text-[#A86A3A] transition-colors">
                                      {service.title}
                                    </p>
                                    <p className="mt-0.5 text-xs text-[#6B5F52] line-clamp-1">
                                      {service.shortDesc}
                                    </p>
                                  </div>
                                  <ArrowRight
                                    className="h-3.5 w-3.5 mt-1 shrink-0 text-[#B8A68F] group-hover:text-[#A86A3A] group-hover:translate-x-0.5 transition-all"
                                    aria-hidden="true"
                                  />
                                </Link>
                              ))
                            : PRODUCTS.map((product) => (
                                <Link
                                  key={product.slug}
                                  href={`/products/${product.slug}`}
                                  onClick={closeAllDropdowns}
                                  className="group flex items-start justify-between gap-3 rounded-lg px-3.5 py-2.5 transition-colors hover:bg-[#FAF3E6]"
                                >
                                  <div>
                                    <p className="text-sm font-semibold text-[#171411] group-hover:text-[#A86A3A] transition-colors">
                                      {product.name}
                                    </p>
                                    <p className="mt-0.5 text-xs text-[#6B5F52] line-clamp-1">
                                      {product.tagline}
                                    </p>
                                  </div>
                                  <ArrowRight
                                    className="h-3.5 w-3.5 mt-1 shrink-0 text-[#B8A68F] group-hover:text-[#A86A3A] group-hover:translate-x-0.5 transition-all"
                                    aria-hidden="true"
                                  />
                                </Link>
                              ))}
                        </div>

                        <div className="mt-2 pt-2 border-t border-[#EFE3D0]">
                          <Link
                            href={link.href}
                            onClick={closeAllDropdowns}
                            className="flex items-center justify-between rounded-lg px-3.5 py-2 text-xs font-semibold text-[#A86A3A] transition-colors hover:bg-[#FAF3E6]"
                          >
                            <span>
                              {dropdownType === 'services'
                                ? 'View All Tatvium Services'
                                : 'Explore All Tatvium Products'}
                            </span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/contact"
            className="hidden md:inline-flex items-center gap-2 rounded-lg bg-[#12100E] px-5 py-2.5 text-sm font-medium text-[#FAF3E6] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#2A241E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A86A3A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF3E6]"
          >
            <span>Let&apos;s Connect</span>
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

      {/* Mobile Navigation Drawer with Services & Products Expanders */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden border-t border-[#E6D9C5] bg-[#FAF3E6] px-5 pb-6 pt-4 shadow-lg max-h-[82vh] overflow-y-auto"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(link.href);
                const dropdownType = 'hasDropdown' in link ? link.hasDropdown : null;

                if (!dropdownType) {
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpenPath(null)}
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
                }

                const expanded = mobileSubmenu === dropdownType;
                return (
                  <div key={link.href} className="rounded-md">
                    <div className="flex items-center justify-between">
                      <Link
                        href={link.href}
                        onClick={() => setOpenPath(null)}
                        className={`flex-1 min-h-[44px] flex items-center rounded-md px-3 py-2 text-base font-medium transition-colors ${
                          isActive
                            ? 'text-[#161310]'
                            : 'text-[#4D4338] hover:text-[#161310]'
                        }`}
                      >
                        {link.label}
                      </Link>
                      <button
                        type="button"
                        aria-label={`Expand ${link.label}`}
                        aria-expanded={expanded}
                        onClick={() =>
                          setMobileSubmenu((prev) =>
                            prev === dropdownType ? null : dropdownType,
                          )
                        }
                        className="inline-flex h-11 w-11 items-center justify-center rounded-md text-[#5A5045] hover:bg-[#F0E3CC]"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            expanded ? 'rotate-180 text-[#A86A3A]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    {expanded && (
                      <div className="ml-3 pl-3 border-l border-[#DECDB4] space-y-1 pb-2">
                        {dropdownType === 'services'
                          ? SERVICES.map((service) => (
                              <Link
                                key={service.slug}
                                href={`/services/${service.slug}`}
                                onClick={() => setOpenPath(null)}
                                className="flex min-h-[40px] items-center rounded-md px-2.5 py-1.5 text-sm text-[#574D42] hover:bg-[#F2E6D0] hover:text-[#171411]"
                              >
                                {service.title}
                              </Link>
                            ))
                          : PRODUCTS.map((product) => (
                              <Link
                                key={product.slug}
                                href={`/products/${product.slug}`}
                                onClick={() => setOpenPath(null)}
                                className="flex min-h-[40px] items-center rounded-md px-2.5 py-1.5 text-sm text-[#574D42] hover:bg-[#F2E6D0] hover:text-[#171411]"
                              >
                                {product.name}
                              </Link>
                            ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            <div className="mt-4 pt-4 border-t border-[#E6D9C5]">
              <Link
                href="/contact"
                onClick={() => setOpenPath(null)}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#12100E] px-5 py-3 text-sm font-medium text-[#FAF3E6] transition-colors hover:bg-[#29231D]"
              >
                <span>Can We Connect? Know More</span>
                <ArrowRight className="h-4 w-4 text-[#C98A55]" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
