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
    <header className="sticky top-0 z-40 w-full bg-[#F5F5F7] border-b border-[#00000029]">
      <div className="mx-auto flex h-[64px] md:h-[68px] max-w-[1280px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Brand Lockup */}
        <Link
          href="/"
          aria-label="Tatvium Home"
          className="whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] rounded-full"
        >
          <BrandLogo variant="light" size="md" />
        </Link>

        {/* Zone 2: Primary Single-Line Navigation with Flat Tonal Dropdowns */}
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
                  className={`relative py-1 text-[14px] font-medium tracking-[-0.016em] whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] rounded-sm ${
                    isActive
                      ? 'text-[#1D1D1F] font-semibold'
                      : 'text-[#000000B8] hover:text-[#1D1D1F]'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#0071E3] transition-transform duration-200 origin-left ${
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
                    className={`relative py-1 text-[14px] font-medium tracking-[-0.016em] whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] rounded-sm ${
                      isActive
                        ? 'text-[#1D1D1F] font-semibold'
                        : 'text-[#000000B8] hover:text-[#1D1D1F]'
                    }`}
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#0071E3] transition-transform duration-200 origin-left ${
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
                    className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[#444445] transition-colors duration-200 hover:bg-[#0000000F] hover:text-[#1D1D1F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]"
                  >
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        isDropdownOpen ? 'rotate-180 text-[#0066CC]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                <AnimatePresence>
                  {isDropdownOpen && (
                    <motion.div
                      data-testid={`nav-dropdown-${dropdownType}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.2, ease: [0.4, 0, 0.6, 1] }}
                      className="absolute left-1/2 top-full pt-3 -translate-x-1/2 w-[348px] z-50"
                    >
                      <div className="rounded-2xl border border-[#00000029] bg-[#FFFFFF] p-2.5">
                        <div className="space-y-0.5">
                          {dropdownType === 'services'
                            ? SERVICES.map((service) => (
                                <Link
                                  key={service.slug}
                                  href={`/services/${service.slug}`}
                                  onClick={closeAllDropdowns}
                                  className="group flex items-start justify-between gap-3 rounded-xl px-3.5 py-2.5 transition-colors duration-200 hover:bg-[#F5F5F7]"
                                >
                                  <div>
                                    <p className="text-[14px] font-semibold tracking-[-0.016em] text-[#1D1D1F] group-hover:text-[#0066CC] transition-colors duration-200">
                                      {service.title}
                                    </p>
                                    <p className="mt-0.5 text-[12px] leading-[1.33] tracking-[-0.01em] text-[#444445] line-clamp-1">
                                      {service.shortDesc}
                                    </p>
                                  </div>
                                  <ArrowRight
                                    className="h-3.5 w-3.5 mt-1 shrink-0 text-[#444445] group-hover:text-[#0066CC] group-hover:translate-x-0.5 transition-all duration-200"
                                    aria-hidden="true"
                                  />
                                </Link>
                              ))
                            : PRODUCTS.map((product) => (
                                <Link
                                  key={product.slug}
                                  href={`/products/${product.slug}`}
                                  onClick={closeAllDropdowns}
                                  className="group flex items-start justify-between gap-3 rounded-xl px-3.5 py-2.5 transition-colors duration-200 hover:bg-[#F5F5F7]"
                                >
                                  <div>
                                    <p className="text-[14px] font-semibold tracking-[-0.016em] text-[#1D1D1F] group-hover:text-[#0066CC] transition-colors duration-200">
                                      {product.name}
                                    </p>
                                    <p className="mt-0.5 text-[12px] leading-[1.33] tracking-[-0.01em] text-[#444445] line-clamp-1">
                                      {product.tagline}
                                    </p>
                                  </div>
                                  <ArrowRight
                                    className="h-3.5 w-3.5 mt-1 shrink-0 text-[#444445] group-hover:text-[#0066CC] group-hover:translate-x-0.5 transition-all duration-200"
                                    aria-hidden="true"
                                  />
                                </Link>
                              ))}
                        </div>

                        <div className="mt-2 pt-2 border-t border-[#00000029]">
                          <Link
                            href={link.href}
                            onClick={closeAllDropdowns}
                            className="flex items-center justify-between rounded-xl px-3.5 py-2 text-[12px] font-semibold text-[#0066CC] transition-colors duration-200 hover:bg-[#F5F5F7]"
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

        {/* Zone 3: Pill Primary CTA + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/contact"
            className="hidden md:inline-flex h-[40px] items-center gap-2 rounded-full bg-[#0071E3] px-[21px] text-[14px] font-medium tracking-[-0.016em] text-[#FFFFFF] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#0076DF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F5F7]"
          >
            <span>Let&apos;s Connect</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setOpenPath((prev) => (prev === pathname ? null : pathname))}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-full border border-[#00000029] bg-[#FFFFFF] text-[#1D1D1F] transition-colors duration-200 hover:bg-[#F5F5F7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.4, 0, 0.6, 1] }}
            className="md:hidden border-t border-[#00000029] bg-[#FFFFFF] px-5 pb-6 pt-4 max-h-[82vh] overflow-y-auto"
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
                      className={`flex min-h-[44px] items-center justify-between rounded-full px-4 py-2 text-[17px] tracking-[-0.022em] transition-colors duration-200 ${
                        isActive
                          ? 'bg-[#F5F5F7] text-[#1D1D1F] font-semibold'
                          : 'text-[#313131] hover:bg-[#F5F5F7] hover:text-[#1D1D1F]'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span className="text-[12px] font-semibold text-[#0066CC]">Current</span>
                      )}
                    </Link>
                  );
                }

                const expanded = mobileSubmenu === dropdownType;
                return (
                  <div key={link.href}>
                    <div className="flex items-center justify-between">
                      <Link
                        href={link.href}
                        onClick={() => setOpenPath(null)}
                        className={`flex-1 min-h-[44px] flex items-center rounded-full px-4 py-2 text-[17px] tracking-[-0.022em] transition-colors duration-200 ${
                          isActive
                            ? 'text-[#1D1D1F] font-semibold'
                            : 'text-[#313131] hover:text-[#1D1D1F]'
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
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#313131] hover:bg-[#F5F5F7]"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            expanded ? 'rotate-180 text-[#0066CC]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    {expanded && (
                      <div className="ml-4 pl-3 border-l border-[#00000029] space-y-1 pb-2">
                        {dropdownType === 'services'
                          ? SERVICES.map((service) => (
                              <Link
                                key={service.slug}
                                href={`/services/${service.slug}`}
                                onClick={() => setOpenPath(null)}
                                className="flex min-h-[40px] items-center rounded-full px-3 py-1.5 text-[14px] text-[#313131] hover:bg-[#F5F5F7] hover:text-[#0066CC]"
                              >
                                {service.title}
                              </Link>
                            ))
                          : PRODUCTS.map((product) => (
                              <Link
                                key={product.slug}
                                href={`/products/${product.slug}`}
                                onClick={() => setOpenPath(null)}
                                className="flex min-h-[40px] items-center rounded-full px-3 py-1.5 text-[14px] text-[#313131] hover:bg-[#F5F5F7] hover:text-[#0066CC]"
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

            <div className="mt-4 pt-4 border-t border-[#00000029]">
              <Link
                href="/contact"
                onClick={() => setOpenPath(null)}
                className="flex h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#0071E3] px-[21px] text-[17px] tracking-[-0.022em] text-[#FFFFFF] transition-colors duration-200 hover:bg-[#0076DF]"
              >
                <span>Can We Connect? Know More</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
