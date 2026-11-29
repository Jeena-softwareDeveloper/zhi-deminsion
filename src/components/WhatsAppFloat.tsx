'use client';

import React from 'react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { getWhatsAppUrl } from '@/lib/brand';

export function WhatsAppFloat() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Bulk Enquiry on WhatsApp"
      title="Bulk Enquiry on WhatsApp"
      className="fixed bottom-20 right-5 z-40 w-13 h-13 p-3.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white shadow-xl shadow-emerald-950/30 border-2 border-white flex items-center justify-center transition-transform hover:scale-105 lg:bottom-5"
    >
      <WhatsAppIcon className="w-6 h-6" />
    </a>
  );
}
