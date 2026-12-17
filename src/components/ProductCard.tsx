'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Package, ArrowRight } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { getProductWhatsAppUrl } from '@/lib/brand';

export interface ProductCardData {
  name: string;
  slug: string;
  category: string;
  shortDescription?: string;
  description?: string;
  images?: string[];
  specifications?: Record<string, string>;
}

interface ProductCardProps {
  product: ProductCardData;
}

/**
 * Standard ZHI DIMENSION product card showing verified info and Enquiry / View Details actions.
 */
export function ProductCard({ product }: ProductCardProps) {
  const imageSrc = product.images && product.images.length > 0 ? product.images[0] : '';
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [imageSrc]);

  const specs = product.specifications ? Object.entries(product.specifications).slice(0, 3) : [];

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-[#0052CC]/40 hover:shadow-lg transition-all flex flex-col">
      {/* Actual Product Photograph */}
      <Link href={`/products/${product.slug}`} className="relative h-64 sm:h-72 w-full bg-[#F8FAFC] overflow-hidden block border-b border-slate-100">
        {imageSrc && !imgError ? (
          <Image
            src={imageSrc}
            alt={`${product.name} - ${product.category}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            onError={() => setImgError(true)}
            className="object-contain p-2"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 gap-2">
            <Package className="w-10 h-10" />
            <span className="text-xs font-medium">Product photograph</span>
          </div>
        )}
        <span className="absolute top-3 left-3 bg-[#0B1320]/90 text-white px-3 py-1 rounded-full text-[11px] font-semibold">
          {product.category}
        </span>
      </Link>

      {/* Product Details */}
      <div className="p-4 sm:p-5 lg:p-6 flex-1 flex flex-col justify-between space-y-4 sm:space-y-5">
        <div>
          <Link href={`/products/${product.slug}`} className="block group">
            <h3 className="text-lg font-bold text-[#0B1320] group-hover:text-[#0052CC] transition-colors">
              {product.name}
            </h3>
          </Link>

          <p className="text-sm font-medium text-slate-700 mt-2 line-clamp-3 leading-relaxed">
            {product.shortDescription || product.description}
          </p>

          {specs.length > 0 && (
            <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5">
              {specs.map(([key, value]) => (
                <div key={key} className="flex items-center justify-between text-xs gap-2">
                  <span className="font-bold text-[#0B1320]">{key}</span>
                  <span className="text-slate-800 font-medium text-right">{String(value)}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Product Card Actions (Direct WhatsApp Enquiry & View Details) */}
        <div className="pt-4 border-t border-slate-100 grid grid-cols-2 gap-2">
          <a
            href={getProductWhatsAppUrl(product.name, product.category)}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2.5 px-3 bg-[#0052CC] hover:bg-[#003D99] text-white text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-1.5"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
            <span>Enquiry</span>
          </a>
          <Link
            href={`/products/${product.slug}`}
            className="py-2.5 px-3 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-1"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
