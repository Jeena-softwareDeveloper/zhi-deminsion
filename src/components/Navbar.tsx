'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ZhiLogo } from './ZhiLogo';
import { WhatsAppIcon } from './WhatsAppIcon';
import {
  MapPin,
  Phone,
  Clock,
  Mail,
  ChevronDown,
  Instagram,
  Linkedin,
  Youtube,
  Menu,
  X,
  Search,
} from 'lucide-react';
import { BRAND_INFO, DEFAULT_NAV_CATEGORIES, fetchActiveNavCategories, getWhatsAppUrl } from '@/lib/brand';

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [productsMenuOpen, setProductsMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [navCategories, setNavCategories] = useState(DEFAULT_NAV_CATEGORIES);

  useEffect(() => {
    fetchActiveNavCategories().then(setNavCategories);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setMobileSearchOpen(false);
  }, [pathname]);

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
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      {/* Top Dark Navy Contact Info Bar */}
      <div className="bg-[#092456] text-slate-100 text-[10px] sm:text-xs border-b border-blue-950/60">
        <div className="max-w-[1520px] mx-auto px-3 sm:px-6 lg:px-10 min-h-[34px] py-1.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 font-medium min-w-0">
            <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-blue-300 shrink-0" />
            <span className="truncate">{BRAND_INFO.location}</span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <div className="hidden md:flex items-center gap-1.5 text-slate-200 whitespace-nowrap">
              <Clock className="w-3.5 h-3.5 text-blue-300 shrink-0" />
              <span>{BRAND_INFO.hours}</span>
            </div>

            <span className="hidden md:inline-block h-3.5 w-px bg-white/20" />

            <a
              href={`tel:${BRAND_INFO.whatsappNumber}`}
              className="inline-flex items-center gap-1 sm:gap-1.5 hover:text-white transition-colors font-medium whitespace-nowrap"
            >
              <Phone className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-blue-300 shrink-0" />
              <span>{BRAND_INFO.phoneDisplay}</span>
            </a>

            <span className="hidden sm:inline-block h-3.5 w-px bg-white/20" />

            <a
              href={`mailto:${BRAND_INFO.email}`}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-white transition-colors font-medium whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5 text-blue-300 shrink-0" />
              <span>{BRAND_INFO.email}</span>
            </a>

            <span className="hidden lg:inline-block h-3.5 w-px bg-white/20" />

            <div className="hidden lg:flex items-center gap-3 text-slate-200">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="hover:text-white transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="hover:text-white transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="hover:text-white transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main White Navigation Bar */}
      <div className="max-w-[1520px] mx-auto px-3 sm:px-6 lg:px-10 h-[66px] sm:h-[68px] flex items-center justify-between gap-3 lg:gap-6">
        <ZhiLogo variant="light" />

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-7">
          <Link
            href="/"
            className={`text-sm font-semibold whitespace-nowrap transition-colors relative py-1.5 ${
              isHome ? 'text-[#0052CC]' : 'text-slate-700 hover:text-[#0052CC]'
            }`}
          >
            Home
            {isHome && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0052CC] rounded-full" />
            )}
          </Link>

          <Link
            href="/about"
            className={`text-sm font-semibold whitespace-nowrap transition-colors relative py-1.5 ${
              isAbout ? 'text-[#0052CC]' : 'text-slate-700 hover:text-[#0052CC]'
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
              className={`text-sm font-semibold whitespace-nowrap transition-colors relative py-1.5 inline-flex items-center gap-1 ${
                isProducts ? 'text-[#0052CC]' : 'text-slate-700 hover:text-[#0052CC]'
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
            href="/products?category=Industrial"
            className="text-sm font-semibold whitespace-nowrap text-slate-700 hover:text-[#0052CC] transition-colors py-1.5"
          >
            Industries
          </Link>

          <Link
            href="/contact"
            className={`text-sm font-semibold whitespace-nowrap transition-colors relative py-1.5 ${
              isContact ? 'text-[#0052CC]' : 'text-slate-700 hover:text-[#0052CC]'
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
            <span>Enquire for Bulk Orders</span>
          </a>
        </div>

        {/* Mobile Right-Side Search & Menu Icon Buttons */}
        <div className="lg:hidden flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileSearchOpen((prev) => !prev);
              setMobileMenuOpen(false);
            }}
            aria-label="Search products"
            aria-expanded={mobileSearchOpen}
            className={`w-10 h-10 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
              mobileSearchOpen
                ? 'bg-[#EFF6FF] border-[#0052CC] text-[#0052CC]'
                : 'bg-white border-slate-200 text-[#0B1E46] hover:bg-slate-50'
            }`}
          >
            <Search className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen((prev) => !prev);
              setMobileSearchOpen(false);
            }}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className={`w-10 h-10 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
              mobileMenuOpen
                ? 'bg-[#EFF6FF] border-[#0052CC] text-[#0052CC]'
                : 'bg-white border-slate-200 text-[#0B1E46] hover:bg-slate-50'
            }`}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Inline Search Bar */}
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

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white shadow-lg animate-fadeIn">
          <nav className="max-w-[1520px] mx-auto px-4 py-4 space-y-1">
            {[
              { label: 'Home', href: '/', active: isHome },
              { label: 'About Us', href: '/about', active: isAbout },
              { label: 'Our Products', href: '/products', active: isProducts },
              { label: 'Industries', href: '/products?category=Industrial', active: false },
              { label: 'Contact Us', href: '/contact', active: isContact },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                  item.active
                    ? 'bg-[#EFF6FF] text-[#0052CC]'
                    : 'text-slate-700 hover:bg-slate-50 hover:text-[#0052CC]'
                }`}
              >
                {item.label}
              </Link>
            ))}

            <div className="pt-3 mt-2 border-t border-slate-100">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-3 px-4 bg-[#157B3F] hover:bg-[#116433] text-white text-sm font-bold rounded-lg transition-colors inline-flex items-center justify-center gap-2 shadow-sm"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Enquire for Bulk Orders</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
