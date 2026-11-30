import React from 'react';
import Link from 'next/link';
import { Shield, FileText, AlertCircle, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import { BRAND_INFO } from '@/lib/brand';

export interface LegalSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

interface LegalPageLayoutProps {
  activePath: '/privacy-policy' | '/terms' | '/disclaimer';
  badgeLabel: string;
  title: string;
  subtitle: string;
  lastUpdated: string;
  sections: LegalSection[];
}

const LEGAL_NAV = [
  { label: 'Privacy Policy', href: '/privacy-policy', Icon: Shield },
  { label: 'Terms & Conditions', href: '/terms', Icon: FileText },
  { label: 'Disclaimer', href: '/disclaimer', Icon: AlertCircle },
] as const;

/**
 * Shared layout for ZHI DIMENSION legal & compliance pages.
 */
export function LegalPageLayout({
  activePath,
  badgeLabel,
  title,
  subtitle,
  lastUpdated,
  sections,
}: LegalPageLayoutProps) {
  return (
    <div className="bg-white min-h-screen py-8 sm:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Legal Menu Switcher */}
        <nav aria-label="Legal navigation" className="flex flex-wrap items-center gap-2 mb-6">
          {LEGAL_NAV.map(({ label, href, Icon }) => {
            const isActive = href === activePath;
            return (
              <Link
                key={href}
                href={href}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#0052CC] text-white shadow-xs'
                    : 'bg-[#F8FAFC] text-slate-700 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Header */}
        <header className="pb-6 mb-8 border-b border-slate-200">
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.14em] text-[#0052CC] bg-[#EFF6FF] px-3 py-1 rounded-md mb-3">
            {badgeLabel}
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0B1320] tracking-tight">
            {title}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-2.5 leading-relaxed">
            {subtitle}
          </p>
          <p className="text-xs text-slate-500 mt-3 font-medium">
            Last updated: {lastUpdated}
          </p>
        </header>

        {/* Sections */}
        <div className="space-y-8">
          {sections.map((section, idx) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="text-lg sm:text-xl font-bold text-[#0B1320]">
                {idx + 1}. {section.heading}
              </h2>
              {section.paragraphs.map((text, pIdx) => (
                <p key={pIdx} className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                  {text}
                </p>
              ))}
              {section.bullets && section.bullets.length > 0 && (
                <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-[15px] text-slate-600">
                  {section.bullets.map((item) => (
                    <li key={item} className="leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Contact Card */}
        <aside className="mt-10 bg-[#F8FAFC] border border-slate-200 rounded-2xl p-5 sm:p-7 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-[#0B1320]">
                Questions Regarding This Policy?
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                Reach out to {BRAND_INFO.name} directly using the details below.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#0052CC] hover:bg-[#003D99] text-white text-xs sm:text-sm font-semibold rounded-lg transition-colors shrink-0"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-slate-200 text-xs sm:text-sm text-slate-700">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#0052CC] shrink-0 mt-0.5" />
              <span>{BRAND_INFO.location}</span>
            </div>
            <div className="flex items-start gap-2">
              <Phone className="w-4 h-4 text-[#0052CC] shrink-0 mt-0.5" />
              <span>{BRAND_INFO.phoneDisplay}</span>
            </div>
            <div className="flex items-start gap-2">
              <Mail className="w-4 h-4 text-[#0052CC] shrink-0 mt-0.5" />
              <span>{BRAND_INFO.email}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
