'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  MessageSquare,
  MessageCircle,
  ShieldCheck,
  CheckCircle2,
  Truck,
  Package,
  PhoneCall,
} from 'lucide-react';
import { QuoteModal } from '@/components/QuoteModal';
import { ProductCard, ProductCardData } from '@/components/ProductCard';
import { BulkOrderFlow } from '@/components/BulkOrderFlow';
import { getWhatsAppUrl } from '@/lib/brand';
import { initialProducts } from '@/lib/data/initialData';

export default function HomePage() {
  const [isBulkModalOpen, setIsBulkModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState('');
  const [products, setProducts] = useState<ProductCardData[]>(initialProducts);
  const [loadingProducts, setLoadingProducts] = useState(true);

  useEffect(() => {
    async function loadHomepageData() {
      setLoadingProducts(true);
      try {
        const prodRes = await fetch('/api/products?limit=100', { cache: 'no-store' });
        const prodData = await prodRes.json();
        if (prodData.success && Array.isArray(prodData.products) && prodData.products.length > 0) {
          setProducts(prodData.products);
        }
      } catch {
        // Keep initialProducts fallback if DB is offline
      } finally {
        setLoadingProducts(false);
      }
    }
    loadHomepageData();
  }, []);

  const openBulkEnquiryFor = (productName: string) => {
    setSelectedProduct(productName);
    setIsBulkModalOpen(true);
  };

  return (
    <div className="flex flex-col bg-white text-slate-900">
      {/* 1. SUNLIT PRODUCT SHOWCASE HERO SECTION */}
      <section className="relative bg-white border-b border-slate-200/80">
        <div className="relative min-h-[500px] sm:min-h-[560px] lg:min-h-[620px] flex items-center overflow-hidden bg-[#EAF3FF]">
          {/* Full-Bleed Sunlit Outdoor Showcase Photo (Machinery, Table & Rack Fully Visible) */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/Blue Agricultural Machine in Sunny Fields.png"
              alt="ZHI DIMENSION blue agricultural machine, stainless workbench, and heavy-duty shelving rack"
              fill
              priority
              className="object-cover object-[70%_54%] sm:object-[72%_52%] lg:object-[75%_50%]"
            />
            {/* Soft Frosted Readability Mist on Left (Keeps Natural Blue Sky & Horizon Visible) */}
            <div
              className="absolute inset-0 backdrop-blur-[1.5px]"
              style={{
                maskImage: 'linear-gradient(to right, black 0%, black 20%, transparent 42%)',
                WebkitMaskImage: 'linear-gradient(to right, black 0%, black 20%, transparent 42%)',
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(to right, rgba(244,249,255,0.85) 0%, rgba(255,255,255,0.78) 22%, rgba(255,255,255,0.45) 36%, rgba(255,255,255,0.1) 48%, rgba(255,255,255,0) 60%)',
              }}
            />
          </div>

          <div className="relative z-10 max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16 lg:py-20 w-full">
            <div className="max-w-lg lg:max-w-xl space-y-4 sm:space-y-5">
              {/* Primary Display Headline */}
              <h1 className="text-[34px] sm:text-[46px] lg:text-[54px] font-extrabold tracking-tight leading-[1.08] text-[#0B1E46]">
                MADE FOR <span className="text-[#0052CC]">ZHI DIMENSION</span>
              </h1>

              {/* Subtitle */}
              <p className="text-sm sm:text-base lg:text-[17px] text-slate-700 font-medium leading-relaxed max-w-md">
                Thoughtfully manufactured products for agriculture, home, and industrial use.
              </p>

              {/* Action Buttons: Blue Solid + White Outlined WhatsApp Quote */}
              <div className="pt-1 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                <Link
                  href="/products"
                  className="w-full sm:w-auto px-6 py-3 bg-[#0052CC] hover:bg-[#0044B8] text-white text-sm font-bold rounded-lg shadow-md shadow-blue-700/20 transition-colors inline-flex items-center justify-center gap-2"
                >
                  <span>Explore Our Products</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>

                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-6 py-3 bg-white hover:bg-slate-50 text-[#0B1E46] border border-slate-300/90 text-sm font-bold rounded-lg shadow-xs transition-colors inline-flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 text-[#16A34A] shrink-0" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>

              {/* Bottom 3 Trust Highlights */}
              <div className="pt-3 flex flex-wrap items-center gap-y-3 gap-x-5 sm:gap-x-0">
                <div className="flex items-center gap-2.5 sm:pr-5 sm:mr-5 sm:border-r sm:border-slate-300/80">
                  <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 text-[#0052CC] shrink-0 stroke-[1.8]" />
                  <div className="text-[11px] sm:text-xs font-bold text-[#0F172A] leading-tight">
                    <div>Quality</div>
                    <div>Manufacturing</div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 sm:pr-5 sm:mr-5 sm:border-r sm:border-slate-300/80">
                  <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 text-[#0052CC] shrink-0 stroke-[1.8]" />
                  <div className="text-[11px] sm:text-xs font-bold text-[#0F172A] leading-tight">
                    <div>Long-Lasting</div>
                    <div>Performance</div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <Truck className="w-5 h-5 sm:w-6 sm:h-6 text-[#0052CC] shrink-0 stroke-[1.8]" />
                  <div className="text-[11px] sm:text-xs font-bold text-[#0F172A] leading-tight">
                    <div>Bulk Orders</div>
                    <div>Welcome</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. KEY HIGHLIGHTS / STATS STRIP */}
      <section className="bg-[#F8FAFC] py-8 sm:py-10 border-b border-slate-200/80">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-center">
            {[
              { value: `${products.length}+`, label: 'Manufactured Products' },
              { value: '5', label: 'Product Lines' },
              { value: '100%', label: 'Direct Manufacturer' },
              { value: 'Pan India', label: 'Bulk Order Supply' },
            ].map((stat) => (
              <div key={stat.label} className="space-y-1">
                <div className="text-[28px] sm:text-4xl lg:text-[42px] font-extrabold text-[#F97316] tracking-tight leading-none whitespace-nowrap">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm font-medium text-slate-700 pt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. APPROVED PRODUCT CATALOGUE SHOWCASE (WITHOUT CATEGORY PILLS) */}
      <section className="bg-white py-12 sm:py-16 border-b border-slate-200">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B1320] tracking-tight">
                ZHI DIMENSION Product Range
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-1.5 font-medium">
                Thoughtfully manufactured products for agriculture, home &amp; residential, and industrial use.
              </p>
            </div>
            <Link
              href="/products"
              className="text-sm font-bold text-[#0052CC] hover:text-[#003D99] inline-flex items-center gap-1.5 shrink-0 group"
            >
              <span>View All Products</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          {loadingProducts ? (
            <div className="py-16 text-center text-sm font-semibold text-slate-500">
              Loading approved ZHI DIMENSION products...
            </div>
          ) : products.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.slice(0, 6).map((product) => (
                  <ProductCard
                    key={product.slug}
                    product={product}
                    onBulkEnquiry={openBulkEnquiryFor}
                  />
                ))}
              </div>

              {products.length > 6 && (
                <div className="mt-10 text-center">
                  <Link
                    href="/products"
                    className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#0052CC] hover:bg-[#003D99] text-white text-sm font-bold rounded-lg shadow-sm transition-colors"
                  >
                    <span>View Full Product Catalogue ({products.length} Products)</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              )}
            </>
          ) : (
            <div className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 sm:p-7 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
              <div className="flex items-start gap-4 max-w-2xl">
                <div className="w-11 h-11 rounded-xl bg-[#EFF6FF] text-[#0052CC] flex items-center justify-center shrink-0">
                  <Package className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#0B1320]">
                    Direct Manufacturer Bulk Catalogue
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                    Approved ZHI DIMENSION product listings and photographs are managed directly by our product team. Connect on WhatsApp for our latest verified catalogue and bulk order details.
                  </p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 shrink-0 w-full lg:w-auto">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto justify-center px-5 py-2.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs sm:text-sm font-bold rounded-xl inline-flex items-center gap-2 transition-colors"
                >
                  <MessageSquare className="w-4 h-4 fill-current shrink-0" />
                  <span>Request Catalogue on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => openBulkEnquiryFor('Product Range')}
                  className="w-full sm:w-auto px-5 py-2.5 bg-[#0052CC] hover:bg-[#003D99] text-white text-xs sm:text-sm font-bold rounded-xl transition-colors cursor-pointer text-center"
                >
                  Enquire for Bulk Orders
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. BULK ORDER CUSTOMER JOURNEY */}
      <section className="bg-[#F8FAFC] py-12 sm:py-16 border-b border-slate-200">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1320]">
              How Bulk Orders Work
            </h2>
            <p className="text-sm text-slate-600 mt-1.5 font-medium">
              From product discovery to confirmed bulk dispatch via direct WhatsApp communication.
            </p>
          </div>

          <BulkOrderFlow />
        </div>
      </section>

      {/* 4. ABOUT ZHI DIMENSION SECTION */}
      <section className="bg-white py-12 sm:py-16 border-b border-slate-200">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1320] leading-tight">
                Practical Products. Powerful Solutions.
              </h2>
              <div className="space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                <p>
                  ZHI DIMENSION is focused on developing and manufacturing practical products that bring value to everyday life and industrial operations.
                </p>
                <p>
                  With a commitment to product quality, engineering and continuous improvement, we aim to create reliable solutions for agriculture, residential and commercial applications.
                </p>
                <p className="font-semibold text-[#0B1320]">
                  Our focus is simple: manufacture useful products, maintain quality and deliver value to our customers.
                </p>
              </div>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#0052CC] hover:text-[#003D99]"
                >
                  <span>Read More About ZHI DIMENSION</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-3">
              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 flex items-start gap-3.5">
                <ShieldCheck className="w-5 h-5 text-[#0052CC] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-[#0B1320]">Designed to Perform. Built to Last.</h3>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                    Every product is developed under the ZHI DIMENSION brand with practical engineering and quality control.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 flex items-start gap-3.5">
                <CheckCircle2 className="w-5 h-5 text-[#0052CC] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-[#0B1320]">Direct Bulk Supply</h3>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                    Streamlined bulk order fulfilment directly from ZHI DIMENSION to businesses, distributors, and buyers.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 flex items-start gap-3.5">
                <PhoneCall className="w-5 h-5 text-[#F97316] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-[#0B1320]">Direct Customer Relationships</h3>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                    Fast, responsive sales discussions on WhatsApp without complicated checkout flows.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <QuoteModal
        isOpen={isBulkModalOpen}
        onClose={() => setIsBulkModalOpen(false)}
        defaultProduct={selectedProduct}
      />
    </div>
  );
}
