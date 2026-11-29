'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  MessageCircle,
  Loader2,
  FileText,
  Package,
  Layers,
} from 'lucide-react';
import { initialProducts } from '@/lib/data/initialData';
import { getProductWhatsAppUrl, getIndividualOrderWhatsAppUrl } from '@/lib/brand';

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const [product, setProduct] = useState<any>(null);
  const [selectedImage, setSelectedImage] = useState<string>('');
  const [imgError, setImgError] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setImgError(false);
  }, [selectedImage]);

  useEffect(() => {
    async function loadProduct() {
      setLoading(true);
      try {
        const res = await fetch(`/api/products/${slug}`);
        const data = await res.json();
        if (data.success && data.product) {
          setProduct(data.product);
          setSelectedImage(data.product.images?.[0] || '');
        } else {
          const found = initialProducts.find((p) => p.slug === slug);
          if (found) {
            setProduct(found);
            setSelectedImage(found.images?.[0] || '');
          }
        }
      } catch {
        const found = initialProducts.find((p) => p.slug === slug);
        if (found) {
          setProduct(found);
          setSelectedImage(found.images?.[0] || '');
        }
      } finally {
        setLoading(false);
      }
    }

    if (slug) {
      loadProduct();
    }
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen py-24 flex flex-col items-center justify-center text-slate-500">
        <Loader2 className="w-8 h-8 animate-spin text-[#0052CC] mb-2" />
        <p className="text-sm font-medium">Loading product details...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen py-24 text-center px-4">
        <h1 className="text-2xl font-bold text-[#0B1320]">Product Not Found</h1>
        <p className="text-slate-600 text-sm mt-2">
          The requested product could not be found in our approved catalogue.
        </p>
        <Link
          href="/products"
          className="mt-5 inline-block px-6 py-2.5 bg-[#0052CC] text-white rounded-xl text-sm font-semibold"
        >
          Back to Our Products
        </Link>
      </div>
    );
  }

  const verifiedSpecs = product.specifications
    ? Object.entries(product.specifications).filter(([, val]) => String(val).trim() !== '')
    : [];
  const bulkWhatsappHref = getProductWhatsAppUrl(product.name, product.category);
  const individualWhatsappHref = getIndividualOrderWhatsAppUrl(product.name, product.category);

  return (
    <div className="bg-white min-h-screen py-5 sm:py-8 lg:py-10">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* Left Column: Clean Unobstructed Product Image Gallery */}
          <div className="lg:col-span-6 space-y-3 sm:space-y-4">
            <div className="relative h-72 sm:h-[400px] lg:h-[480px] w-full rounded-2xl overflow-hidden bg-[#F8FAFC] border border-slate-200 shadow-xs">
              {selectedImage && !imgError ? (
                <Image
                  src={selectedImage}
                  alt={product.name}
                  fill
                  priority
                  onError={() => setImgError(true)}
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 gap-2">
                  <Package className="w-12 h-12" />
                  <span className="text-xs font-medium">Product photograph</span>
                </div>
              )}
            </div>

            {product.images && product.images.length > 1 && (
              <div className="flex items-center space-x-3 overflow-x-auto pb-1">
                {product.images.map((img: string, idx: number) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImage(img)}
                    className={`relative w-20 h-16 rounded-xl overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                      selectedImage === img
                        ? 'border-[#0052CC]'
                        : 'border-slate-200 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <Image src={img} alt={`${product.name} ${idx + 1}`} fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Product Info, Bulk Order / Individual Order Actions & Specs */}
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

            {/* Order Options: Only Bulk Order & Individual Order */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              <a
                href={bulkWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col justify-between p-4 sm:p-5 rounded-2xl bg-[#0052CC] hover:bg-[#003D99] text-white shadow-md shadow-blue-700/15 transition-all group"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-base font-extrabold tracking-tight">Bulk Order</span>
                  <Layers className="w-5 h-5 text-blue-200 shrink-0" />
                </div>
                <p className="text-xs text-blue-100 leading-snug mb-3">
                  Commercial &amp; wholesale volume enquiries directly on WhatsApp.
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white">
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>Order via WhatsApp</span>
                </span>
              </a>

              <a
                href={individualWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col justify-between p-4 sm:p-5 rounded-2xl bg-white hover:bg-[#EFF6FF] text-[#0B1320] border-2 border-[#0052CC] transition-all group"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-base font-extrabold tracking-tight text-[#0B1E46]">
                    Direct Unit Order
                  </span>
                  <Package className="w-5 h-5 text-[#0052CC] shrink-0" />
                </div>
                <p className="text-xs text-slate-600 leading-snug mb-3">
                  Order a single unit or product sample directly with our team.
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0052CC]">
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>Order 1 Unit on WhatsApp</span>
                </span>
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
