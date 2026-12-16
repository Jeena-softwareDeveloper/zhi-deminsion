'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  FileSpreadsheet,
  Plus,
  Printer,
  Trash2,
  CheckCircle,
  FileText,
  User,
  Phone,
  Layers,
  Sparkles,
  Loader2,
  X,
  RefreshCw,
  Search,
} from 'lucide-react';
import { ZhiLogo } from '@/components/ZhiLogo';
import { BRAND_INFO } from '@/lib/brand';
import { useAdminHeader } from '@/context/AdminHeaderContext';
import { DataTable, Column } from '@/components/admin/DataTable';

function AdminQuotationsContent() {
  const searchParams = useSearchParams();
  const preEnquiryId = searchParams.get('enquiryId') || '';
  const preCustomer = searchParams.get('customerName') || '';
  const prePhone = searchParams.get('phone') || '';
  const preEmail = searchParams.get('email') || '';
  const preItem = searchParams.get('item') || searchParams.get('product') || '';

  const [quotations, setQuotations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(Boolean(preCustomer));
  const [search, setSearch] = useState('');

  // Form State
  const [customerName, setCustomerName] = useState(preCustomer);
  const [phone, setPhone] = useState(prePhone);
  const [email, setEmail] = useState(preEmail);
  const [items, setItems] = useState([
    {
      description: preItem,
      quantity: 1,
      unitRate: 0,
      total: 0,
    },
  ]);
  const [previewQuote, setPreviewQuote] = useState<any>(null);

  async function fetchQuotations() {
    setLoading(true);
    try {
      const res = await fetch('/api/quotations');
      const data = await res.json();
      if (data.success && data.quotations) {
        setQuotations(data.quotations);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  const { setTitle, setControls, setActions } = useAdminHeader();

  useEffect(() => {
    fetchQuotations();
  }, []);

  useEffect(() => {
    setTitle('Quotations');

    setControls(
      <div className="relative flex-1 min-w-[160px] max-w-sm">
        <Search className="absolute left-3 top-2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
        <input
          type="text"
          placeholder="Search quotations by number, customer, phone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-8 pr-3 py-1 bg-slate-50 hover:bg-white focus:bg-white border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-600 transition-colors"
        />
      </div>
    );

    setActions(
      <div className="flex items-center space-x-2">
        <button
          onClick={() => setIsCreating((prev) => !prev)}
          className="flex items-center space-x-1.5 px-3.5 py-2 bg-[#0066FF] hover:bg-[#0052CC] text-white text-xs font-bold rounded-lg shadow-xs transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{isCreating ? 'Close Form' : 'New Quotation'}</span>
        </button>

        <button
          onClick={fetchQuotations}
          disabled={loading}
          className="p-2 text-slate-600 hover:text-slate-900 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors shadow-2xs cursor-pointer"
          title="Refresh Quotations"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-[#0066FF]' : ''}`} />
        </button>
      </div>
    );

    return () => {
      setControls(null);
      setActions(null);
    };
  }, [isCreating, search, loading]);

  const handleItemChange = (index: number, field: string, value: any) => {
    const updated = [...items];
    (updated[index] as any)[field] = value;
    if (field === 'quantity' || field === 'unitRate') {
      const q = Number(updated[index].quantity) || 0;
      const r = Number(updated[index].unitRate) || 0;
      updated[index].total = q * r;
    }
    setItems(updated);
  };

  const addItem = () => {
    setItems([
      ...items,
      { description: '', quantity: 1, unitRate: 0, total: 0 },
    ]);
  };

  const removeItem = (idx: number) => {
    if (items.length === 1) return;
    setItems(items.filter((_, i) => i !== idx));
  };

  const subtotal = items.reduce((acc, curr) => acc + curr.total, 0);
  const tax = Math.round(subtotal * 0.18);
  const grandTotal = subtotal + tax;

  const handleCreateQuotation = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...(preEnquiryId ? { enquiryId: preEnquiryId } : {}),
      customerName,
      phone,
      email,
      items,
      subtotal,
      tax,
      grandTotal,
      validUntil: new Date(Date.now() + 15 * 86400000).toISOString(),
    };

    try {
      const res = await fetch('/api/quotations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.success) {
        fetchQuotations();
        setIsCreating(false);
        setCustomerName('');
        setPhone('');
        setEmail('');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const columns: Column<any>[] = [
    {
      key: 'quoteNumber',
      header: 'Quote #',
      sortable: true,
      render: (q) => (
        <span className="font-mono font-bold text-xs text-blue-600">
          {q.quoteNumber}
        </span>
      ),
    },
    {
      key: 'customerName',
      header: 'Customer',
      sortable: true,
      render: (q) => (
        <div>
          <p className="font-bold text-xs text-slate-900">{q.customerName}</p>
          <p className="font-mono text-[11px] text-slate-400">{q.phone}</p>
        </div>
      ),
    },
    {
      key: 'items',
      header: 'Line Items',
      align: 'center',
      render: (q) => (
        <span className="text-xs text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg">
          {q.items?.length || 1} item(s)
        </span>
      ),
    },
    {
      key: 'grandTotal',
      header: 'Total Amount',
      sortable: true,
      align: 'right',
      render: (q) => (
        <span className="font-extrabold text-xs text-slate-900">
          ₹{q.grandTotal?.toLocaleString()}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      align: 'center',
      render: (q) => (
        <span className="px-2.5 py-0.5 text-[11px] font-bold rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
          {q.status || 'Sent'}
        </span>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'center',
      render: (q) => (
        <button
          onClick={() => setPreviewQuote(q)}
          className="px-3 py-1.5 bg-slate-900 hover:bg-[#0066FF] text-white text-xs font-semibold rounded-lg flex items-center justify-center space-x-1.5 transition-colors mx-auto"
        >
          <Printer className="w-3.5 h-3.5" />
          <span>Print Sheet</span>
        </button>
      ),
    },
  ];

  const filteredQuotations = quotations.filter((item) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      item.quoteNumber?.toLowerCase().includes(q) ||
      item.customerName?.toLowerCase().includes(q) ||
      item.phone?.includes(q)
    );
  });

  return (
    <div className="h-full flex flex-col min-h-0 space-y-3.5">
      {/* Quotation Creator Form Drawer */}
      {isCreating && (
        <div className="shrink-0 max-h-[50vh] overflow-y-auto bg-white rounded-2xl border border-blue-200 p-6 shadow-md animate-in fade-in space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Generate Official Quotation</h3>
              <p className="text-xs text-slate-500">
                GST invoice compliant quotation document with automated rate calculation.
              </p>
            </div>
            <button
              onClick={() => setIsCreating(false)}
              className="p-1 rounded-lg hover:bg-slate-100 text-slate-400"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleCreateQuotation} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Customer / Enterprise Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Vikram Singh / Apex Infra Ltd"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Contact Phone Number *
                </label>
                <input
                  type="text"
                  required
                  placeholder="+91 93443 35271"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-600 font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Customer Email (Optional)
                </label>
                <input
                  type="email"
                  placeholder="procurement@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-600"
                />
              </div>
            </div>

            {/* Line Items */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                  Quotation Line Items
                </label>
                <button
                  type="button"
                  onClick={addItem}
                  className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center space-x-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Item</span>
                </button>
              </div>

              <div className="space-y-2.5">
                {items.map((item, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-200 items-center text-xs"
                  >
                    <div className="sm:col-span-6">
                      <input
                        type="text"
                        placeholder="Item description & specification"
                        value={item.description}
                        onChange={(e) => handleItemChange(idx, 'description', e.target.value)}
                        className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs"
                      />
                    </div>
                    <div className="grid grid-cols-4 sm:contents gap-2 items-center">
                      <div className="sm:col-span-2">
                        <input
                          type="number"
                          placeholder="Qty"
                          value={item.quantity}
                          onChange={(e) => handleItemChange(idx, 'quantity', Number(e.target.value))}
                          className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-center"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <input
                          type="number"
                          placeholder="Rate (₹)"
                          value={item.unitRate}
                          onChange={(e) => handleItemChange(idx, 'unitRate', Number(e.target.value))}
                          className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-right"
                        />
                      </div>
                      <div className="sm:col-span-1 text-right font-bold text-slate-800 truncate">
                        ₹{item.total.toLocaleString()}
                      </div>
                      <div className="sm:col-span-1 text-center">
                        <button
                          type="button"
                          onClick={() => removeItem(idx)}
                          className="text-slate-400 hover:text-red-600 p-1"
                        >
                          <Trash2 className="w-4 h-4 mx-auto" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Totals */}
            <div className="flex flex-col sm:flex-row items-end justify-between pt-4 border-t border-slate-100 gap-4">
              <div className="text-xs text-slate-500">
                Includes 18% standard GST rate. Valid for 15 days from issuance date.
              </div>
              <div className="w-full sm:w-64 space-y-1.5 text-xs text-slate-600">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="font-bold">₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>GST (18%):</span>
                  <span className="font-bold">₹{tax.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm font-black text-slate-900 border-t border-slate-200 pt-1">
                  <span>Grand Total:</span>
                  <span className="text-blue-600">₹{grandTotal.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setIsCreating(false)}
                className="px-4 py-2 border border-slate-200 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-[#0066FF] hover:bg-[#0052CC] text-white rounded-lg text-xs font-bold shadow-xs transition-colors"
              >
                Save & Issue Quotation
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Quotations DataTable (Card Layout default + Table toggle) */}
      <DataTable
        columns={columns}
        data={filteredQuotations}
        loading={loading}
        hideToolbar={true}
        pageSize={9}
        emptyTitle="No quotations generated yet"
        renderCard={(q) => (
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs hover:shadow-md hover:border-blue-200 transition-all flex flex-col justify-between space-y-3.5">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <span className="font-mono font-bold text-xs text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">
                  {q.quoteNumber}
                </span>
                <h4 className="font-bold text-sm text-slate-900 mt-1.5 truncate">
                  {q.customerName}
                </h4>
                <p className="font-mono text-xs text-slate-500">{q.phone}</p>
              </div>
              <span className="px-2.5 py-0.5 text-[11px] font-bold rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 shrink-0">
                {q.status || 'Sent'}
              </span>
            </div>

            <div className="bg-slate-50 rounded-lg p-3 border border-slate-100 flex items-center justify-between gap-2">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Items
                </span>
                <span className="text-xs font-semibold text-slate-700">
                  {q.items?.length || 1} item(s)
                </span>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Grand Total
                </span>
                <span className="font-black text-base text-slate-900">
                  ₹{q.grandTotal?.toLocaleString()}
                </span>
              </div>
            </div>

            <div className="pt-2.5 border-t border-slate-100">
              <button
                onClick={() => setPreviewQuote(q)}
                className="w-full py-2 px-3 bg-slate-900 hover:bg-[#0066FF] text-white text-xs font-bold rounded-lg flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Sheet</span>
              </button>
            </div>
          </div>
        )}
        emptySubtitle="Click 'New Quotation' to create and calculate a custom pricing sheet."
      />

      {/* PRINTABLE QUOTE MODAL */}
      {previewQuote && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
          <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl p-5 sm:p-8 border border-slate-200 max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="flex flex-col sm:flex-row items-start justify-between gap-4 border-b border-slate-200 pb-6">
              <div>
                <ZhiLogo variant="light" />
                <p className="text-xs text-slate-500 mt-2">
                  {BRAND_INFO.location}
                </p>
                <p className="text-xs text-slate-500">
                  {BRAND_INFO.email} | {BRAND_INFO.phoneDisplay} | {BRAND_INFO.secondaryPhoneDisplay}
                </p>
              </div>
              <div className="text-right">
                <span className="text-xs font-mono font-bold bg-blue-100 text-blue-800 px-2 py-1 rounded">
                  {previewQuote.quoteNumber}
                </span>
                <p className="text-xs text-slate-500 mt-2">
                  Date: {(previewQuote.createdAt ? new Date(previewQuote.createdAt) : new Date()).toISOString().split('T')[0]}
                </p>
                <p className="text-xs text-emerald-700 font-bold">
                  Status: {previewQuote.status || 'Official'}
                </p>
              </div>
            </div>

            {/* Client Info */}
            <div className="py-4 border-b border-slate-200">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Quotation Issued To
              </span>
              <h4 className="text-base font-bold text-slate-900">{previewQuote.customerName}</h4>
              <p className="text-xs text-slate-600 font-mono">Contact: {previewQuote.phone}</p>
              {previewQuote.email && (
                <p className="text-xs text-slate-600">Email: {previewQuote.email}</p>
              )}
            </div>

            {/* Items Table */}
            <div className="py-4">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 uppercase font-bold text-[10px]">
                    <th className="py-2">Item Description</th>
                    <th className="py-2 text-center">Qty</th>
                    <th className="py-2 text-right">Unit Rate</th>
                    <th className="py-2 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {previewQuote.items?.map((it: any, i: number) => (
                    <tr key={i}>
                      <td className="py-2.5 font-medium text-slate-900">{it.description}</td>
                      <td className="py-2.5 text-center">{it.quantity}</td>
                      <td className="py-2.5 text-right font-mono">₹{it.unitRate?.toLocaleString()}</td>
                      <td className="py-2.5 text-right font-bold text-slate-900 font-mono">
                        ₹{it.total?.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Summary */}
            <div className="border-t border-slate-200 pt-4 flex justify-end">
              <div className="w-64 space-y-1.5 text-xs text-slate-600">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="font-mono">₹{previewQuote.subtotal?.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>GST (18%):</span>
                  <span className="font-mono">₹{previewQuote.tax?.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-base font-bold text-slate-900 border-t border-slate-200 pt-1">
                  <span>Total Due:</span>
                  <span className="text-blue-600 font-mono">
                    ₹{previewQuote.grandTotal?.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between print:hidden">
              <button
                onClick={() => setPreviewQuote(null)}
                className="px-4 py-2 border border-slate-200 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Close Preview
              </button>
              <button
                onClick={() => window.print()}
                className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold flex items-center space-x-1.5 shadow-md"
              >
                <Printer className="w-4 h-4" />
                <span>Print Document</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AdminQuotationsPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-xs text-slate-500">Loading quotations...</div>}>
      <AdminQuotationsContent />
    </Suspense>
  );
}
