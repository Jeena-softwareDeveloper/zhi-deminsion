'use client';

import React, { useState, useEffect, useRef, useCallback, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { QuoteModal } from '@/components/QuoteModal';
import { ProductCard, ProductCardData } from '@/components/ProductCard';
import { Loader2, Package } from 'lucide-react';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import { APPROVED_CATEGORIES, getWhatsAppUrl } from '@/lib/brand';

const PAGE_SIZE = 6;

function buildProductsUrl(page: number, category: string, search: string) {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(PAGE_SIZE),
  });
  if (category !== 'All') {
    params.append('category', category);
  }
  if (search.trim()) {
    params.append('search', search.trim());
  }
  return `/api/products?${params.toString()}`;
}

function ProductsPageContent() {
  const searchParams = useSearchParams();
  const urlCategory = searchParams.get('category') || 'All';
  const urlSearch = searchParams.get('search') || '';

  const [activeCategory, setActiveCategory] = useState(urlCategory);
  const [searchQuery, setSearchQuery] = useState(urlSearch);
  const [products, setProducts] = useState<ProductCardData[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [isBulkModalOpen, setIsBulkModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState('');

  const loadMoreRef = useRef<HTMLDivElement>(null);
  const loadingMoreRef = useRef(false);
  const filterKeyRef = useRef('');

  // Keep filter state synced when navigating via Navbar category links
  useEffect(() => {
    setActiveCategory(urlCategory);
  }, [urlCategory]);

  useEffect(() => {
    setSearchQuery(urlSearch);
  }, [urlSearch]);

  const [categories, setCategories] = useState<string[]>(['All', ...APPROVED_CATEGORIES]);

  useEffect(() => {
    async function loadCategories() {
      try {
        const res = await fetch('/api/categories?activeOnly=true');
        const data = await res.json();
        if (data.success && Array.isArray(data.categories) && data.categories.length > 0) {
          const names = data.categories.map((c: any) => c.name).filter(Boolean);
          setCategories(['All', ...Array.from(new Set<string>(names))]);
        }
      } catch {
        // Fallback to APPROVED_CATEGORIES
      }
    }
    loadCategories();
  }, []);

  useEffect(() => {
    const currentKey = `${activeCategory}::${searchQuery}`;
    filterKeyRef.current = currentKey;
    const controller = new AbortController();

    async function fetchInitialBatch() {
      setLoading(true);
      setLoadingMore(false);
      loadingMoreRef.current = false;
      setPage(1);
      setHasMore(false);

      try {
        const res = await fetch(buildProductsUrl(1, activeCategory, searchQuery), {
          signal: controller.signal,
        });
        const data = await res.json();
        if (filterKeyRef.current !== currentKey) return;

        if (data.success && Array.isArray(data.products)) {
          setProducts(data.products);
          setHasMore(Boolean(data.hasMore));
        } else {
          setProducts([]);
          setHasMore(false);
        }
      } catch (err: any) {
        if (err?.name === 'AbortError') return;
        console.error('Error loading products:', err);
        setProducts([]);
        setHasMore(false);
      } finally {
        if (filterKeyRef.current === currentKey) {
          setLoading(false);
        }
      }
    }

    fetchInitialBatch();
    return () => controller.abort();
  }, [activeCategory, searchQuery]);

  const loadMoreProducts = useCallback(async () => {
    if (loadingMoreRef.current || !hasMore || loading) return;

    const currentKey = `${activeCategory}::${searchQuery}`;
    const nextPage = page + 1;
    loadingMoreRef.current = true;
    setLoadingMore(true);

    try {
      const res = await fetch(buildProductsUrl(nextPage, activeCategory, searchQuery));
      const data = await res.json();
      if (filterKeyRef.current !== currentKey) return;

      if (data.success && Array.isArray(data.products)) {
        setProducts((prev) => {
          const existingSlugs = new Set(prev.map((p) => p.slug));
          const uniqueNext = data.products.filter((p: ProductCardData) => !existingSlugs.has(p.slug));
          return [...prev, ...uniqueNext];
        });
        setPage(nextPage);
        setHasMore(Boolean(data.hasMore));
      } else {
        setHasMore(false);
      }
    } catch (err) {
      console.error('Error loading more products:', err);
    } finally {
      if (filterKeyRef.current === currentKey) {
        loadingMoreRef.current = false;
        setLoadingMore(false);
      }
    }
  }, [activeCategory, searchQuery, page, hasMore, loading]);

  useEffect(() => {
    const sentinel = loadMoreRef.current;
    if (!sentinel || !hasMore || loading) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          loadMoreProducts();
        }
      },
      { rootMargin: '250px' }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasMore, loading, loadMoreProducts]);

  const handleBulkEnquiry = (productName: string) => {
    setSelectedProduct(productName);
    setIsBulkModalOpen(true);
  };

  return (
    <div className="bg-white min-h-screen py-4 sm:py-6">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-10">
        {searchQuery.trim() && (
          <div className="mb-3 flex items-center justify-between bg-[#F8FAFC] border border-slate-200 rounded-lg px-3.5 py-2 text-xs text-slate-600">
            <span>
              Showing results for <strong className="text-[#0B1320]">&ldquo;{searchQuery}&rdquo;</strong>
            </span>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="text-[#0052CC] font-bold hover:underline cursor-pointer rounded-lg"
            >
              Clear
            </button>
          </div>
        )}

        {/* Double-Row Horizontally Scrollable Category Filter Pills */}
        <div className="mb-5 pb-3 border-b border-slate-200 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          <div className="grid grid-rows-2 lg:grid-rows-1 grid-flow-col auto-cols-max gap-2 w-max min-w-full">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-[#0052CC] text-white shadow-xs'
                      : 'bg-[#F8FAFC] text-slate-700 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid, Skeleton Loader, or Empty State */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: PAGE_SIZE }).map((_, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 animate-pulse flex flex-col"
              >
                <div className="h-56 w-full bg-slate-200" />
                <div className="p-4 sm:p-5 lg:p-6 space-y-3 flex-1">
                  <div className="h-5 bg-slate-200 rounded w-3/4" />
                  <div className="h-3.5 bg-slate-100 rounded w-full" />
                  <div className="h-3.5 bg-slate-100 rounded w-5/6" />
                  <div className="pt-4 grid grid-cols-2 gap-2">
                    <div className="h-9 bg-slate-200 rounded-lg" />
                    <div className="h-9 bg-slate-100 rounded-lg" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="bg-[#F8FAFC] rounded-2xl border border-slate-200 p-6 sm:p-7 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="w-11 h-11 rounded-xl bg-[#EFF6FF] text-[#0052CC] flex items-center justify-center shrink-0">
                <Package className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-[#0B1320]">
                  {activeCategory === 'All'
                    ? 'Direct Manufacturer Bulk Catalogue'
                    : `${activeCategory} Products`}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                  Only verified, approved ZHI DIMENSION products and photographs are displayed here. Connect with our sales team on WhatsApp to request our latest product sheet and bulk order details.
                </p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 shrink-0 w-full lg:w-auto">
              <a
                href={getWhatsAppUrl(
                  activeCategory === 'All'
                    ? undefined
                    : `Hello ZHI DIMENSION, I am interested in your ${activeCategory} products. Please share your bulk order details.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto justify-center px-5 py-2.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs sm:text-sm font-bold rounded-lg inline-flex items-center gap-2 transition-colors text-center"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Enquire on WhatsApp</span>
              </a>
              {(activeCategory !== 'All' || searchQuery) && (
                <button
                  onClick={() => {
                    setActiveCategory('All');
                    setSearchQuery('');
                  }}
                  className="w-full sm:w-auto px-5 py-2.5 bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 text-xs sm:text-sm font-semibold rounded-lg cursor-pointer text-center"
                >
                  Show All Categories
                </button>
              )}
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard
                  key={product.slug}
                  product={product}
                  onBulkEnquiry={handleBulkEnquiry}
                />
              ))}
            </div>

            {/* Infinite Scroll Sentinel & Auto-Load Indicator */}
            <div ref={loadMoreRef} className="py-8 flex items-center justify-center">
              {loadingMore && (
                <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-500">
                  <Loader2 className="w-4 h-4 animate-spin text-[#0052CC]" />
                  <span>Loading more products...</span>
                </div>
              )}
            </div>
          </>
        )}
      </div>

      <QuoteModal
        isOpen={isBulkModalOpen}
        onClose={() => setIsBulkModalOpen(false)}
        defaultProduct={selectedProduct}
      />
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen py-24 flex items-center justify-center text-slate-500">
          <Loader2 className="w-8 h-8 animate-spin text-[#0052CC]" />
        </div>
      }
    >
      <ProductsPageContent />
    </Suspense>
  );
}
