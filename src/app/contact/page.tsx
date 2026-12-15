import React from 'react';
import type { Metadata } from 'next';
import { Phone, Mail, Clock, MapPin } from 'lucide-react';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import { ContactFormClient } from '@/components/ContactFormClient';
import { BRAND_INFO, getWhatsAppUrl } from '@/lib/brand';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: `Contact ${BRAND_INFO.name} Sales Team`,
  description: `Reach ${BRAND_INFO.name} at ${BRAND_INFO.location} or message on WhatsApp (${BRAND_INFO.phoneDisplay}) for direct product orders, quotations, and dealer enquiries.`,
  path: '/contact',
  keywords: [
    'contact ZHI DIMENSION',
    'ZHI DIMENSION Vaniputhur phone number',
    'direct product order enquiry India',
    'WhatsApp manufacturing sales desk',
  ],
});

export default function ContactPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Contact Us', path: '/contact' },
  ]);

  return (
    <div className="bg-white min-h-screen py-8 lg:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0B1320] tracking-tight">
            Contact {BRAND_INFO.name} Sales Team
          </h1>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Connect directly with our sales team via WhatsApp or submit your product enquiry below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Contact Information & Primary WhatsApp CTA */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-[#0B1320] text-white p-5 sm:p-7 rounded-2xl space-y-5 border border-slate-800">
              <h2 className="text-lg sm:text-xl font-bold">{BRAND_INFO.name}</h2>

              <div className="space-y-4 text-sm text-slate-300">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-4 h-4 text-[#0052CC] shrink-0 mt-0.5" />
                  <div>
                    <div>{BRAND_INFO.addressLine1},</div>
                    <div>{BRAND_INFO.addressLine2}</div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Phone className="w-4 h-4 text-[#0052CC] shrink-0 mt-0.5" />
                  <div className="flex flex-col space-y-1">
                    <a href={`tel:${BRAND_INFO.whatsappNumber}`} className="hover:text-white transition-colors">
                      {BRAND_INFO.phoneDisplay} (WhatsApp)
                    </a>
                    <a href={`tel:${BRAND_INFO.secondaryPhoneNumber}`} className="hover:text-white transition-colors">
                      {BRAND_INFO.secondaryPhoneDisplay}
                    </a>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-4 h-4 text-[#0052CC] shrink-0" />
                  <span>{BRAND_INFO.email}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock className="w-4 h-4 text-[#0052CC] shrink-0" />
                  <span>{BRAND_INFO.hours}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 space-y-3">
                <p className="text-xs text-slate-400">
                  For fastest response on orders, message us directly on WhatsApp.
                </p>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold rounded-lg transition-colors flex items-center justify-center gap-2 text-sm"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="bg-[#F8FAFC] p-6 rounded-2xl border border-slate-200 text-sm text-slate-600 space-y-2">
              <h3 className="font-bold text-[#0B1320]">Direct Orders &amp; Partnerships</h3>
              <p className="text-xs leading-relaxed">
                ZHI DIMENSION manufactures its own products for agriculture, residential, and industrial applications and partners with commercial buyers and distributors.
              </p>
            </div>
          </div>

          {/* Enquiry Form */}
          <ContactFormClient />
        </div>
      </div>
    </div>
  );
}
