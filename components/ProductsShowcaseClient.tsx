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
      {/* Pill-Shaped Category Filter Control */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-8 border-b border-[#00000029]">
        <div
          role="tablist"
          aria-label="Filter Tatvium products by category"
          className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-[#00000029] bg-[#FFFFFF] p-1.5"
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
                className={`h-[40px] rounded-full px-4 text-[14px] font-semibold tracking-[-0.016em] whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] ${
                  active
                    ? 'bg-[#0071E3] text-[#FFFFFF]'
                    : 'text-[#313131] hover:bg-[#F5F5F7] hover:text-[#1D1D1F]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <p className="text-[14px] text-[#444445] tabular-nums">
          Showing {visibleProducts.length} of {PRODUCTS.length} flagship platforms
        </p>
      </div>

      {/* Product Detail Sections */}
      <div className="mt-10 space-y-12">
        {visibleProducts.map((product, idx) => {
          const isReversed = idx % 2 === 1;
          const productImage = MEDIA_ASSETS.products[product.imageKey];
          const whatsappConnectUrl = buildQuickConnectWhatsAppUrl(product.whatsappInquiryLabel);

          return (
            <article
              key={product.id}
              id={product.slug}
              className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch rounded-3xl border border-[#00000029] bg-[#FFFFFF] p-6 sm:p-8 lg:p-10 transition-colors duration-200 hover:border-[#0071E3]"
            >
              {/* Visual Column */}
              <div
                className={`lg:col-span-5 flex flex-col ${
                  isReversed ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <Link
                  href={`/products/${product.slug}`}
                  className="relative aspect-[4/3] lg:aspect-auto lg:h-full min-h-[260px] w-full overflow-hidden rounded-2xl bg-[#000000] block"
                >
                  <Image
                    src={productImage}
                    alt={`${product.name} interface preview by Tatvium`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    referrerPolicy="no-referrer"
                    className="object-cover transition-transform duration-300 hover:scale-[1.03]"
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
                  <div className="flex flex-wrap items-center gap-2 text-[12px] font-semibold text-[#00224D]">
                    <span>{product.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#444445] font-normal">{product.deploymentTime}</span>
                  </div>

                  <h2 className="mt-2 font-display text-[32px] sm:text-[40px] font-semibold leading-[1.1] text-[#1D1D1F] text-balance">
                    <Link
                      href={`/products/${product.slug}`}
                      className="transition-colors duration-200 hover:text-[#0066CC]"
                    >
                      {product.name}
                    </Link>
                  </h2>

                  <p className="mt-2 font-display text-[21px] font-normal leading-[1.24] tracking-[0.011em] text-[#313131]">
                    {product.tagline}
                  </p>

                  <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.5] text-[#313131]">
                    {product.description}
                  </p>

                  {/* Key Capabilities */}
                  <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {product.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[14px] text-[#1D1D1F]"
                      >
                        <Check
                          className="h-4 w-4 text-[#0071E3] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Core Modules Strip */}
                  <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-[#00000029]">
                    {product.modules.map((mod) => (
                      <div key={mod.title}>
                        <h3 className="text-[14px] font-semibold tracking-[-0.016em] text-[#1D1D1F]">
                          {mod.title}
                        </h3>
                        <p className="mt-1 text-[12px] leading-[1.4] text-[#444445]">
                          {mod.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Product Footer Pill Actions */}
                <div className="mt-8 pt-6 border-t border-[#00000029] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <p className="text-[12px] text-[#444445]">
                    Ideal for: <span className="font-semibold text-[#1D1D1F]">{product.idealFor}</span>
                  </p>

                  <div className="flex flex-wrap items-center gap-3">
                    <Link
                      href={`/products/${product.slug}`}
                      className="inline-flex h-[44px] items-center justify-center gap-2 rounded-full bg-[#0071E3] px-[21px] text-[17px] leading-[1.47] tracking-[-0.022em] font-normal text-[#FFFFFF] whitespace-nowrap transition-colors duration-200 hover:bg-[#0076DF]"
                    >
                      <span>{product.name} Details</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>

                    <a
                      href={whatsappConnectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-[44px] items-center justify-center gap-2 rounded-full border border-[#0066CC] bg-transparent px-[21px] text-[17px] leading-[1.47] tracking-[-0.022em] font-normal text-[#0066CC] whitespace-nowrap transition-colors duration-200 hover:bg-[#0076DF] hover:border-[#0076DF] hover:text-[#FFFFFF]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Book a Live Demo</span>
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
