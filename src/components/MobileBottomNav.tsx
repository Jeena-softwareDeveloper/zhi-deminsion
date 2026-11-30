'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Package, MoreHorizontal, X } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { getWhatsAppUrl } from '@/lib/brand';

export function MobileBottomNav() {
  const pathname = usePathname();
  const [moreOpen, setMoreOpen] = useState(false);

  const isHome = pathname === '/';
  const isProducts = pathname.startsWith('/products');
  const isAbout = pathname.startsWith('/about');
  const isContact = pathname.startsWith('/contact');

  return (
    <>
      {/* More Menu Overlay */}
      {moreOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/20 lg:hidden"
          onClick={() => setMoreOpen(false)}
        />
      )}

      {/* More Popup */}
      {moreOpen && (
        <div className="fixed bottom-16 left-4 right-4 z-50 bg-white rounded-xl shadow-2xl border border-slate-200 p-3 lg:hidden animate-fadeIn">
          <div className="flex items-center justify-between mb-2 px-1">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Menu</span>
            <button
              onClick={() => setMoreOpen(false)}
              className="w-7 h-7 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-0.5">
            {[
              { label: 'About Us', href: '/about', active: isAbout },
              { label: 'Industries', href: '/products?category=Industrial', active: false },
              { label: 'Contact Us', href: '/contact', active: isContact },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMoreOpen(false)}
                className={`block px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                  item.active
                    ? 'bg-[#EFF6FF] text-[#0052CC]'
                    : 'text-slate-700 hover:bg-slate-50 hover:text-[#0052CC]'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-2 pt-2 border-t border-slate-100 flex flex-wrap items-center gap-x-2 gap-y-1 px-3.5 py-1 text-xs text-slate-500">
            <Link href="/privacy-policy" onClick={() => setMoreOpen(false)} className="hover:text-[#0052CC]">
              Privacy Policy
            </Link>
            <span>·</span>
            <Link href="/terms" onClick={() => setMoreOpen(false)} className="hover:text-[#0052CC]">
              Terms &amp; Conditions
            </Link>
            <span>·</span>
            <Link href="/disclaimer" onClick={() => setMoreOpen(false)} className="hover:text-[#0052CC]">
              Disclaimer
            </Link>
          </div>
        </div>
      )}

      {/* Bottom Tab Bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-200 shadow-lg lg:hidden flex items-center justify-around px-2 py-1">
        {/* Home */}
        <Link
          href="/"
          className={`flex flex-col items-center gap-0.5 px-4 py-1.5 rounded-lg transition-colors min-w-[56px] ${
            isHome ? 'text-[#0052CC]' : 'text-slate-500 hover:text-[#0052CC]'
          }`}
        >
          <Home className={`w-5 h-5 ${isHome ? 'fill-[#0052CC]/10' : ''}`} />
          <span className="text-[10px] font-semibold">Home</span>
        </Link>

        {/* Products */}
        <Link
          href="/products"
          className={`flex flex-col items-center gap-0.5 px-4 py-1.5 rounded-lg transition-colors min-w-[56px] ${
            isProducts ? 'text-[#0052CC]' : 'text-slate-500 hover:text-[#0052CC]'
          }`}
        >
          <Package className={`w-5 h-5 ${isProducts ? 'fill-[#0052CC]/10' : ''}`} />
          <span className="text-[10px] font-semibold">Products</span>
        </Link>

        {/* WhatsApp */}
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-0.5 px-4 py-1.5 rounded-lg transition-colors min-w-[56px] text-[#157B3F] hover:text-[#116433]"
        >
          <span className="w-5 h-5 flex items-center justify-center">
            <WhatsAppIcon className="w-5 h-5" />
          </span>
          <span className="text-[10px] font-semibold">Enquire</span>
        </a>

        {/* More */}
        <button
          type="button"
          onClick={() => setMoreOpen((prev) => !prev)}
          className={`flex flex-col items-center gap-0.5 px-4 py-1.5 rounded-lg transition-colors min-w-[56px] cursor-pointer ${
            moreOpen ? 'text-[#0052CC]' : 'text-slate-500 hover:text-[#0052CC]'
          }`}
        >
          <MoreHorizontal className="w-5 h-5" />
          <span className="text-[10px] font-semibold">More</span>
        </button>
      </nav>
    </>
  );
}
