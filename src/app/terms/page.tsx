import type { Metadata } from 'next';
import { LegalPageLayout, LegalSection } from '@/components/LegalPageLayout';
import { BRAND_INFO } from '@/lib/brand';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Terms & Conditions',
  description: `Review the Terms & Conditions governing product enquiries, quotations, direct orders, and website use at ${BRAND_INFO.name}.`,
  path: '/terms',
});

const SECTIONS: LegalSection[] = [
  {
    heading: 'Acceptance of Terms',
    paragraphs: [
      `By browsing the ${BRAND_INFO.name} website, requesting quotations, or contacting our sales team for manufactured products, you agree to comply with these Terms & Conditions and all applicable laws.`,
    ],
  },
  {
    heading: 'Product Information & Specifications',
    paragraphs: [
      `${BRAND_INFO.name} manufactures equipment and utility products across agricultural, residential, commercial kitchen, material handling, and industrial categories. Product specifications, dimensions, steel gauges, and finishes shown online are provided for general commercial guidance.`,
      'We reserve the right to upgrade engineering tolerances, components, or product finishes without prior notice where performance or manufacturing standards improve.',
    ],
  },
  {
    heading: 'Enquiries, Quotations & Order Confirmation',
    paragraphs: [
      'Submitting an enquiry form on this website or initiating a WhatsApp conversation does not constitute a finalized purchase agreement or immediate dispatch commitment.',
    ],
    bullets: [
      'All standard and custom orders are confirmed only upon issuance of a formal written quotation or proforma invoice by authorized sales personnel.',
      'Quoted lead times, unit rates, taxes (GST), packaging, and freight charges depend on order volume, customization requirements, and delivery destination.',
      'Dispatch schedules begin once order specifications and agreed payment terms are verified.',
    ],
  },
  {
    heading: 'Intellectual Property',
    paragraphs: [
      `All trademarks, brand logos, technical copy, product visuals, and layout assets published on this site belong to ${BRAND_INFO.name} unless otherwise noted. Unauthorized reproduction, redistribution, or commercial misuse of brand identity or product imagery is prohibited.`,
    ],
  },
  {
    heading: 'Limitation of Liability & Governing Law',
    paragraphs: [
      `To the maximum extent permitted by law, ${BRAND_INFO.name} shall not be liable for indirect, incidental, or consequential losses arising from temporary website unavailability, delayed logistics outside reasonable control, or improper product application.`,
      'These Terms & Conditions are governed by the laws of India, with disputes subject to the competent courts having jurisdiction over Erode, Tamil Nadu.',
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPageLayout
      activePath="/terms"
      badgeLabel="Terms of Service"
      title="Terms & Conditions"
      subtitle={`Commercial terms governing website access, product specifications, quotations, and orders with ${BRAND_INFO.name}.`}
      lastUpdated="November 2026"
      sections={SECTIONS}
    />
  );
}
