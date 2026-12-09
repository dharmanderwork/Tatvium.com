'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { PRODUCTS, type ProductCategory } from '@/lib/tatvium-data';
import {
  buildQuickConnectWhatsAppUrl,
  filterProductsByCategory,
} from '@/lib/tatvium-utils';
import { MEDIA_ASSETS } from './MediaRegistry';

const CATEGORY_TABS: { value: ProductCategory; label: string }[] = [
  { value: 'all', label: 'All Products' },
  { value: 'hospitality', label: 'Restaurant Management' },
  { value: 'commerce', label: 'Custom E-Commerce' },
  { value: 'fitness', label: 'Gym Management' },
];

export function ProductsShowcaseClient() {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('all');
  const visibleProducts = filterProductsByCategory(PRODUCTS, selectedCategory);

  return (
    <div>
      {/* Interactive Category Filter Control */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-8 border-b border-[#E3D3BA]">
        <div
          role="tablist"
          aria-label="Filter Tatvium products by category"
          className="inline-flex flex-wrap items-center gap-1.5 rounded-xl bg-[#EFE2CC] p-1.5"
        >
          {CATEGORY_TABS.map((tab) => {
            const active = selectedCategory === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(tab.value)}
                className={`min-h-[40px] rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A86A3A] ${
                  active
                    ? 'bg-[#12100E] text-[#FAF3E6] shadow-sm'
                    : 'text-[#52483E] hover:text-[#171411]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <p className="text-sm text-[#6B5F52] tabular-nums">
          Showing {visibleProducts.length} of {PRODUCTS.length} flagship platforms
        </p>
      </div>

      {/* Product Detail Sections */}
      <div className="mt-10 space-y-16">
        {visibleProducts.map((product, idx) => {
          const isReversed = idx % 2 === 1;
          const productImage = MEDIA_ASSETS.products[product.imageKey];
          const whatsappConnectUrl = buildQuickConnectWhatsAppUrl(product.whatsappInquiryLabel);

          return (
            <article
              key={product.id}
              id={product.slug}
              className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch rounded-2xl border border-[#E2D2B9] bg-[#FFFDF8] p-6 sm:p-8 lg:p-10 transition-colors hover:border-[#C98A55]/70"
            >
              {/* Visual Column */}
              <div
                className={`lg:col-span-5 flex flex-col ${
                  isReversed ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <Link
                  href={`/products/${product.slug}`}
                  className="relative aspect-[4/3] lg:aspect-auto lg:h-full min-h-[260px] w-full overflow-hidden rounded-xl bg-[#1A1714] block"
                >
                  <Image
                    src={productImage}
                    alt={`${product.name} interface preview by Tatvium`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    referrerPolicy="no-referrer"
                    className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                </Link>
              </div>

              {/* Details Column */}
              <div
                className={`lg:col-span-7 flex flex-col justify-between ${
                  isReversed ? 'lg:order-1' : 'lg:order-2'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#9A5E31]">
                    <span>{product.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#6B5F52]">{product.deploymentTime}</span>
                  </div>

                  <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#171411] text-balance">
                    <Link
                      href={`/products/${product.slug}`}
                      className="transition-colors hover:text-[#A86A3A]"
                    >
                      {product.name}
                    </Link>
                  </h2>

                  <p className="mt-2 text-base font-medium text-[#4A4137]">
                    {product.tagline}
                  </p>

                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#574D42]">
                    {product.description}
                  </p>

                  {/* Key Capabilities */}
                  <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {product.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#2A241E]"
                      >
                        <Check
                          className="h-4 w-4 text-[#A86A3A] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Core Modules Strip */}
                  <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-[#EFE3D0]">
                    {product.modules.map((mod) => (
                      <div key={mod.title}>
                        <h3 className="text-sm font-semibold text-[#171411]">{mod.title}</h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#64594D]">
                          {mod.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Product Footer Actions */}
                <div className="mt-8 pt-6 border-t border-[#EFE3D0] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <p className="text-xs text-[#6B5F52]">
                    Ideal for: <span className="font-medium text-[#2A241E]">{product.idealFor}</span>
                  </p>

                  <div className="flex flex-wrap items-center gap-3">
                    <Link
                      href={`/products/${product.slug}`}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#12100E] px-5 py-2.5 text-sm font-medium text-[#FAF3E6] whitespace-nowrap transition-colors hover:bg-[#29231D]"
                    >
                      <span>Explore Full Page</span>
                      <ArrowRight className="h-4 w-4 text-[#C98A55]" aria-hidden="true" />
                    </Link>

                    <a
                      href={whatsappConnectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[#D4C0A4] px-4 py-2.5 text-sm font-medium text-[#171411] whitespace-nowrap transition-colors hover:bg-[#F3E7D3]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#A86A3A]" aria-hidden="true" />
                      <span>Connect to Know More</span>
                    </a>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
