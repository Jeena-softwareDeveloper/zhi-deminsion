import type { Metadata } from 'next';
import { Noto_Serif, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { AppShell } from '@/components/AppShell';
import { BRAND_INFO } from '@/lib/brand';
import {
  SITE_URL,
  DEFAULT_OG_IMAGE,
  absoluteUrl,
  buildOrganizationJsonLd,
} from '@/lib/seo';

const notoSerif = Noto_Serif({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  style: ['normal', 'italic'],
  fallback: ['Times New Roman', 'Georgia', 'serif'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-mono',
  display: 'swap',
});

const DEFAULT_TITLE = `${BRAND_INFO.name} | ${BRAND_INFO.tagline}`;
const DEFAULT_DESCRIPTION =
  'ZHI DIMENSION is an independent product manufacturing brand developing practical, heavy-duty products for agriculture, home & residential, commercial kitchens, material handling, and industrial direct orders across India.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${BRAND_INFO.name}`,
  },
  description: DEFAULT_DESCRIPTION,
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48', type: 'image/x-icon' },
      { url: '/icon-48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  keywords: [
    'ZHI DIMENSION',
    'product manufacturing India',
    'direct product orders',
    'agriculture equipment manufacturer',
    'home and residential utility products',
    'industrial workbench and pallet truck',
    'commercial kitchen stainless steel equipment',
    'Vaniputhur Erode Tamil Nadu manufacturer',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: BRAND_INFO.name,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: absoluteUrl(DEFAULT_OG_IMAGE),
        alt: 'ZHI DIMENSION Manufacturing Workshop and Product Range',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [absoluteUrl(DEFAULT_OG_IMAGE)],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organizationJsonLd = buildOrganizationJsonLd();

  return (
    <html
      lang="en"
      className={`${notoSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body
        className={`${notoSerif.className} font-sans text-slate-900 bg-white selection:bg-[#0052CC] selection:text-white`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
