import type { MetadataRoute } from 'next';
import { getAllProductSlugs } from '@/lib/data/catalogue';
import { absoluteUrl } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl('/'),
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: absoluteUrl('/products'),
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: absoluteUrl('/about'),
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: absoluteUrl('/contact'),
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: absoluteUrl('/privacy-policy'),
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: absoluteUrl('/terms'),
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: absoluteUrl('/disclaimer'),
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  const productSlugs = await getAllProductSlugs();
  const seen = new Set<string>(staticRoutes.map((entry) => entry.url));
  const productRoutes: MetadataRoute.Sitemap = [];

  for (const item of productSlugs) {
    const url = absoluteUrl(`/products/${item.slug}`);
    if (seen.has(url)) continue;
    seen.add(url);
    productRoutes.push({
      url,
      lastModified: item.updatedAt ? new Date(item.updatedAt) : now,
      changeFrequency: 'weekly',
      priority: 0.85,
    });
  }

  return [...staticRoutes, ...productRoutes];
}
