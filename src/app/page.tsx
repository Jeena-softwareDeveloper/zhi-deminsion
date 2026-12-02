'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  Truck,
  Package,
  PhoneCall,
  Factory,
  Leaf,
  Home,
  Building2,
  Award,
  Users,
  UtensilsCrossed,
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
  if (lower.includes('kitchen') || lower.includes('food')) {
    return {
      Icon: UtensilsCrossed,
      iconBg: 'bg-[#0284C7]',
      gradient: 'from-[#061838]/95 via-[#061838]/55 to-transparent',
      fallbackImage: 'https://res.cloudinary.com/dsqtpwbdt/image/upload/v1795886089/zhi-dimension/cat-commercial-kitchen.jpg',
    };
  }
  if (lower.includes('material') || lower.includes('storage') || lower.includes('handling')) {
    return {
      Icon: Package,
      iconBg: 'bg-[#0F766E]',
      gradient: 'from-[#061838]/95 via-[#061838]/55 to-transparent',
      fallbackImage: 'https://res.cloudinary.com/dsqtpwbdt/image/upload/v1795886090/zhi-dimension/cat-material-handling.jpg',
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
  const categoryScrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateCategoryScrollState = useCallback(() => {
    const el = categoryScrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateCategoryScrollState();
    window.addEventListener('resize', updateCategoryScrollState);
    return () => window.removeEventListener('resize', updateCategoryScrollState);
  }, [categories, updateCategoryScrollState]);

  const scrollCategories = (direction: 'left' | 'right') => {
    const el = categoryScrollRef.current;
    if (!el) return;
    const step = Math.max(el.clientWidth * 0.65, 420);
    el.scrollBy({ left: direction === 'left' ? -step : step, behavior: 'smooth' });
  };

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
        <div className="relative min-h-[340px] sm:min-h-[400px] lg:min-h-[440px] flex items-start sm:items-center overflow-hidden bg-[#EAF3FF]">
          {/* Full-Bleed Sunlit Outdoor Showcase Photo (Unified Desktop & Mobile) */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/Blue Agricultural Machine in Sunny Fields.png"
              alt="ZHI DIMENSION blue agricultural machine, stainless workbench, and heavy-duty shelving rack"
              fill
              priority
              className="object-cover object-[76%_92%] sm:object-[75%_78%] lg:object-[75%_82%]"
            />

            {/* Mobile Top-Down Readability Fade (Keeps Machinery Clear Below Text) */}
            <div
              className="sm:hidden absolute inset-0"
              style={{
                background:
                  'linear-gradient(to bottom, rgba(244,249,255,0.94) 0%, rgba(255,255,255,0.88) 42%, rgba(255,255,255,0.58) 60%, rgba(255,255,255,0.12) 78%, rgba(255,255,255,0) 92%)',
              }}
            />

            {/* Desktop Soft Frosted Readability Mist on Left */}
            <div
              className="hidden sm:block absolute inset-0 backdrop-blur-[1.5px]"
              style={{
                maskImage: 'linear-gradient(to right, black 0%, black 24%, transparent 46%)',
                WebkitMaskImage: 'linear-gradient(to right, black 0%, black 24%, transparent 46%)',
              }}
            />
            <div
              className="hidden sm:block absolute inset-0"
              style={{
                background:
                  'linear-gradient(to right, rgba(244,249,255,0.9) 0%, rgba(255,255,255,0.82) 24%, rgba(255,255,255,0.48) 38%, rgba(255,255,255,0.1) 50%, rgba(255,255,255,0) 62%)',
              }}
            />
          </div>

          <div className="relative z-10 max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-10 pt-6 pb-28 sm:py-10 lg:py-12 w-full">
            <div className="max-w-lg lg:max-w-xl space-y-2.5 sm:space-y-4">
              {/* Primary Display Headline */}
              <h1 className="text-[30px] sm:text-[42px] lg:text-[48px] font-extrabold tracking-tight leading-[1.08] text-[#0B1E46]">
                <span className="block">MADE FOR</span>
                <span className="block text-[#0052CC]">ZHI DIMENSION</span>
              </h1>

              {/* Subtitle */}
              <p className="text-[13px] sm:text-[15px] lg:text-base text-[#1E293B] font-semibold leading-relaxed max-w-md">
                Thoughtfully manufactured products for agriculture, home, and industrial use.
              </p>

              {/* Action Buttons: Compact Side-by-Side on Mobile & Desktop */}
              <div className="pt-0.5 sm:pt-1 flex flex-row flex-wrap items-center gap-2.5 sm:gap-3">
                <Link
                  href="/products"
                  className="px-4 py-2.5 sm:px-6 sm:py-3 bg-[#0052CC] hover:bg-[#0044B8] text-white text-xs sm:text-sm font-bold rounded-lg shadow-md shadow-blue-700/20 transition-colors inline-flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap"
                >
                  <span>Explore Our Products</span>
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                </Link>

                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 sm:px-6 sm:py-3 bg-white/95 hover:bg-slate-50 text-[#0B1E46] border border-slate-300/90 text-xs sm:text-sm font-bold rounded-lg shadow-xs transition-colors inline-flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#16A34A] shrink-0" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. KEY HIGHLIGHTS / STATS STRIP */}
      <section className="bg-white py-6 sm:py-8 border-b border-slate-200/80">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-2 divide-x divide-slate-200 text-center max-w-2xl mx-auto">
            {[
              { value: '100%', label: 'Direct Manufacturer', Icon: Factory },
              { value: 'Pan India', label: 'Bulk Supply', Icon: Truck },
            ].map((stat) => {
              const StatIcon = stat.Icon;
              return (
                <div key={stat.label} className="py-2 px-3 flex flex-col items-center justify-center space-y-1.5">
                  <StatIcon className="w-6 h-6 sm:w-7 sm:h-7 text-[#0052CC] stroke-[1.7] mb-0.5" />
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#0052CC] tracking-tight leading-none whitespace-nowrap">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-slate-800">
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
          <div className="relative">
            {canScrollLeft && (
              <button
                type="button"
                onClick={() => scrollCategories('left')}
                aria-label="Scroll categories left"
                className="hidden sm:flex absolute -left-3 lg:-left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-lg bg-white/95 hover:bg-[#0052CC] text-[#0B1E46] hover:text-white border border-slate-200 shadow-lg items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            <div
              ref={categoryScrollRef}
              onScroll={updateCategoryScrollState}
              className="overflow-x-auto snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            >
              <div className="grid grid-rows-2 grid-flow-col auto-cols-[230px] sm:auto-cols-[310px] lg:auto-cols-[460px] gap-3 sm:gap-5 w-max min-w-full">
                {categories.map((cat) => {
                  const { Icon, iconBg, gradient, fallbackImage } = getCategoryStyle(cat.name);
                  const cardImg = cat.image || fallbackImage;

                  return (
                    <Link
                      key={cat._id || cat.slug || cat.name}
                      href={`/products?category=${encodeURIComponent(cat.name)}`}
                      className="group relative h-[135px] sm:h-[175px] lg:h-[190px] rounded-2xl overflow-hidden shadow-md border border-slate-200/80 hover:shadow-xl hover:-translate-y-0.5 transition-all block snap-start"
                    >
                      <Image
                        src={cardImg}
                        alt={cat.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-t ${gradient}`} />

                      <div className="relative z-10 h-full p-3.5 sm:p-5 flex items-end justify-between gap-2 sm:gap-3">
                        <div className="space-y-1.5 sm:space-y-2 min-w-0">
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
            </div>

            {canScrollRight && (
              <button
                type="button"
                onClick={() => scrollCategories('right')}
                aria-label="Scroll categories right"
                className="hidden sm:flex absolute -right-3 lg:-right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-lg bg-white/95 hover:bg-[#0052CC] text-[#0B1E46] hover:text-white border border-slate-200 shadow-lg items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>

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
                  className="w-full sm:w-auto justify-center px-5 py-2.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs sm:text-sm font-bold rounded-lg inline-flex items-center gap-2 transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Request Catalogue on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => openBulkEnquiryFor('Product Range')}
                  className="w-full sm:w-auto px-5 py-2.5 bg-[#0052CC] hover:bg-[#003D99] text-white text-xs sm:text-sm font-bold rounded-lg transition-colors cursor-pointer text-center"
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
