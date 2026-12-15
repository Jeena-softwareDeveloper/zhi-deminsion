import type { Metadata } from 'next';
import { BRAND_INFO } from '@/lib/brand';

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'https://zhidimension.in'
).replace(/\/+$/, '');

export const DEFAULT_OG_IMAGE = '/images/factory-fabrication.jpg';

export function absoluteUrl(path: string = '/'): string {
  if (/^https?:\/\//i.test(path)) return encodeURI(path);
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${encodeURI(normalized)}`;
}

export interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
  imageAlt?: string;
  type?: 'website' | 'article';
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  image = DEFAULT_OG_IMAGE,
  imageAlt = `${BRAND_INFO.name} - ${BRAND_INFO.tagline}`,
  type = 'website',
}: PageMetadataInput): Metadata {
  const canonical = path.startsWith('/') ? path : `/${path}`;
  const ogImageUrl = absoluteUrl(image);

  return {
    title,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      url: absoluteUrl(canonical),
      siteName: BRAND_INFO.name,
      locale: 'en_IN',
      type,
      images: [
        {
          url: ogImageUrl,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImageUrl],
    },
  };
}

export function buildOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'LocalBusiness'],
    '@id': `${SITE_URL}/#organization`,
    name: BRAND_INFO.name,
    url: SITE_URL,
    logo: absoluteUrl('/images/logo.png'),
    image: absoluteUrl(DEFAULT_OG_IMAGE),
    description:
      'ZHI DIMENSION is an independent product manufacturing brand developing practical, durable products for agriculture, home & residential, commercial kitchens, material handling, and industrial applications.',
    slogan: BRAND_INFO.tagline,
    email: BRAND_INFO.email,
    telephone: '+91-93443-35271',
    address: {
      '@type': 'PostalAddress',
      streetAddress: BRAND_INFO.addressLine1,
      addressLocality: 'Vaniputhur',
      addressRegion: 'Tamil Nadu',
      postalCode: '638506',
      addressCountry: 'IN',
    },
    openingHours: 'Mo-Sa 09:00-18:00',
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+91-93443-35271',
        contactType: 'sales',
        areaServed: 'IN',
        availableLanguage: ['English', 'Tamil'],
      },
      {
        '@type': 'ContactPoint',
        telephone: '+91-63799-23363',
        contactType: 'customer support',
        areaServed: 'IN',
        availableLanguage: ['English', 'Tamil'],
      },
    ],
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export interface ProductJsonLdInput {
  name: string;
  slug: string;
  category: string;
  description: string;
  shortDescription?: string;
  images?: string[];
  specifications?: Record<string, string>;
}

export function buildProductJsonLd(product: ProductJsonLdInput) {
  const images = (product.images && product.images.length > 0
    ? product.images
    : ['/images/logo.png']
  ).map((img) => absoluteUrl(img));

  const specs = product.specifications
    ? Object.entries(product.specifications).filter(([, val]) => String(val).trim() !== '')
    : [];

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description || product.shortDescription || product.name,
    image: images,
    sku: product.slug,
    category: product.category,
    url: absoluteUrl(`/products/${product.slug}`),
    brand: {
      '@type': 'Brand',
      name: BRAND_INFO.name,
    },
    manufacturer: {
      '@type': 'Organization',
      name: BRAND_INFO.name,
      url: SITE_URL,
    },
    ...(specs.length > 0
      ? {
          additionalProperty: specs.map(([name, value]) => ({
            '@type': 'PropertyValue',
            name,
            value: String(value),
          })),
        }
      : {}),
  };
}

export interface FaqItem {
  q: string;
  a: string;
}

export function buildFaqJsonLd(faqs: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };
}
