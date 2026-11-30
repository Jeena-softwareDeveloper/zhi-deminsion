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
      iconClass: 'bg-blue-50 text-blue-600',
      href: '/admin/products',
    },
    {
      label: 'Categories',
      value: stats.totalCategories,
      Icon: Layers,
      iconClass: 'bg-emerald-50 text-emerald-600',
      href: '/admin/categories',
    },
    {
      label: 'Pending Quotes',
      value: stats.pendingQuotations,
      Icon: Calculator,
      iconClass: 'bg-amber-50 text-amber-600',
      href: '/admin/quotations',
    },
    {
      label: 'Low Stock',
      value: stats.lowStock,
      Icon: AlertTriangle,
      iconClass: 'bg-red-50 text-red-600',
      href: '/admin/inventory',
    },
  ];

  return (
    <div className="lg:h-full lg:overflow-y-auto space-y-5 sm:space-y-6 lg:pr-1 animate-fadeIn pb-6">
      {/* TOP 4 STATS CARDS (2x2 on Mobile, 4x1 on Desktop) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
        {statCards.map(({ label, value, Icon, iconClass, href }) => (
          <Link
            key={label}
            href={href}
            className="bg-white rounded-xl p-3.5 sm:p-5 lg:p-6 border border-slate-200 shadow-2xs hover:shadow-md hover:border-blue-200 transition-all flex items-center gap-3 sm:gap-4"
          >
            <div
              className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl ${iconClass} flex items-center justify-center shrink-0`}
            >
              <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] sm:text-xs font-semibold text-slate-600 truncate">
                {label}
              </p>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-0.5 leading-tight">
                {value}
              </h3>
            </div>
          </Link>
        ))}
      </div>

      {/* RECENT PRODUCTS SHOWCASE (Responsive Card Grid) */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs p-4 sm:p-6">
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
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3.5">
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
  );
}
