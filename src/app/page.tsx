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
  Factory,
  Leaf,
  Home,
  Building2,
  Award,
  UtensilsCrossed,
  Wrench,
  BadgeIndianRupee,
  ChevronDown,
  Sparkles,
} from 'lucide-react';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import { ProductCard, ProductCardData } from '@/components/ProductCard';
import { OrderFlow } from '@/components/OrderFlow';
import { Reveal } from '@/components/Reveal';
import { CountUp } from '@/components/CountUp';
import { BRAND_INFO, CATEGORY_DETAILS, getWhatsAppUrl } from '@/lib/brand';
import { initialCategories, initialProducts } from '@/lib/data/initialData';

interface CategoryItem {
  _id?: string;
  name: string;
  slug: string;
  image?: string;
  description?: string;
}

function getCategoryStyle(name: string) {
  const lower = name.toLowerCase();
  if (lower.includes('agri') || lower.includes('farm')) {
    return {
      Icon: Leaf,
      iconBg: 'bg-[#16A34A]',
      fallbackImage: 'https://res.cloudinary.com/dsqtpwbdt/image/upload/v1795886086/zhi-dimension/cat-agriculture.jpg',
    };
  }
  if (lower.includes('home') || lower.includes('residen')) {
    return {
      Icon: Home,
      iconBg: 'bg-[#0052CC]',
      fallbackImage: 'https://res.cloudinary.com/dsqtpwbdt/image/upload/v1795886087/zhi-dimension/cat-home.jpg',
    };
  }
  if (lower.includes('kitchen') || lower.includes('food')) {
    return {
      Icon: UtensilsCrossed,
      iconBg: 'bg-[#0284C7]',
      fallbackImage: 'https://res.cloudinary.com/dsqtpwbdt/image/upload/v1795886089/zhi-dimension/cat-commercial-kitchen.jpg',
    };
  }
  if (lower.includes('material') || lower.includes('storage') || lower.includes('handling')) {
    return {
      Icon: Package,
      iconBg: 'bg-[#0F766E]',
      fallbackImage: 'https://res.cloudinary.com/dsqtpwbdt/image/upload/v1795886090/zhi-dimension/cat-material-handling.jpg',
    };
  }
  return {
    Icon: Building2,
    iconBg: 'bg-[#0052CC]',
    fallbackImage: 'https://res.cloudinary.com/dsqtpwbdt/image/upload/v1795886088/zhi-dimension/cat-industrial.jpg',
  };
}

function getCategoryDescription(cat: CategoryItem) {
  return (
    cat.description ||
    CATEGORY_DETAILS.find((c) => c.name === cat.name)?.description ||
    'Practical, reliable products manufactured by ZHI DIMENSION.'
  );
}

const FEATURES = [
  {
    Icon: Award,
    title: 'Quality Manufacturing',
    text: 'Every product is engineered and quality-checked under the ZHI DIMENSION brand.',
  },
  {
    Icon: ShieldCheck,
    title: 'Durable & Long Lasting',
    text: 'Heavy-gauge materials and robust construction built for daily, demanding use.',
  },
  {
    Icon: BadgeIndianRupee,
    title: 'Direct Factory Pricing',
    text: 'No middlemen. Order directly from the manufacturer for honest, transparent pricing.',
  },
  {
    Icon: Wrench,
    title: 'Custom Requirements',
    text: 'Need a specific size or configuration? Discuss it with our team before you order.',
  },
];

const FACTORY_PHOTOS = [
  {
    src: '/images/factory-welding-bay.jpg',
    alt: 'ZHI DIMENSION welding bay with welding machines, gas cylinder and steel frames',
    title: 'Welding & Fabrication Bay',
    text: 'Welding stations where frames, stands and structures are built.',
  },
  {
    src: '/images/factory-finishing-bay.jpg',
    alt: 'ZHI DIMENSION finishing bay with fabricated stands and frames ready for finishing',
    title: 'Finishing Bay',
    text: 'Fabricated parts are prepared and finished before dispatch.',
  },
];

const MARQUEE_ITEMS = [
  'Agriculture',
  'Home & Residential',
  'Industrial',
  'Commercial Kitchen',
  'Material Handling',
  'Direct Manufacturer',
  'Pan India Supply',
];

export default function HomePage() {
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

  const categoryGridClass =
    categories.length === 1
      ? 'grid-cols-1'
      : categories.length === 2
        ? 'grid-cols-1 md:grid-cols-2'
        : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 lg:auto-rows-[220px]';

  return (
    <div className="flex flex-col bg-white text-slate-900">
      {/* 1. HERO */}
      <section className="relative isolate overflow-hidden bg-[#EAF3FF]">
        <Image
          src="/images/Blue Agricultural Machine in Sunny Fields.png"
          alt="ZHI DIMENSION agricultural machine, stainless workbench and heavy-duty shelving rack"
          fill
          priority
          className="object-cover object-[70%_80%] -z-20"
        />
        {/* Light frosted blur behind the text, fading out towards the products */}
        <div className="absolute inset-0 -z-10 backdrop-blur-md [mask-image:linear-gradient(to_bottom,black_55%,transparent_85%)] sm:[mask-image:linear-gradient(to_right,black_30%,transparent_58%)]" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white/85 via-white/65 to-white/0 sm:bg-gradient-to-r sm:from-white/85 sm:via-white/55 sm:to-white/0" />

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-14 pb-24 sm:pt-20 sm:pb-28 lg:pt-28 lg:pb-36 min-h-[560px] sm:min-h-[620px] lg:min-h-[680px] flex flex-col justify-center">
          <div className="max-w-2xl space-y-5 sm:space-y-6">
            <h1
              className="animate-heroRise text-[38px] sm:text-[56px] lg:text-[68px] font-extrabold tracking-tight leading-[1.02] text-[#0B1320]"
              style={{ animationDelay: '80ms' }}
            >
              Built with Purpose.
              <span className="block text-[#0052CC]">Made for Progress.</span>
            </h1>

            <p
              className="animate-heroRise text-[15px] sm:text-lg text-slate-700 font-medium leading-relaxed max-w-xl"
              style={{ animationDelay: '160ms' }}
            >
              ZHI DIMENSION designs and manufactures practical, heavy-duty products for
              agriculture, homes, commercial kitchens and industry, supplied directly
              from our factory across India.
            </p>

            <div
              className="animate-heroRise flex flex-col sm:flex-row gap-3 pt-1"
              style={{ animationDelay: '240ms' }}
            >
              <Link
                href="/products"
                className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#0052CC] hover:bg-[#0044B8] text-white text-sm font-bold rounded-xl shadow-lg shadow-blue-700/20 hover:-translate-y-0.5 transition-all"
              >
                Explore Our Products
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white/90 hover:bg-white text-[#0B1E46] border border-slate-200 text-sm font-bold rounded-xl shadow-sm backdrop-blur-md transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#16A34A]" />
                Enquire on WhatsApp
              </a>
            </div>

            <ul
              className="animate-heroRise flex flex-wrap gap-x-6 gap-y-2 pt-2 text-sm font-semibold text-slate-700"
              style={{ animationDelay: '320ms' }}
            >
              {['Quality Manufacturing', 'Pan India Supply', 'Direct Pricing'].map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Floating glass info cards */}
          <div className="hidden xl:flex flex-col gap-4 absolute right-10 bottom-24 w-64">
            <div className="animate-float rounded-2xl bg-white/75 border border-white/80 backdrop-blur-xl p-4 text-[#0B1320] shadow-xl">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-[#0052CC] text-white flex items-center justify-center">
                  <Factory className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-xl font-extrabold leading-none">100%</p>
                  <p className="text-xs text-slate-600 mt-1">Direct Manufacturer</p>
                </div>
              </div>
            </div>
            <div
              className="animate-float rounded-2xl bg-white/75 border border-white/80 backdrop-blur-xl p-4 text-[#0B1320] shadow-xl ml-10"
              style={{ animationDelay: '1.2s' }}
            >
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-[#16A34A] text-white flex items-center justify-center">
                  <Truck className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-xl font-extrabold leading-none">Pan India</p>
                  <p className="text-xs text-slate-600 mt-1">Direct Supply</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <a
          href="#categories"
          aria-label="Scroll to categories"
          className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white/70 border border-white text-[#0B1E46] hover:bg-white backdrop-blur-md shadow-sm items-center justify-center transition-colors"
        >
          <ChevronDown className="w-5 h-5 animate-rocket-down" />
        </a>
      </section>

      {/* 2. MARQUEE TICKER */}
      <div className="bg-white border-y border-slate-200 text-[#0B1E46] py-3.5 overflow-hidden select-none" aria-hidden="true">
        <div className="flex w-max animate-marquee">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="flex items-center gap-6 px-6 text-sm font-bold tracking-wide uppercase whitespace-nowrap">
              {item}
              <Sparkles className="w-4 h-4 text-[#0052CC]" />
            </span>
          ))}
        </div>
      </div>

      {/* 3. STATS */}
      <section className="relative bg-white border-b border-slate-200/80">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              { Icon: Package, value: products.length, suffix: '+', label: 'Products Manufactured' },
              { Icon: Building2, value: categories.length, suffix: '', label: 'Product Categories' },
              { Icon: Factory, value: 100, suffix: '%', label: 'Direct from Factory' },
              { Icon: Truck, value: 0, suffix: '', text: 'Pan India', label: 'Direct Supply' },
            ].map(({ Icon, value, suffix, label, text }, i) => (
              <Reveal key={label} delay={i * 80}>
                <div className="group h-full rounded-2xl border border-slate-200 bg-gradient-to-b from-white to-[#F8FAFC] p-5 sm:p-6 hover:border-blue-200 hover:shadow-lg transition-all">
                  <span className="w-11 h-11 rounded-xl bg-[#EFF6FF] text-[#0052CC] flex items-center justify-center ring-1 ring-blue-100 group-hover:bg-[#0052CC] group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </span>
                  <p className="text-3xl sm:text-4xl font-extrabold text-[#0B1E46] tracking-tight mt-4 leading-none">
                    {text ?? <CountUp end={value} suffix={suffix} />}
                  </p>
                  <p className="text-xs sm:text-sm font-semibold text-slate-500 mt-2">{label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CATEGORIES */}
      <section id="categories" className="relative bg-[#F8FAFC] py-14 sm:py-20 scroll-mt-20 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
        <div className="relative max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1320] tracking-tight">
                Shop by Category
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-xl">
                Purpose-built product lines for every kind of work, from the farm to the factory floor.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#0052CC] hover:text-[#003D99] shrink-0"
            >
              View all products
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>

          <div className={`grid gap-4 sm:gap-5 ${categoryGridClass}`}>
            {categories.map((cat, idx) => {
              const { Icon, iconBg, fallbackImage } = getCategoryStyle(cat.name);
              const featured = categories.length >= 3 && idx === 0;
              const single = categories.length === 1;

              return (
                <Reveal
                  key={cat._id || cat.slug || cat.name}
                  delay={(idx % 3) * 90}
                  className={featured ? 'lg:row-span-2' : ''}
                >
                  <Link
                    href={`/products?category=${encodeURIComponent(cat.name)}`}
                    className={`group relative block h-full overflow-hidden rounded-3xl shadow-md hover:shadow-2xl transition-shadow ${
                      single ? 'min-h-[300px] sm:min-h-[360px]' : featured ? 'min-h-[260px] lg:min-h-full' : 'min-h-[220px]'
                    }`}
                  >
                    <Image
                      src={cat.image || fallbackImage}
                      alt={cat.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#061838] via-[#061838]/60 to-transparent" />
                    <div className="absolute inset-0 bg-[#0052CC]/0 group-hover:bg-[#0052CC]/15 transition-colors" />

                    <div className="relative z-10 h-full p-5 sm:p-7 flex flex-col justify-end">
                      <span className={`w-11 h-11 rounded-xl ${iconBg} text-white flex items-center justify-center shadow-lg mb-3`}>
                        <Icon className="w-5 h-5" />
                      </span>
                      <h3 className={`font-extrabold text-white tracking-tight leading-tight ${single || featured ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-xl'}`}>
                        {cat.name}
                      </h3>
                      <p className={`text-blue-100/85 mt-1.5 leading-relaxed ${single || featured ? 'text-sm sm:text-base max-w-lg' : 'text-xs sm:text-sm line-clamp-2'}`}>
                        {getCategoryDescription(cat)}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-white">
                        Explore range
                        <span className="w-8 h-8 rounded-full bg-white text-[#0B1E46] flex items-center justify-center group-hover:bg-[#0052CC] group-hover:text-white transition-colors">
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US */}
      <section className="bg-white py-14 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <Reveal className="relative">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/images/factory-fabrication.jpg"
                alt="Steel frame being welded at the ZHI DIMENSION fabrication workshop"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#061838]/30 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-2 sm:-right-6 rounded-2xl bg-white border border-slate-200 shadow-xl p-4 sm:p-5 flex items-center gap-3.5 animate-float">
              <span className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0052CC] to-[#0B2B68] text-white flex items-center justify-center">
                <Factory className="w-6 h-6" />
              </span>
              <div>
                <p className="text-sm font-extrabold text-[#0B1320]">In-house Manufacturing</p>
                <p className="text-xs text-slate-500 mt-0.5">Designed, built &amp; tested by us</p>
              </div>
            </div>
            <div className="absolute -top-5 -left-3 sm:-left-6 w-24 h-24 rounded-3xl bg-[#EFF6FF] -z-10" />
          </Reveal>

          <div>
            <Reveal>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1320] tracking-tight leading-tight">
                Practical products.
                <span className="block text-[#0052CC]">Powerful solutions.</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
                We focus on one thing: manufacturing useful products, maintaining quality and
                delivering real value to the people who use them every day.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
              {FEATURES.map(({ Icon, title, text }, i) => (
                <Reveal key={title} delay={i * 80}>
                  <div className="group h-full rounded-2xl border border-slate-200 p-5 hover:border-blue-200 hover:shadow-lg hover:-translate-y-0.5 transition-all">
                    <span className="w-10 h-10 rounded-xl bg-[#EFF6FF] text-[#0052CC] flex items-center justify-center group-hover:bg-[#0052CC] group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </span>
                    <h3 className="text-base font-bold text-[#0B1320] mt-3.5">{title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">{text}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-8">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#0052CC] hover:text-[#003D99]"
              >
                Read more about ZHI DIMENSION
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. INSIDE OUR FACTORY */}
      <section className="bg-white pb-14 sm:pb-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal className="mb-8 sm:mb-10 max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1320] tracking-tight">
              Inside Our Factory
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              Real photos from our workshop, where every ZHI DIMENSION product is cut, welded and finished.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {FACTORY_PHOTOS.map((photo, i) => (
              <Reveal key={photo.src} delay={i * 100}>
                <figure className="group relative aspect-[4/3] rounded-3xl overflow-hidden shadow-lg">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <figcaption className="absolute bottom-0 inset-x-0 p-5 sm:p-6">
                    <h3 className="text-lg sm:text-xl font-extrabold text-white">{photo.title}</h3>
                    <p className="text-xs sm:text-sm text-white/85 mt-1">{photo.text}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. PRODUCT RANGE */}
      <section className="bg-[#F8FAFC] py-14 sm:py-20 border-y border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1320] tracking-tight">
                Featured Products
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-xl">
                Thoughtfully manufactured products for agriculture, home &amp; residential, and industrial use.
              </p>
            </div>
            {products.length > 6 && (
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-[#0052CC] text-sm font-bold text-[#0B1E46] hover:text-[#0052CC] shadow-xs transition-colors shrink-0"
              >
                View all {products.length} products
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </Reveal>

          {loadingProducts ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="rounded-2xl bg-white border border-slate-200 overflow-hidden animate-pulse">
                  <div className="h-56 bg-slate-200" />
                  <div className="p-5 space-y-3">
                    <div className="h-4 bg-slate-200 rounded w-3/4" />
                    <div className="h-3 bg-slate-100 rounded" />
                    <div className="h-3 bg-slate-100 rounded w-5/6" />
                  </div>
                </div>
              ))}
            </div>
          ) : products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.slice(0, 6).map((product, idx) => (
                <Reveal key={product.slug} delay={(idx % 3) * 90} className="h-full">
                  <ProductCard product={product} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center">
              <Package className="w-10 h-10 text-slate-300 mx-auto" />
              <h3 className="text-lg font-bold text-[#0B1320] mt-3">Catalogue coming soon</h3>
              <p className="text-sm text-slate-600 mt-1">
                Message us on WhatsApp for our latest verified catalogue and order details.
              </p>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white text-sm font-bold rounded-xl transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                Request Catalogue
              </a>
            </div>
          )}
        </div>
      </section>

      {/* 7. HOW ORDERS WORK */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#061838] via-[#0B2B68] to-[#003D99] py-14 sm:py-20">
        <div className="absolute -top-32 right-0 w-96 h-96 rounded-full bg-sky-400/10 blur-3xl" />
        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              How Direct Orders Work
            </h2>
            <p className="text-sm sm:text-base text-blue-100/90 mt-2">
              From product discovery to confirmed factory dispatch via direct WhatsApp communication.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <OrderFlow />
          </Reveal>
        </div>
      </section>

      {/* 8. FINAL CTA */}
      <section className="bg-white py-14 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0052CC] to-[#0B2B68] px-6 py-10 sm:px-12 sm:py-14 shadow-2xl">
              <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-white/10 blur-2xl" />
              <div className="absolute -bottom-24 left-1/4 w-72 h-72 rounded-full bg-sky-300/10 blur-2xl" />
              <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="max-w-xl">
                  <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                    Ready to order or have a custom requirement?
                  </h2>
                  <p className="text-sm sm:text-base text-blue-100/90 mt-3">
                    Talk directly to our sales team for pricing, bulk quantities and dispatch timelines.
                    {' '}{BRAND_INFO.hours}.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white text-sm font-bold rounded-xl shadow-lg transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    Chat on WhatsApp
                  </a>
                  <a
                    href={`tel:+${BRAND_INFO.whatsappNumber}`}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white text-[#0B2B68] hover:bg-sky-50 text-sm font-bold rounded-xl shadow-lg transition-colors"
                  >
                    <PhoneCall className="w-4 h-4" />
                    {BRAND_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
