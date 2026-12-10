'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ZhiLogo } from './ZhiLogo';
import { WhatsAppIcon } from './WhatsAppIcon';
import {
  ChevronDown,
  Search,
} from 'lucide-react';
import { DEFAULT_NAV_CATEGORIES, fetchActiveNavCategories, getWhatsAppUrl } from '@/lib/brand';

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [productsMenuOpen, setProductsMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [navCategories, setNavCategories] = useState(DEFAULT_NAV_CATEGORIES);

  useEffect(() => {
    fetchActiveNavCategories().then(setNavCategories);
  }, []);

  useEffect(() => {
    setMobileSearchOpen(false);
  }, [pathname]);

  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleMobileSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchTerm.trim();
    setMobileSearchOpen(false);
    router.push(q ? `/products?search=${encodeURIComponent(q)}` : '/products');
  };

  const isHome = pathname === '/';
  const isAbout = pathname.startsWith('/about');
  const isProducts = pathname.startsWith('/products');
  const isContact = pathname.startsWith('/contact');

  return (
    <header
      className={`sticky top-0 z-50 backdrop-blur-md border-b transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 border-slate-200 shadow-[0_6px_24px_-12px_rgba(11,30,70,0.25)]'
          : 'bg-white/95 border-slate-200/80 shadow-xs'
      }`}
    >
      {/* Main White Navigation Bar */}
      <div className="max-w-[1520px] mx-auto px-3 sm:px-6 lg:px-10 h-[66px] sm:h-[68px] flex items-center justify-between gap-3 lg:gap-6">
        <ZhiLogo variant="light" />

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-7">
          <Link
            href="/"
            className={`text-sm font-semibold whitespace-nowrap transition-colors relative py-1.5 ${isHome ? 'text-[#0052CC]' : 'text-slate-700 hover:text-[#0052CC]'
              }`}
          >
            Home
            {isHome && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0052CC] rounded-full" />
            )}
          </Link>

          <Link
            href="/about"
            className={`text-sm font-semibold whitespace-nowrap transition-colors relative py-1.5 ${isAbout ? 'text-[#0052CC]' : 'text-slate-700 hover:text-[#0052CC]'
              }`}
          >
            About Us
            {isAbout && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0052CC] rounded-full" />
            )}
          </Link>

          {/* Our Products Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setProductsMenuOpen(true)}
            onMouseLeave={() => setProductsMenuOpen(false)}
          >
            <Link
              href="/products"
              className={`text-sm font-semibold whitespace-nowrap transition-colors relative py-1.5 inline-flex items-center gap-1 ${isProducts ? 'text-[#0052CC]' : 'text-slate-700 hover:text-[#0052CC]'
                }`}
            >
              <span>Our Products</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${productsMenuOpen ? 'rotate-180' : ''}`} />
              {isProducts && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0052CC] rounded-full" />
              )}
            </Link>

            {productsMenuOpen && (
              <div className="absolute left-0 top-full pt-2 w-56 z-50 animate-fadeIn">
                <div className="bg-white rounded-xl shadow-xl border border-slate-200 py-2">
                  {navCategories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={cat.href}
                      onClick={() => setProductsMenuOpen(false)}
                      className="block px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-[#EFF6FF] hover:text-[#0052CC] transition-colors"
                    >
                      {cat.name}
                    </Link>
                  ))}
                  <div className="my-1 border-t border-slate-100" />
                  <Link
                    href="/products"
                    onClick={() => setProductsMenuOpen(false)}
                    className="block px-4 py-2 text-xs font-bold text-[#0052CC] hover:bg-[#EFF6FF] transition-colors"
                  >
                    View All Products
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/contact"
            className={`text-sm font-semibold whitespace-nowrap transition-colors relative py-1.5 ${isContact ? 'text-[#0052CC]' : 'text-slate-700 hover:text-[#0052CC]'
              }`}
          >
            Contact Us
            {isContact && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0052CC] rounded-full" />
            )}
          </Link>
        </nav>

        {/* Right Primary WhatsApp CTA (Desktop) */}
        <div className="hidden lg:flex items-center shrink-0">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 bg-[#157B3F] hover:bg-[#116433] text-white text-[13px] font-bold rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap shadow-sm"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>Enquire Now</span>
          </a>
        </div>

        {/* Mobile Right-Side Search Icon Button */}
        <div className="lg:hidden flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileSearchOpen((prev) => !prev);
            }}
            aria-label="Search products"
            aria-expanded={mobileSearchOpen}
            className={`w-10 h-10 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${mobileSearchOpen
              ? 'bg-[#EFF6FF] border-[#0052CC] text-[#0052CC]'
              : 'bg-white border-slate-200 text-[#0B1E46] hover:bg-slate-50'
              }`}
          >
            <Search className="w-4 h-4" />
          </button>
        </div>
      </div>

      {mobileSearchOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-[#F8FAFC] px-4 py-3 animate-fadeIn">
          <form onSubmit={handleMobileSearchSubmit} className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                autoFocus
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search ZHI DIMENSION products..."
                className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#0052CC]"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 bg-[#0052CC] hover:bg-[#003D99] text-white text-xs font-bold rounded-lg transition-colors cursor-pointer shrink-0"
            >
              Search
            </button>
          </form>
        </div>
      )}

    </header>
  );
}
