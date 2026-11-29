'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Truck,
  Package,
  PhoneCall,
  Settings,
  Layers,
  Factory,
  Leaf,
  Home,
  Building2,
  Award,
  Users,
} from 'lucide-react';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import { QuoteModal } from '@/components/QuoteModal';
import { ProductCard, ProductCardData } from '@/components/ProductCard';
import { BulkOrderFlow } from '@/components/BulkOrderFlow';
import { getWhatsAppUrl } from '@/lib/brand';
import { initialCategories, initialProducts } from '@/lib/data/initialData';

interface CategoryItem {
  _id?: string;
  name: string;
  slug: string;
  image?: string;
}

function getCategoryStyle(name: string) {
  const lower = name.toLowerCase();
  if (lower.includes('agri') || lower.includes('farm')) {
    return {
      Icon: Leaf,
      iconBg: 'bg-[#16A34A]',
      gradient: 'from-[#062E14]/95 via-[#062E14]/55 to-transparent',
      fallbackImage: 'https://res.cloudinary.com/dsqtpwbdt/image/upload/v1795886086/zhi-dimension/cat-agriculture.jpg',
    };
  }
  if (lower.includes('home') || lower.includes('residen')) {
    return {
      Icon: Home,
      iconBg: 'bg-[#0052CC]',
      gradient: 'from-[#061838]/95 via-[#061838]/55 to-transparent',
      fallbackImage: 'https://res.cloudinary.com/dsqtpwbdt/image/upload/v1795886087/zhi-dimension/cat-home.jpg',
    };
  }
  return {
    Icon: Building2,
    iconBg: 'bg-[#0052CC]',
    gradient: 'from-[#061838]/95 via-[#061838]/55 to-transparent',
    fallbackImage: 'https://res.cloudinary.com/dsqtpwbdt/image/upload/v1795886088/zhi-dimension/cat-industrial.jpg',
  };
}

export default function HomePage() {
  const [isBulkModalOpen, setIsBulkModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState('');
  const [categories, setCategories] = useState<CategoryItem[]>(initialCategories);
  const [products, setProducts] = useState<ProductCardData[]>(initialProducts);
  const [loadingProducts, setLoadingProducts] = useState(true);

  useEffect(() => {
    async function loadHomepageData() {
      setLoadingProducts(true);
      try {
        const [catRes, prodRes] = await Promise.all([
          fetch('/api/categories?activeOnly=true', { cache: 'no-store' }),
          fetch('/api/products?limit=100', { cache: 'no-store' }),
        ]);
        const [catData, prodData] = await Promise.all([catRes.json(), prodRes.json()]);
        if (catData.success && Array.isArray(catData.categories) && catData.categories.length > 0) {
          setCategories(catData.categories);
        }
        if (prodData.success && Array.isArray(prodData.products) && prodData.products.length > 0) {
          setProducts(prodData.products);
        }
      } catch {
        // Keep initialCategories / initialProducts fallback if DB is offline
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
        <div className="relative sm:min-h-[560px] lg:min-h-[620px] flex flex-col sm:flex-row sm:items-center overflow-hidden bg-gradient-to-b from-[#EAF3FF] via-[#F4F9FF] to-white sm:bg-[#EAF3FF]">
          {/* Desktop / Tablet Full-Bleed Sunlit Outdoor Showcase Photo */}
          <div className="hidden sm:block absolute inset-0 z-0">
            <Image
              src="/images/Blue Agricultural Machine in Sunny Fields.png"
              alt="ZHI DIMENSION blue agricultural machine, stainless workbench, and heavy-duty shelving rack"
              fill
              priority
              className="object-cover object-[72%_52%] lg:object-[75%_50%]"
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

          <div className="relative z-10 max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-10 pt-8 pb-5 sm:py-16 lg:py-20 w-full">
            <div className="max-w-lg lg:max-w-xl space-y-4 sm:space-y-5">
              {/* Primary Display Headline */}
              <h1 className="text-[32px] sm:text-[46px] lg:text-[54px] font-extrabold tracking-tight leading-[1.08] text-[#0B1E46]">
                MADE FOR <span className="text-[#0052CC]">ZHI DIMENSION</span>
              </h1>

              {/* Subtitle */}
              <p className="text-sm sm:text-base lg:text-[17px] text-slate-700 font-medium leading-relaxed max-w-md">
                Thoughtfully manufactured products for agriculture, home, and industrial use.
              </p>

              {/* Action Buttons: Blue Solid + White Outlined WhatsApp Quote */}
              <div className="pt-1 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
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
                  <WhatsAppIcon className="w-4 h-4 text-[#16A34A] shrink-0" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>

              {/* Bottom 3 Trust Highlights */}
              <div className="pt-2 sm:pt-3 grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-0">
                <div className="flex items-center gap-1.5 sm:gap-2.5 sm:pr-5 sm:mr-5 sm:border-r sm:border-slate-300/80">
                  <ShieldCheck className="w-4 h-4 sm:w-6 sm:h-6 text-[#0052CC] shrink-0 stroke-[1.8]" />
                  <div className="text-[10px] sm:text-xs font-bold text-[#0F172A] leading-tight">
                    <div>Quality</div>
                    <div>Manufacturing</div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 sm:gap-2.5 sm:pr-5 sm:mr-5 sm:border-r sm:border-slate-300/80">
                  <CheckCircle2 className="w-4 h-4 sm:w-6 sm:h-6 text-[#0052CC] shrink-0 stroke-[1.8]" />
                  <div className="text-[10px] sm:text-xs font-bold text-[#0F172A] leading-tight">
                    <div>Long-Lasting</div>
                    <div>Performance</div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 sm:gap-2.5">
                  <Truck className="w-4 h-4 sm:w-6 sm:h-6 text-[#0052CC] shrink-0 stroke-[1.8]" />
                  <div className="text-[10px] sm:text-xs font-bold text-[#0F172A] leading-tight">
                    <div>Bulk Orders</div>
                    <div>Welcome</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Showcase Photo: Unobstructed Clean View of Machine, Table & Rack */}
          <div className="sm:hidden relative w-full aspect-[16/9] overflow-hidden bg-[#EAF3FF]">
            <Image
              src="/images/Blue Agricultural Machine in Sunny Fields.png"
              alt="ZHI DIMENSION blue agricultural machine, stainless workbench, and heavy-duty shelving rack"
              fill
              priority
              className="object-cover object-[76%_58%]"
            />
            <div className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-white via-white/30 to-transparent pointer-events-none" />
          </div>
        </div>
      </section>

      {/* 2. KEY HIGHLIGHTS / STATS STRIP */}
      <section className="bg-white py-8 sm:py-10 border-b border-slate-200/80">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-slate-200 text-center">
            {[
              { value: `${products.length}+`, label: 'Products', Icon: Settings },
              { value: `${categories.length}`, label: 'Product Lines', Icon: Layers },
              { value: '100%', label: 'Direct Manufacturer', Icon: Factory },
              { value: 'Pan India', label: 'Bulk Supply', Icon: Truck },
            ].map((stat) => {
              const StatIcon = stat.Icon;
              return (
                <div key={stat.label} className="py-4 md:py-1 px-3 flex flex-col items-center justify-center space-y-1.5">
                  <StatIcon className="w-6 h-6 sm:w-7 sm:h-7 text-[#0052CC] stroke-[1.7] mb-0.5" />
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#0052CC] tracking-tight leading-none whitespace-nowrap">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-slate-600">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. CATEGORY PHOTO CARDS + SINGLE-ROW BLUE WHY CHOOSE BANNER */}
      <section className="bg-[#F8FAFC] py-6 sm:py-12 border-b border-slate-200">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          {(() => {
            const displayedCategories = categories.slice(0, 3);
            const gridColsClass =
              displayedCategories.length === 2
                ? 'grid grid-cols-2 gap-3 sm:gap-5'
                : 'grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-5';

            return (
              <div className={gridColsClass}>
                {displayedCategories.map((cat, idx) => {
                  const { Icon, iconBg, gradient, fallbackImage } = getCategoryStyle(cat.name);
                  const cardImg = cat.image || fallbackImage;
                  const isLoneItem =
                    displayedCategories.length === 1 ||
                    (idx === displayedCategories.length - 1 && displayedCategories.length % 2 === 1);
                  const colSpanClass =
                    displayedCategories.length === 1
                      ? 'col-span-2 sm:col-span-3'
                      : isLoneItem
                      ? 'col-span-2 sm:col-span-1'
                      : 'col-span-1';

                  return (
                    <Link
                      key={cat._id || cat.slug || cat.name}
                      href={`/products?category=${encodeURIComponent(cat.name)}`}
                      className={`group relative h-[145px] sm:h-[200px] lg:h-[215px] rounded-2xl overflow-hidden shadow-md border border-slate-200/80 hover:shadow-xl hover:-translate-y-0.5 transition-all block ${colSpanClass}`}
                    >
                      <Image
                        src={cardImg}
                        alt={cat.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-t ${gradient}`} />

                      <div className="relative z-10 h-full p-3.5 sm:p-5 flex items-end justify-between gap-2 sm:gap-3">
                        <div className="space-y-1.5 sm:space-y-2.5 min-w-0">
                          <span
                            className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full ${iconBg} text-white flex items-center justify-center shadow-md`}
                          >
                            <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                          </span>
                          <h3 className="text-xs sm:text-base lg:text-lg font-extrabold text-white leading-tight tracking-tight">
                            {cat.name}
                          </h3>
                        </div>

                        <span className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-white text-[#0B1E46] shadow-md flex items-center justify-center shrink-0 group-hover:bg-[#0052CC] group-hover:text-white transition-colors">
                          <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            );
          })()}

          {/* Blue Why Choose ZHI DIMENSION Banner Bar (Single Horizontal Row on Mobile & Desktop) */}
          <div className="mt-5 sm:mt-8 rounded-2xl bg-gradient-to-r from-[#092456] via-[#0B2B68] to-[#0052CC] text-white px-3 py-4 sm:px-8 sm:py-7 shadow-lg">
            <div className="flex flex-row items-center justify-between gap-2 sm:gap-6">
              <div className="shrink-0 pr-2.5 sm:pr-4 border-r border-white/20 lg:border-r-0">
                <div className="text-[11px] sm:text-xl lg:text-2xl font-extrabold leading-tight tracking-tight whitespace-nowrap">
                  <span className="block text-white">Why Choose</span>
                  <span className="block text-sky-300">ZHI DIMENSION?</span>
                </div>
              </div>

              <div className="flex-1 grid grid-cols-3 divide-x divide-white/20 text-center">
                {[
                  { Icon: Award, line1: 'Quality', line2: 'Manufacturing' },
                  { Icon: ShieldCheck, line1: 'Durable &', line2: 'Long Lasting' },
                  { Icon: Users, line1: 'Bulk Orders', line2: 'Welcome' },
                ].map(({ Icon, line1, line2 }) => (
                  <div
                    key={line1}
                    className="px-1 sm:px-4 flex flex-col items-center justify-center space-y-1 sm:space-y-1.5"
                  >
                    <Icon className="w-4 h-4 sm:w-7 sm:h-7 text-sky-200 stroke-[1.7] shrink-0" />
                    <div className="text-[9px] sm:text-xs lg:text-sm font-semibold text-white leading-tight">
                      <div>{line1}</div>
                      <div>{line2}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. APPROVED PRODUCT CATALOGUE SHOWCASE (WITHOUT CATEGORY PILLS) */}
      <section className="bg-white py-12 sm:py-16 border-b border-slate-200">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B1320] tracking-tight">
              ZHI DIMENSION Product Range
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-1.5 font-medium">
              Thoughtfully manufactured products for agriculture, home &amp; residential, and industrial use.
            </p>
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
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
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
      <section className="bg-gradient-to-br from-[#092456] via-[#0B2B68] to-[#003D99] py-12 sm:py-16 border-y border-blue-900">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              How Bulk Orders Work
            </h2>
            <p className="text-sm text-blue-100/90 mt-1.5 font-medium">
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
                <PhoneCall className="w-5 h-5 text-[#0052CC] shrink-0 mt-0.5" />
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
