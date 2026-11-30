'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  FileText,
  Mail,
  Calculator,
  AlertTriangle,
  RefreshCw,
  Plus,
  X,
  Phone,
  MessageSquare,
  LayoutGrid,
  Table as TableIcon,
  Calendar,
  Package,
  Inbox,
} from 'lucide-react';
import { initialEnquiries, initialProducts } from '@/lib/data/initialData';
import { useAdminHeader } from '@/context/AdminHeaderContext';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalEnquiries: 0,
    pendingQuotations: 0,
    lowStock: 0,
  });

  const [enquiries, setEnquiries] = useState<any[]>(initialEnquiries);
  const [products, setProducts] = useState<any[]>(initialProducts);
  const [loading, setLoading] = useState(false);
  const [enquiriesView, setEnquiriesView] = useState<'cards' | 'table'>('cards');

  // Modal for Viewing / Managing an Enquiry
  const [selectedEnquiry, setSelectedEnquiry] = useState<any>(null);
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);

  const { setTitle, setActions } = useAdminHeader();

  async function loadDashboardData() {
    setLoading(true);
    try {
      const res = await fetch('/api/stats');
      const data = await res.json();
      if (data.success) {
        if (data.stats) setStats(data.stats);
        if (data.recentEnquiries) {
          setEnquiries(data.recentEnquiries);
        }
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

  const handleUpdateStatus = async (enquiryId: string, newStatus: string) => {
    setIsUpdatingStatus(true);
    try {
      const res = await fetch(`/api/enquiries/${enquiryId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        setEnquiries((prev) =>
          prev.map((e) => (e._id === enquiryId ? { ...e, status: newStatus } : e))
        );
        if (selectedEnquiry && selectedEnquiry._id === enquiryId) {
          setSelectedEnquiry({ ...selectedEnquiry, status: newStatus });
        }
      }
    } catch (err) {
      console.error('Status update failed:', err);
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      Pending: 'bg-amber-100 text-amber-800 border-amber-200',
      Quoted: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      'In Progress': 'bg-blue-100 text-blue-800 border-blue-200',
      Contacted: 'bg-sky-100 text-sky-800 border-sky-200',
    };
    return (
      <span
        className={`px-2.5 py-0.5 text-[11px] font-bold rounded-full border shrink-0 ${
          styles[status] || 'bg-slate-100 text-slate-800 border-slate-200'
        }`}
      >
        {status}
      </span>
    );
  };

  const formatDateDisplay = (dateStr: any) => {
    if (!dateStr) return 'Recent';
    try {
      const d = new Date(dateStr);
      return d.toISOString().split('T')[0];
    } catch {
      return 'Recent';
    }
  };

  const statCards = [
    {
      label: 'Total Products',
      value: stats.totalProducts,
      Icon: FileText,
      iconClass: 'bg-blue-50 text-blue-600',
      href: '/admin/products',
    },
    {
      label: 'Total Enquiries',
      value: stats.totalEnquiries,
      Icon: Mail,
      iconClass: 'bg-emerald-50 text-emerald-600',
      href: '/admin/enquiries',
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

  const recentEnquiriesList = enquiries.slice(0, 6);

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

      {/* MAIN SECTION: Recent Enquiries (Card Layout default + Table toggle) + Recent Products */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
        {/* RECENT ENQUIRIES (Left 8 cols) */}
        <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
          <div className="px-4 py-3.5 sm:px-6 sm:py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2.5">
            <h3 className="text-base font-bold text-slate-900">Recent Enquiries</h3>

            <div className="flex items-center gap-2.5 sm:gap-3">
              {/* Desktop View Switcher: Card Layout default */}
              <div className="hidden md:flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200">
                <button
                  type="button"
                  onClick={() => setEnquiriesView('cards')}
                  className={`px-2 py-1 rounded-md text-[11px] font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer ${
                    enquiriesView === 'cards'
                      ? 'bg-white text-[#0052CC] shadow-2xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <LayoutGrid className="w-3 h-3" />
                  <span>Cards</span>
                </button>
                <button
                  type="button"
                  onClick={() => setEnquiriesView('table')}
                  className={`px-2 py-1 rounded-md text-[11px] font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer ${
                    enquiriesView === 'table'
                      ? 'bg-white text-[#0052CC] shadow-2xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <TableIcon className="w-3 h-3" />
                  <span>Table</span>
                </button>
              </div>

              <Link
                href="/admin/enquiries"
                className="text-xs font-bold text-[#0052CC] hover:text-[#003D99] whitespace-nowrap"
              >
                View All Enquiries
              </Link>
            </div>
          </div>

          {recentEnquiriesList.length === 0 ? (
            <div className="py-12 px-4 text-center flex flex-col items-center justify-center text-slate-500">
              <div className="w-11 h-11 rounded-xl bg-slate-100 text-slate-400 flex items-center justify-center mb-2.5">
                <Inbox className="w-5 h-5" />
              </div>
              <p className="text-sm font-bold text-slate-800">No recent enquiries</p>
              <p className="text-xs text-slate-500 mt-1">
                New customer enquiries submitted online will appear here.
              </p>
            </div>
          ) : (
            <>
              {/* Mobile/Tablet ALWAYS Cards + Desktop Cards mode */}
              <div
                className={`${
                  enquiriesView === 'table' ? 'md:hidden' : ''
                } p-3.5 sm:p-5 bg-[#F8FAFC]/60 grid grid-cols-1 sm:grid-cols-2 gap-3.5`}
              >
                {recentEnquiriesList.map((enq, index) => (
                  <div
                    key={enq._id || index}
                    className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs hover:shadow-md hover:border-blue-200 transition-all flex flex-col justify-between space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          Enquiry #{index + 1}
                        </span>
                        <h4 className="text-sm font-bold text-slate-900 truncate mt-0.5">
                          {enq.customerName}
                        </h4>
                        {enq.phone && (
                          <p className="text-xs text-slate-500 mt-0.5 font-mono">{enq.phone}</p>
                        )}
                      </div>
                      {getStatusBadge(enq.status)}
                    </div>

                    <div className="bg-slate-50 rounded-lg px-3 py-2 border border-slate-100">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                        Product Required
                      </span>
                      <p className="text-xs font-semibold text-slate-800 line-clamp-1 mt-0.5">
                        {enq.productRequired}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500">
                        <Calendar className="w-3 h-3 text-slate-400" />
                        <span>{formatDateDisplay(enq.createdAt)}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedEnquiry(enq)}
                        className="px-3 py-1.5 rounded-lg bg-[#EFF6FF] hover:bg-[#0052CC] text-[#0052CC] hover:text-white text-xs font-bold transition-colors cursor-pointer"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop Table View when toggled */}
              {enquiriesView === 'table' && (
                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full text-left text-sm text-slate-600">
                    <thead className="bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500 border-b border-slate-100">
                      <tr>
                        <th className="py-3 px-4 w-12 text-center">#</th>
                        <th className="py-3 px-4">Customer Name</th>
                        <th className="py-3 px-4">Product</th>
                        <th className="py-3 px-4">Date</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4 text-center">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-normal">
                      {recentEnquiriesList.map((enq, index) => (
                        <tr key={enq._id || index} className="hover:bg-slate-50/70 transition-colors">
                          <td className="py-3.5 px-4 text-center font-medium text-slate-400 text-xs">
                            {index + 1}
                          </td>
                          <td className="py-3.5 px-4 font-semibold text-slate-900">
                            {enq.customerName}
                          </td>
                          <td className="py-3.5 px-4 text-slate-700">{enq.productRequired}</td>
                          <td className="py-3.5 px-4 text-slate-500 text-xs font-mono">
                            {formatDateDisplay(enq.createdAt)}
                          </td>
                          <td className="py-3.5 px-4">{getStatusBadge(enq.status)}</td>
                          <td className="py-3.5 px-4 text-center">
                            <button
                              onClick={() => setSelectedEnquiry(enq)}
                              className="text-xs font-semibold text-blue-600 hover:text-blue-800 hover:underline px-2 py-1 rounded cursor-pointer"
                            >
                              View
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          )}
        </div>

        {/* RECENT PRODUCTS WIDGET (Right 4 cols) */}
        <div className="lg:col-span-4 bg-white rounded-xl border border-slate-200 shadow-2xs p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
            <h3 className="text-base font-bold text-slate-900">Recent Products</h3>
            <Link
              href="/admin/products"
              className="text-xs font-bold text-[#0052CC] hover:text-[#003D99]"
            >
              Catalogue
            </Link>
          </div>

          {products.length === 0 ? (
            <div className="py-10 text-center flex flex-col items-center text-slate-500">
              <Package className="w-8 h-8 text-slate-300 mb-2" />
              <p className="text-xs font-medium">No products added yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {products.slice(0, 4).map((prod, idx) => {
                const imageSrc =
                  prod.images && prod.images.length > 0 ? prod.images[0] : '/images/logo.png';
                const isLowStock = prod.stockStatus === 'Low Stock';

                return (
                  <div
                    key={prod.slug || idx}
                    className="flex items-center justify-between gap-2.5 p-2.5 rounded-xl bg-[#F8FAFC]/60 hover:bg-slate-50 transition-colors border border-slate-100"
                  >
                    <div className="flex items-center space-x-3 min-w-0">
                      <div className="relative w-11 h-11 rounded-lg overflow-hidden bg-slate-100 shrink-0 border border-slate-200">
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

          <div className="mt-5 pt-4 border-t border-slate-100">
            <Link
              href="/admin/inventory"
              className="w-full block py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-lg text-center transition-colors"
            >
              Manage Inventory Levels
            </Link>
          </div>
        </div>
      </div>

      {/* ENQUIRY VIEW MODAL */}
      {selectedEnquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-xl max-h-[90vh] flex flex-col bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200">
            <div className="bg-[#0F172A] text-white px-5 sm:px-6 py-4 flex items-center justify-between shrink-0">
              <div>
                <h3 className="text-base sm:text-lg font-bold">Enquiry Details</h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Logged on {formatDateDisplay(selectedEnquiry.createdAt)}
                </p>
              </div>
              <button
                onClick={() => setSelectedEnquiry(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-4 sm:space-y-5 text-sm overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                  <span className="text-[11px] font-bold text-slate-400 uppercase">Customer</span>
                  <p className="text-sm sm:text-base font-bold text-slate-900 mt-0.5">
                    {selectedEnquiry.customerName}
                  </p>
                </div>
                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                  <span className="text-[11px] font-bold text-slate-400 uppercase">Phone</span>
                  <p className="text-sm sm:text-base font-bold text-slate-900 mt-0.5 font-mono">
                    {selectedEnquiry.phone}
                  </p>
                </div>
              </div>

              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                <span className="text-[11px] font-bold text-slate-400 uppercase">Product & Specs</span>
                <p className="text-sm font-semibold text-slate-900 mt-0.5">
                  {selectedEnquiry.productRequired}
                </p>
                {selectedEnquiry.quantitySize && (
                  <p className="text-xs text-slate-600 mt-1">
                    <span className="font-semibold">Quantity / Dimensions:</span>{' '}
                    {selectedEnquiry.quantitySize}
                  </p>
                )}
              </div>

              {selectedEnquiry.message && (
                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                  <span className="text-[11px] font-bold text-slate-400 uppercase">
                    Customer Message
                  </span>
                  <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                    &ldquo;{selectedEnquiry.message}&rdquo;
                  </p>
                </div>
              )}

              {/* Status Update Control */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Change Status
                </label>
                <div className="flex flex-wrap gap-2">
                  {['Pending', 'Quoted', 'In Progress', 'Contacted', 'Closed'].map((st) => (
                    <button
                      key={st}
                      disabled={isUpdatingStatus}
                      onClick={() => handleUpdateStatus(selectedEnquiry._id, st)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        selectedEnquiry.status === st
                          ? 'bg-[#0066FF] text-white shadow-sm'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              {/* Direct Actions */}
              <div className="pt-3 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <a
                  href={`tel:${selectedEnquiry.phone}`}
                  className="py-2.5 px-3 bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold rounded-lg text-center flex items-center justify-center space-x-1.5"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Customer</span>
                </a>
                <a
                  href={`https://wa.me/${selectedEnquiry.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                    `Hello ${selectedEnquiry.customerName}, regarding your inquiry for ${selectedEnquiry.productRequired} with ZHI DIMENSION:`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3 bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-semibold rounded-lg text-center flex items-center justify-center space-x-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
                <Link
                  href={`/admin/quotations?customerName=${encodeURIComponent(
                    selectedEnquiry.customerName
                  )}&phone=${encodeURIComponent(selectedEnquiry.phone)}&item=${encodeURIComponent(
                    selectedEnquiry.productRequired
                  )}`}
                  className="py-2.5 px-3 bg-[#0052CC] hover:bg-blue-700 text-white text-xs font-semibold rounded-lg text-center flex items-center justify-center"
                >
                  Create Quotation
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
