import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { FileText, ArrowRight } from 'lucide-react';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import { ProductImageGallery } from '@/components/ProductImageGallery';
import { getPublicProductBySlug } from '@/lib/data/catalogue';
import { getProductWhatsAppUrl } from '@/lib/brand';
import {
  DEFAULT_OG_IMAGE,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildProductJsonLd,
} from '@/lib/seo';

export const dynamic = 'force-dynamic';

interface ProductDetailPageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: ProductDetailPageProps): Promise<Metadata> {
  const product = await getPublicProductBySlug(params.slug);

  if (!product) {
    return buildPageMetadata({
      title: 'Product Not Found',
      description: 'The requested product could not be found in our approved ZHI DIMENSION catalogue.',
      path: `/products/${params.slug}`,
    });
  }

  const description =
    product.shortDescription ||
    product.description ||
    `${product.name} manufactured by ZHI DIMENSION in the ${product.category} category.`;

  return buildPageMetadata({
    title: product.name,
    description,
    path: `/products/${product.slug}`,
    image: product.images?.[0] || DEFAULT_OG_IMAGE,
    imageAlt: `${product.name} - ${product.category} by ZHI DIMENSION`,
    keywords: [
      product.name,
      product.category,
      `${product.category} manufacturer India`,
      'ZHI DIMENSION',
    ],
  });
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const product = await getPublicProductBySlug(params.slug);

  if (!product) {
    return (
      <div className="min-h-screen py-24 text-center px-4">
        <h1 className="text-2xl font-bold text-[#0B1320]">Product Not Found</h1>
        <p className="text-slate-600 text-sm mt-2">
          The requested product could not be found in our approved catalogue.
        </p>
        <Link
          href="/products"
          className="mt-5 inline-block px-6 py-2.5 bg-[#0052CC] text-white rounded-lg text-sm font-semibold"
        >
          Back to Our Products
        </Link>
      </div>
    );
  }

  const verifiedSpecs = product.specifications
    ? Object.entries(product.specifications).filter(([, val]) => String(val).trim() !== '')
    : [];
  const orderWhatsappHref = getProductWhatsAppUrl(product.name, product.category);

  const productJsonLd = buildProductJsonLd({
    name: product.name,
    slug: product.slug,
    category: product.category,
    description: product.description || product.shortDescription || product.name,
    shortDescription: product.shortDescription,
    images: product.images,
    specifications: product.specifications,
  });

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Our Products', path: '/products' },
    { name: product.name, path: `/products/${product.slug}` },
  ]);

  return (
    <div className="bg-white min-h-screen py-5 sm:py-8 lg:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* Left Column: Clean Unobstructed Product Image Gallery */}
          <ProductImageGallery name={product.name} images={product.images || []} />

          {/* Right Column: Product Info, Order Actions & Specs */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              {product.category && (
                <span className="inline-block px-3 py-1 rounded-lg bg-[#EFF6FF] text-[#0052CC] text-xs font-bold mb-2.5">
                  {product.category}
                </span>
              )}
              <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#0B1320] tracking-tight leading-tight">
                {product.name}
              </h1>
              <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
                {product.description || product.shortDescription}
              </p>
            </div>

            {/* Single Clean Primary Action: Place Order */}
            <div className="pt-1">
              <a
                href={orderWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto sm:min-w-[260px] py-3.5 px-7 rounded-lg bg-[#0052CC] hover:bg-[#003D99] text-white text-sm sm:text-base font-bold shadow-md shadow-blue-700/20 transition-all inline-flex items-center justify-center gap-2.5 group"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>Place Order</span>
                <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>

            {/* Key Specifications */}
            {verifiedSpecs.length > 0 && (
              <div className="pt-2">
                <h2 className="text-sm font-bold text-[#0B1320] mb-3 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#0052CC]" />
                  <span>Key Specifications</span>
                </h2>
                <div className="border border-slate-200 rounded-2xl overflow-hidden divide-y divide-slate-200 text-sm bg-[#F8FAFC]">
                  {verifiedSpecs.map(([key, val]) => (
                    <div key={key} className="grid grid-cols-1 sm:grid-cols-3 p-3.5 gap-1">
                      <span className="font-semibold text-slate-700 sm:col-span-1">{key}</span>
                      <span className="text-slate-600 sm:col-span-2">{String(val)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
