'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  FileText,
  Layers,
  Calculator,
  AlertTriangle,
  RefreshCw,
  Plus,
  Package,
  Inbox,
  ArrowUpRight,
  Phone,
} from 'lucide-react';
import { initialProducts } from '@/lib/data/initialData';
import { useAdminHeader } from '@/context/AdminHeaderContext';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalCategories: 0,
    pendingQuotations: 0,
    lowStock: 0,
  });

  const [products, setProducts] = useState<any[]>(initialProducts);
  const [enquiries, setEnquiries] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const { setTitle, setActions } = useAdminHeader();

  async function loadDashboardData() {
    setLoading(true);
    try {
      const res = await fetch('/api/stats');
      const data = await res.json();
      if (data.success) {
        if (data.stats) setStats(data.stats);
        if (data.recentProducts) {
          setProducts(data.recentProducts);
        }
        if (Array.isArray(data.recentEnquiries)) {
          setEnquiries(data.recentEnquiries);
        }
      }
    } catch (err) {
      console.error('Failed to load stats:', err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDashboardData();
  }, []);

  // Register title and action buttons in layout top header
  useEffect(() => {
    setTitle('Dashboard');
    setActions(
      <div className="flex items-center space-x-1.5 sm:space-x-2">
        <button
          onClick={loadDashboardData}
          disabled={loading}
          className="p-2 text-slate-600 hover:text-slate-900 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors shadow-2xs cursor-pointer"
          title="Refresh Data"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-[#0052CC]' : ''}`} />
        </button>
        <Link
          href="/admin/products"
          className="flex items-center space-x-1.5 px-2.5 sm:px-3.5 py-2 bg-[#0052CC] hover:bg-[#003D99] text-white text-xs font-bold rounded-lg shadow-sm transition-colors whitespace-nowrap"
        >
          <Plus className="w-4 h-4 shrink-0" />
          <span className="hidden sm:inline">Add Product</span>
          <span className="sm:hidden">Add</span>
        </Link>
      </div>
    );

    return () => {
      setActions(null);
    };
  }, [loading]);

  const statCards = [
    {
      label: 'Total Products',
      value: stats.totalProducts,
      Icon: FileText,
      iconClass: 'bg-blue-50 text-blue-600 ring-blue-100',
      accent: 'from-blue-500 to-blue-600',
      href: '/admin/products',
    },
    {
      label: 'Categories',
      value: stats.totalCategories,
      Icon: Layers,
      iconClass: 'bg-emerald-50 text-emerald-600 ring-emerald-100',
      accent: 'from-emerald-500 to-emerald-600',
      href: '/admin/categories',
    },
    {
      label: 'Pending Quotes',
      value: stats.pendingQuotations,
      Icon: Calculator,
      iconClass: 'bg-amber-50 text-amber-600 ring-amber-100',
      accent: 'from-amber-500 to-amber-600',
      href: '/admin/quotations',
    },
    {
      label: 'Low Stock',
      value: stats.lowStock,
      Icon: AlertTriangle,
      iconClass: 'bg-red-50 text-red-600 ring-red-100',
      accent: 'from-red-500 to-red-600',
      href: '/admin/inventory',
    },
  ];

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const today = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const enquiryStatusClass: Record<string, string> = {
    Pending: 'bg-amber-100 text-amber-700',
    Quoted: 'bg-blue-100 text-blue-700',
    'In Progress': 'bg-indigo-100 text-indigo-700',
    Contacted: 'bg-emerald-100 text-emerald-700',
    Closed: 'bg-slate-200 text-slate-700',
  };

  return (
    <div className="lg:h-full lg:overflow-y-auto space-y-5 sm:space-y-6 lg:pr-1 animate-fadeIn pb-6">
      {/* WELCOME BANNER */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#061838] via-[#0B2B68] to-[#0052CC] text-white px-5 py-5 sm:px-8 sm:py-7 shadow-lg">
        <div className="absolute -top-16 -right-10 w-56 h-56 rounded-full bg-sky-400/20 blur-3xl" />
        <div className="absolute -bottom-20 right-1/3 w-56 h-56 rounded-full bg-blue-300/10 blur-3xl" />
        <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-sky-200/90 tracking-wide">{today}</p>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight mt-1">
              {greeting}, Admin
            </h2>
            <p className="text-sm text-blue-100/90 mt-1">
              Here&apos;s what&apos;s happening across your catalogue today.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/admin/enquiries"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold transition-colors"
            >
              <Inbox className="w-4 h-4" />
              View Enquiries
            </Link>
            <Link
              href="/admin/quotations"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white text-[#0B2B68] hover:bg-sky-50 text-xs font-bold transition-colors shadow-sm"
            >
              <Calculator className="w-4 h-4" />
              New Quotation
            </Link>
          </div>
        </div>
      </div>

      {/* TOP 4 STATS CARDS (2x2 on Mobile, 4x1 on Desktop) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
        {statCards.map(({ label, value, Icon, iconClass, accent, href }) => (
          <Link
            key={label}
            href={href}
            className="group relative overflow-hidden bg-white rounded-xl p-3.5 sm:p-5 border border-slate-200 shadow-2xs hover:shadow-lg hover:-translate-y-0.5 hover:border-blue-200 transition-all"
          >
            <span className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${accent} opacity-80`} />
            <div className="flex items-start justify-between gap-2">
              <div
                className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl ring-1 ${iconClass} flex items-center justify-center shrink-0`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-300 group-hover:text-[#0052CC] transition-colors" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 mt-3 leading-none tracking-tight">
              {value}
            </h3>
            <p className="text-[11px] sm:text-xs font-semibold text-slate-500 mt-1.5 truncate">
              {label}
            </p>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 sm:gap-6">
      {/* RECENT ENQUIRIES */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs p-4 sm:p-6 xl:order-2">
        <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-100">
          <h3 className="text-base font-bold text-slate-900">Recent Enquiries</h3>
          <Link href="/admin/enquiries" className="text-xs font-bold text-[#0052CC] hover:text-[#003D99]">
            View All
          </Link>
        </div>
        {enquiries.length === 0 ? (
          <div className="py-10 text-center flex flex-col items-center text-slate-500">
            <Inbox className="w-9 h-9 text-slate-300 mb-2" />
            <p className="text-xs font-medium">No enquiries yet</p>
          </div>
        ) : (
          <ul className="divide-y divide-slate-100">
            {enquiries.slice(0, 6).map((enq) => (
              <li key={enq._id} className="py-3 flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-[#EFF6FF] text-[#0052CC] text-xs font-bold flex items-center justify-center shrink-0">
                  {(enq.customerName || '?').slice(0, 1).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-bold text-slate-900 truncate">{enq.customerName}</p>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                        enquiryStatusClass[enq.status] || 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {enq.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 truncate mt-0.5">{enq.productRequired}</p>
                  {enq.phone && (
                    <p className="text-[11px] text-slate-400 mt-0.5 inline-flex items-center gap-1">
                      <Phone className="w-3 h-3" />
                      {enq.phone}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* RECENT PRODUCTS SHOWCASE (Responsive Card Grid) */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs p-4 sm:p-6 xl:col-span-2 xl:order-1">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-100">
          <h3 className="text-base font-bold text-slate-900">Recent Products</h3>
          <Link
            href="/admin/products"
            className="text-xs font-bold text-[#0052CC] hover:text-[#003D99]"
          >
            View Catalogue
          </Link>
        </div>

        {products.length === 0 ? (
          <div className="py-12 text-center flex flex-col items-center text-slate-500">
            <Package className="w-9 h-9 text-slate-300 mb-2" />
            <p className="text-xs font-medium">No products added yet</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {products.slice(0, 6).map((prod, idx) => {
              const imageSrc =
                prod.images && prod.images.length > 0 ? prod.images[0] : '/images/logo.png';
              const isLowStock = prod.stockStatus === 'Low Stock';

              return (
                <div
                  key={prod.slug || idx}
                  className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#F8FAFC]/80 hover:bg-slate-50 transition-colors border border-slate-200/80"
                >
                  <div className="flex items-center space-x-3 min-w-0">
                    <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-slate-100 shrink-0 border border-slate-200">
                      <Image
                        src={imageSrc}
                        alt={prod.name}
                        fill
                        className="object-cover"
                        onError={(e: any) => {
                          e.target.src = '/images/logo.png';
                        }}
                      />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 leading-tight truncate">
                        {prod.name}
                      </h4>
                      <p className="text-[11px] text-slate-500 mt-0.5 truncate">{prod.category}</p>
                    </div>
                  </div>

                  <span
                    className={`text-[10px] sm:text-[11px] font-bold px-2.5 py-0.5 rounded-full shrink-0 ${
                      isLowStock ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700'
                    }`}
                  >
                    {prod.stockStatus || 'In Stock'}
                  </span>
                </div>
              );
            })}
          </div>
        )}

        <div className="mt-5 pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <Link
            href="/admin/products"
            className="py-2.5 px-4 bg-[#0052CC] hover:bg-[#003D99] text-white text-xs font-bold rounded-lg text-center transition-colors"
          >
            Manage Products
          </Link>
          <Link
            href="/admin/inventory"
            className="py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-lg text-center transition-colors"
          >
            Manage Inventory Levels
          </Link>
          <Link
            href="/admin/quotations"
            className="py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-lg text-center transition-colors"
          >
            Manage Quotations
          </Link>
        </div>
      </div>
      </div>
    </div>
  );
}
