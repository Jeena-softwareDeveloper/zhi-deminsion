import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { Loader2 } from 'lucide-react';
import { ProductsCatalogClient } from '@/components/ProductsCatalogClient';
import { getPublicCategories, getPublicProducts } from '@/lib/data/catalogue';
import { APPROVED_CATEGORIES, CATEGORY_DETAILS } from '@/lib/brand';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

interface ProductsPageProps {
  searchParams: {
    category?: string;
    search?: string;
  };
}

export async function generateMetadata({ searchParams }: ProductsPageProps): Promise<Metadata> {
  const category = searchParams?.category?.trim();
  const hasCategory = Boolean(category && category !== 'All');
  const categoryDetail = hasCategory
    ? CATEGORY_DETAILS.find((c) => c.name.toLowerCase() === category!.toLowerCase())
    : undefined;

  const title = hasCategory ? `${category} Products` : 'Our Products Catalogue';
  const description = categoryDetail
    ? `${categoryDetail.description} Order directly from ZHI DIMENSION factory across India.`
    : hasCategory
      ? `Browse ${category} products manufactured by ZHI DIMENSION for direct factory supply across India.`
      : 'Explore ZHI DIMENSION manufactured products across Agriculture, Home & Residential, Industrial, Commercial Kitchen, and Material Handling categories.';

  return buildPageMetadata({
    title,
    description,
    path: '/products',
    keywords: [
      'ZHI DIMENSION products',
      'direct manufacturer product catalogue',
      ...(hasCategory ? [`${category} products India`] : []),
      'agriculture machinery India',
      'commercial stainless steel equipment',
      'industrial material handling equipment',
    ],
  });
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const category = searchParams?.category?.trim() || 'All';
  const search = searchParams?.search?.trim() || '';

  const [dbCategories, initialBatch] = await Promise.all([
    getPublicCategories(),
    getPublicProducts({ category, search, page: 1, limit: 6 }),
  ]);

  const categoryNames = dbCategories.length > 0
    ? dbCategories.map((c) => c.name).filter(Boolean)
    : [...APPROVED_CATEGORIES];
  const uniqueCategories = ['All', ...Array.from(new Set<string>(categoryNames))];

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Our Products', path: '/products' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Suspense
        fallback={
          <div className="min-h-screen py-24 flex items-center justify-center text-slate-500">
            <Loader2 className="w-8 h-8 animate-spin text-[#0052CC]" />
          </div>
        }
      >
        <ProductsCatalogClient
          initialCategories={uniqueCategories}
          initialProducts={initialBatch.products}
          initialHasMore={initialBatch.hasMore}
          initialCategory={category}
          initialSearch={search}
        />
      </Suspense>
    </>
  );
}
