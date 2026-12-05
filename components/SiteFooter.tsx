import Link from 'next/link';
import {
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { BRAND_INFO, NAV_LINKS, PRODUCTS, SERVICES } from '@/lib/tatvium-data';
import { buildQuickSupportWhatsAppUrl } from '@/lib/tatvium-utils';
import { BrandLogo } from './BrandLogo';

export function SiteFooter() {
  const supportWhatsappUrl = buildQuickSupportWhatsAppUrl();

  return (
    <footer className="bg-[#110F0D] text-[#E6DDD0] border-t border-[#26201B]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              href="/"
              aria-label="Tatvium Home"
              className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C98A55] rounded-sm"
            >
              <BrandLogo variant="dark" size="lg" />
            </Link>
            <p className="text-sm leading-relaxed text-[#B5A99A] max-w-xs">
              {BRAND_INFO.tagline}. Precision software engineering, custom digital
              platforms, and turnkey business products from tatvium.com.
            </p>

            {/* Social Media Links */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Tatvium on Instagram @tatvium.com"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#2F2720] text-[#D8B088] transition-all duration-200 hover:border-[#C98A55] hover:bg-[#1E1915] hover:text-[#FAF3E6]"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={supportWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Tatvium Support on WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#2F2720] text-[#D8B088] transition-all duration-200 hover:border-[#C98A55] hover:bg-[#1E1915] hover:text-[#FAF3E6]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={BRAND_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Connect with Tatvium on LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#2F2720] text-[#D8B088] transition-all duration-200 hover:border-[#C98A55] hover:bg-[#1E1915] hover:text-[#FAF3E6]"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${BRAND_INFO.email}`}
                aria-label="Email Tatvium"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#2F2720] text-[#D8B088] transition-all duration-200 hover:border-[#C98A55] hover:bg-[#1E1915] hover:text-[#FAF3E6]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h2 className="text-sm font-semibold tracking-wide text-[#FAF3E6] mb-4">
              Quick Links
            </h2>
            <ul className="space-y-2.5 text-sm text-[#B5A99A]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-[#C98A55]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services & Products */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold tracking-wide text-[#FAF3E6] mb-4">
              Services &amp; Products
            </h2>
            <ul className="space-y-2.5 text-sm text-[#B5A99A]">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="transition-colors hover:text-[#C98A55]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
              {PRODUCTS.map((product) => (
                <li key={product.id}>
                  <Link
                    href={`/products#${product.slug}`}
                    className="transition-colors hover:text-[#C98A55]"
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold tracking-wide text-[#FAF3E6] mb-4">
              Get in Touch
            </h2>
            <ul className="space-y-3 text-sm text-[#B5A99A]">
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
                  href={supportWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#FAF3E6]"
                >
                  <MessageCircle className="h-4 w-4 text-[#C98A55] shrink-0" aria-hidden="true" />
                  <span>WhatsApp Customer Support</span>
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
                  <Instagram className="h-4 w-4 text-[#C98A55] shrink-0" aria-hidden="true" />
                  <span>Instagram {BRAND_INFO.instagramHandle}</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5 text-[#9C9081]">
                <MapPin className="h-4 w-4 text-[#C98A55] shrink-0" aria-hidden="true" />
                <span>{BRAND_INFO.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#241E19] flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-[#8E8375]">
          <p>&copy; 2026 {BRAND_INFO.legalName}. All rights reserved.</p>
          <p>{BRAND_INFO.domain} · Engineered for speed, clarity, and growth.</p>
        </div>
      </div>
    </footer>
  );
}
