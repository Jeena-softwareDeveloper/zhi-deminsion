'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Package } from 'lucide-react';

interface ProductImageGalleryProps {
  name: string;
  images: string[];
}

export function ProductImageGallery({ name, images }: ProductImageGalleryProps) {
  const [selectedImage, setSelectedImage] = useState<string>(images[0] || '');
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setSelectedImage(images[0] || '');
  }, [images]);

  useEffect(() => {
    setImgError(false);
  }, [selectedImage]);

  return (
    <div className="lg:col-span-6 space-y-3 sm:space-y-4">
      <div className="relative h-80 sm:h-[420px] lg:h-[500px] w-full rounded-2xl overflow-hidden bg-[#F8FAFC] border border-slate-200 shadow-xs">
        {selectedImage && !imgError ? (
          <Image
            src={selectedImage}
            alt={name}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            onError={() => setImgError(true)}
            className="object-contain p-2 sm:p-3"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 gap-2">
            <Package className="w-12 h-12" />
            <span className="text-xs font-medium">Product photograph</span>
          </div>
        )}
      </div>

      {images.length > 1 && (
        <div className="flex items-center space-x-3 overflow-x-auto pb-1">
          {images.map((img, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setSelectedImage(img)}
              className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 bg-[#F8FAFC] transition-all shrink-0 cursor-pointer ${
                selectedImage === img
                  ? 'border-[#0052CC]'
                  : 'border-slate-200 opacity-75 hover:opacity-100'
              }`}
            >
              <Image
                src={img}
                alt={`${name} view ${idx + 1}`}
                fill
                sizes="80px"
                className="object-contain p-0.5"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
