import type { Metadata } from 'next';
import { LegalPageLayout, LegalSection } from '@/components/LegalPageLayout';
import { BRAND_INFO } from '@/lib/brand';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Disclaimer',
  description: `Official disclaimer regarding product visuals, specifications, safe usage, and website content for ${BRAND_INFO.name}.`,
  path: '/disclaimer',
});

const SECTIONS: LegalSection[] = [
  {
    heading: 'General Information Disclaimer',
    paragraphs: [
      `All information, product summaries, and specifications published on the ${BRAND_INFO.name} website are provided in good faith for general informational and trade enquiry purposes only.`,
      'Nothing on this website constitutes a binding contractual offer, fixed stock guarantee, or engineering certification unless expressly issued in an official sales quotation or technical datasheet.',
    ],
  },
  {
    heading: 'Product Visuals & Technical Accuracy',
    paragraphs: [
      'Photographs and illustrations displayed across product cards and detail pages are intended to demonstrate typical build quality, form factor, and application use.',
      'Actual manufactured units may vary slightly in powder-coat shade, weld finish, or fixture hardware depending on batch updates, steel stock availability, or custom customer specifications.',
    ],
  },
  {
    heading: 'Operational Safety & Load Ratings',
    paragraphs: [
      'Agricultural machinery, commercial kitchen equipment, pallet trucks, utility carts, and industrial storage racks must be assembled, installed, and operated strictly within their stated load capacities and workplace safety guidelines.',
      `${BRAND_INFO.name} assumes no responsibility for damage or injury resulting from overloading, structural modification, improper installation, or non-standard field usage.`,
    ],
  },
  {
    heading: 'External Links & Third-Party Communication',
    paragraphs: [
      'Our website contains direct convenience links to external messaging tools (such as WhatsApp) and telephone dialers so buyers can connect quickly with our sales team. We are not responsible for external platform availability, outages, or third-party service policies.',
    ],
  },
];

export default function DisclaimerPage() {
  return (
    <LegalPageLayout
      activePath="/disclaimer"
      badgeLabel="Legal Notice"
      title="Disclaimer"
      subtitle={`Important notices regarding product illustrations, operational ratings, and online information provided by ${BRAND_INFO.name}.`}
      lastUpdated="November 2026"
      sections={SECTIONS}
    />
  );
}
