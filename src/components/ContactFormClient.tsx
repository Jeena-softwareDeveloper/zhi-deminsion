'use client';

import React, { useState } from 'react';
import { CheckCircle, Loader2 } from 'lucide-react';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import { getWhatsAppUrl } from '@/lib/brand';

export function ContactFormClient() {
  const [formData, setFormData] = useState({
    customerName: '',
    phone: '',
    email: '',
    productRequired: '',
    quantitySize: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit enquiry');
      }

      setSubmitted(true);
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="lg:col-span-7 bg-[#F8FAFC] rounded-2xl p-5 sm:p-8 border border-slate-200">
      <h2 className="text-xl sm:text-2xl font-bold text-[#0B1320]">Send an Order Enquiry</h2>
      <p className="text-xs text-slate-500 mt-1 mb-6">
        Share your product requirement and estimated quantity and our sales team will reach out.
      </p>

      {submitted ? (
        <div className="py-12 text-center space-y-4">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle className="w-10 h-10" />
          </div>
          <h3 className="text-xl font-bold text-[#0B1320]">Enquiry Received</h3>
          <p className="text-sm text-slate-600 max-w-sm mx-auto">
            Thank you, <span className="font-semibold text-[#0B1320]">{formData.customerName}</span>. Our sales team will contact you at <span className="font-semibold text-[#0B1320]">{formData.phone}</span> shortly.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs font-bold rounded-lg inline-flex items-center gap-2"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Continue on WhatsApp</span>
            </a>
            <button
              onClick={() => {
                setSubmitted(false);
                setFormData({
                  customerName: '',
                  phone: '',
                  email: '',
                  productRequired: '',
                  quantitySize: '',
                  message: '',
                });
              }}
              className="px-5 py-2.5 bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-semibold rounded-lg"
            >
              Submit Another Enquiry
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 bg-red-50 text-red-700 text-xs rounded-xl border border-red-200">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Your Name <span className="text-[#0052CC]">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="Enter your name"
                value={formData.customerName}
                onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#0052CC] text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Phone / WhatsApp Number <span className="text-[#0052CC]">*</span>
              </label>
              <input
                type="tel"
                required
                placeholder="+91 98765 00000"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#0052CC] text-slate-900"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Email Address (Optional)
              </label>
              <input
                type="email"
                placeholder="name@company.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#0052CC] text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Product Name / Category <span className="text-[#0052CC]">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="Agriculture / Home & Residential / Industrial"
                value={formData.productRequired}
                onChange={(e) => setFormData({ ...formData, productRequired: e.target.value })}
                className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#0052CC] text-slate-900"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Order Quantity
            </label>
            <input
              type="text"
              placeholder="Enter estimated quantity"
              value={formData.quantitySize}
              onChange={(e) => setFormData({ ...formData, quantitySize: e.target.value })}
              className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#0052CC] text-slate-900"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Message
            </label>
            <textarea
              rows={4}
              placeholder="Share delivery location or order questions"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#0052CC] text-slate-900"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-[#0052CC] hover:bg-[#003D99] text-white font-bold rounded-lg text-sm transition-colors flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Submitting Enquiry...</span>
              </>
            ) : (
              <span>Submit Enquiry</span>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
