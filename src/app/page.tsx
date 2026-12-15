import type { Metadata } from 'next';
import { HomeClient } from '@/components/HomeClient';
import { getPublicCategories, getPublicProducts } from '@/lib/data/catalogue';
import { BRAND_INFO } from '@/lib/brand';
import { DEFAULT_OG_IMAGE, SITE_URL, absoluteUrl } from '@/lib/seo';

export const dynamic = 'force-dynamic';

const HOME_TITLE = `${BRAND_INFO.name} | ${BRAND_INFO.tagline}`;
const HOME_DESCRIPTION =
  'ZHI DIMENSION designs and manufactures heavy-duty products for agriculture, home & residential, commercial kitchens, material handling, and industrial direct orders across India.';

export const metadata: Metadata = {
  title: {
    absolute: HOME_TITLE,
  },
  description: HOME_DESCRIPTION,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: SITE_URL,
    siteName: BRAND_INFO.name,
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: absoluteUrl(DEFAULT_OG_IMAGE),
        alt: 'ZHI DIMENSION Manufacturing Workshop and Product Range',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [absoluteUrl(DEFAULT_OG_IMAGE)],
  },
};

export default async function HomePage() {
  const [categories, productResult] = await Promise.all([
    getPublicCategories(),
    getPublicProducts({ page: 1, limit: 100 }),
  ]);

  return (
    <HomeClient
      initialCategories={categories}
      initialProducts={productResult.products}
    />
  );
}
