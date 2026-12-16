'use client';

import React, { useState, useEffect } from 'react';
import { Save, CheckCircle, Database } from 'lucide-react';
import { useAdminHeader } from '@/context/AdminHeaderContext';
import { BRAND_INFO } from '@/lib/brand';

export default function AdminSettingsPage() {
  const { setTitle } = useAdminHeader();
  const [saved, setSaved] = useState(false);
  const [dbStatus, setDbStatus] = useState<{
    connected: boolean | null;
    counts?: { products: number; categories: number; enquiries: number; quotations: number };
  }>({ connected: null });

  useEffect(() => {
    setTitle('System Settings');
    fetch('/api/stats', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.stats?.actualCounts) {
          setDbStatus({ connected: true, counts: data.stats.actualCounts });
        } else {
          setDbStatus({ connected: false });
        }
      })
      .catch(() => setDbStatus({ connected: false }));
  }, [setTitle]);

  const [settings, setSettings] = useState<{
    companyName: string;
    tagline: string;
    phone: string;
    whatsappNumber: string;
    email: string;
    address: string;
  }>({
    companyName: BRAND_INFO.name,
    tagline: BRAND_INFO.tagline,
    phone: `${BRAND_INFO.phoneDisplay} / ${BRAND_INFO.secondaryPhoneDisplay}`,
    whatsappNumber: BRAND_INFO.whatsappNumber,
    email: BRAND_INFO.email,
    address: BRAND_INFO.location,
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="lg:h-full lg:overflow-y-auto pr-1">
      <div className="space-y-6 max-w-4xl pb-8">
        {saved && (
          <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs flex items-center space-x-2 animate-fadeIn">
            <CheckCircle className="w-4 h-4 text-emerald-600" />
            <span className="font-semibold">Settings preview updated for this session.</span>
          </div>
        )}

        <form onSubmit={handleSave} className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-6">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 mb-4 pb-2 border-b border-slate-100">
              Company &amp; Contact Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Company Name</label>
                <input
                  type="text"
                  value={settings.companyName}
                  onChange={(e) => setSettings({ ...settings, companyName: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-600"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Primary Tagline</label>
                <input
                  type="text"
                  value={settings.tagline}
                  onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-600"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Support Phone</label>
                <input
                  type="text"
                  value={settings.phone}
                  onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-600"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">WhatsApp Forwarding Number</label>
                <input
                  type="text"
                  value={settings.whatsappNumber}
                  onChange={(e) => setSettings({ ...settings, whatsappNumber: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-600 font-mono"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">Office &amp; Factory Address</label>
                <input
                  type="text"
                  value={settings.address}
                  onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-600"
                />
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 mb-4 pb-2 border-b border-slate-100 flex items-center space-x-2">
              <Database className="w-4 h-4 text-[#0066FF]" />
              <span>MongoDB Database Status</span>
            </h3>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-600 font-semibold">Connection Status:</span>
                {dbStatus.connected === null ? (
                  <span className="text-xs font-semibold text-slate-600 bg-slate-200 px-2.5 py-0.5 rounded-full">
                    Checking...
                  </span>
                ) : dbStatus.connected ? (
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                    Connected
                  </span>
                ) : (
                  <span className="text-xs font-bold text-red-700 bg-red-100 px-2.5 py-0.5 rounded-full">
                    Unavailable
                  </span>
                )}
              </div>
              {dbStatus.counts && (
                <p className="text-[11px] text-slate-500">
                  Live collections: {dbStatus.counts.products} products, {dbStatus.counts.categories} active categories, {dbStatus.counts.enquiries} enquiries, {dbStatus.counts.quotations} pending quotations.
                </p>
              )}
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              className="px-6 py-2.5 bg-[#0066FF] hover:bg-[#0052CC] text-white text-xs font-bold rounded-lg shadow-md transition-colors flex items-center space-x-2 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Save Settings</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
