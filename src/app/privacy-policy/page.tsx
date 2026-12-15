import type { Metadata } from 'next';
import { LegalPageLayout, LegalSection } from '@/components/LegalPageLayout';
import { BRAND_INFO } from '@/lib/brand';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Privacy Policy',
  description: `Learn how ${BRAND_INFO.name} collects, uses, and protects your enquiry and contact information.`,
  path: '/privacy-policy',
});

const SECTIONS: LegalSection[] = [
  {
    heading: 'Information We Collect',
    paragraphs: [
      `${BRAND_INFO.name} collects business and contact details that you voluntarily share when submitting a product or direct order enquiry through our website, quotation modal, or direct WhatsApp channels.`,
    ],
    bullets: [
      'Your name, company or business name, and contact role.',
      'Phone / WhatsApp number and email address.',
      'Product interests, required quantities, specifications, and custom project messages.',
      'Basic technical access data (such as browser type and visited pages) necessary to keep our website secure and responsive.',
    ],
  },
  {
    heading: 'How We Use Your Information',
    paragraphs: [
      'We use your submitted information strictly to handle commercial communication, respond to product questions, and coordinate product supply.',
    ],
    bullets: [
      'Responding to product, quotation, and dealership enquiries.',
      'Preparing technical specification proposals, pricing estimates, and dispatch schedules.',
      'Maintaining internal records of active orders, quotations, and customer support requests.',
      'Improving product presentation, catalogue accuracy, and website usability.',
    ],
  },
  {
    heading: 'Data Sharing & Third-Party Services',
    paragraphs: [
      `${BRAND_INFO.name} does not sell, rent, or trade your personal or business contact details to third-party marketers.`,
      'When you choose to message us via WhatsApp links or send email correspondence, your communication is governed by the privacy terms of those respective communication platforms as well as our internal confidentiality standards.',
    ],
  },
  {
    heading: 'Data Security & Retention',
    paragraphs: [
      'Enquiry and quotation records stored in our systems are restricted to authorized sales and administrative personnel. We retain enquiry records only for as long as needed to fulfill orders, provide post-dispatch support, or satisfy applicable business and tax documentation rules in India.',
    ],
  },
  {
    heading: 'Your Rights & Policy Updates',
    paragraphs: [
      `You may request access to, correction of, or removal of your enquiry contact information at any time by emailing ${BRAND_INFO.email} or calling ${BRAND_INFO.phoneDisplay}.`,
      `We may revise this Privacy Policy periodically to reflect operational or legal updates. Any revisions take effect once published on this page.`,
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      activePath="/privacy-policy"
      badgeLabel="Legal & Privacy"
      title="Privacy Policy"
      subtitle={`How ${BRAND_INFO.name} handles enquiry details, business contact records, and customer communications.`}
      lastUpdated="November 2026"
      sections={SECTIONS}
    />
  );
}
