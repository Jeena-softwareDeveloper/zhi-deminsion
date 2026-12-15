import mongoose from 'mongoose';
import { connectDB } from '@/lib/mongodb';
import { Category } from '@/lib/models/Category';
import { Product } from '@/lib/models/Product';
import { initialCategories, initialProducts } from '@/lib/data/initialData';

export interface PublicCategory {
  _id?: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  itemCount?: number;
  status?: string;
}

export interface PublicProduct {
  _id?: string;
  name: string;
  slug: string;
  category: string;
  shortDescription?: string;
  description?: string;
  images?: string[];
  specifications?: Record<string, string>;
  stockStatus?: 'In Stock' | 'Low Stock' | 'Out of Stock';
  isFeatured?: boolean;
  updatedAt?: string;
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function serializeSpecs(raw: unknown): Record<string, string> {
  if (!raw) return {};
  if (raw instanceof Map) {
    return Object.fromEntries(Array.from(raw.entries()).map(([k, v]) => [String(k), String(v)]));
  }
  if (typeof raw === 'object') {
    return Object.fromEntries(
      Object.entries(raw as Record<string, unknown>).map(([k, v]) => [String(k), String(v ?? '')])
    );
  }
  return {};
}

function serializeCategory(doc: any): PublicCategory {
  return {
    ...(doc._id ? { _id: String(doc._id) } : {}),
    name: String(doc.name || ''),
    slug: String(doc.slug || ''),
    description: doc.description ? String(doc.description) : '',
    image: doc.image ? String(doc.image) : '',
    itemCount: typeof doc.itemCount === 'number' ? doc.itemCount : 0,
    status: doc.status ? String(doc.status) : 'Active',
  };
}

function serializeProduct(doc: any): PublicProduct {
  return {
    ...(doc._id ? { _id: String(doc._id) } : {}),
    name: String(doc.name || ''),
    slug: String(doc.slug || ''),
    category: String(doc.category || ''),
    shortDescription: doc.shortDescription ? String(doc.shortDescription) : '',
    description: doc.description ? String(doc.description) : '',
    images: Array.isArray(doc.images) ? doc.images.map(String) : [],
    specifications: serializeSpecs(doc.specifications),
    stockStatus: doc.stockStatus || 'In Stock',
    isFeatured: Boolean(doc.isFeatured),
    ...(doc.updatedAt ? { updatedAt: new Date(doc.updatedAt).toISOString() } : {}),
  };
}

export async function getPublicCategories(): Promise<PublicCategory[]> {
  try {
    await connectDB();
    const categories = await Category.find({ status: { $ne: 'Inactive' } })
      .sort({ createdAt: 1 })
      .lean();
    if (categories.length === 0) {
      return initialCategories.filter((c) => c.status !== 'Inactive').map(serializeCategory);
    }
    return categories.map(serializeCategory);
  } catch {
    return initialCategories.filter((c) => c.status !== 'Inactive').map(serializeCategory);
  }
}

export async function getPublicProducts(options: {
  category?: string;
  search?: string;
  page?: number;
  limit?: number;
} = {}): Promise<{ products: PublicProduct[]; total: number; hasMore: boolean }> {
  const category = options.category?.trim();
  const search = options.search?.trim();
  const page = Math.max(1, options.page ?? 1);
  const limit = Math.max(1, options.limit ?? 100);
  const skip = (page - 1) * limit;

  try {
    await connectDB();

    const query: Record<string, unknown> = {};
    if (category && category !== 'All') {
      query.category = category;
    }
    if (search) {
      const safePattern = escapeRegex(search);
      query.$or = [
        { name: { $regex: safePattern, $options: 'i' } },
        { shortDescription: { $regex: safePattern, $options: 'i' } },
        { description: { $regex: safePattern, $options: 'i' } },
      ];
    }

    const [total, products] = await Promise.all([
      Product.countDocuments(query),
      Product.find(query).sort({ createdAt: -1, _id: -1 }).skip(skip).limit(limit).lean(),
    ]);

    return {
      products: products.map(serializeProduct),
      total,
      hasMore: skip + products.length < total,
    };
  } catch {
    const filtered = initialProducts.filter((p) => {
      if (category && category !== 'All' && p.category !== category) return false;
      if (search) {
        const q = search.toLowerCase();
        const hay = `${p.name} ${p.shortDescription || ''} ${p.description || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    const sliced = filtered.slice(skip, skip + limit).map(serializeProduct);
    return {
      products: sliced,
      total: filtered.length,
      hasMore: skip + sliced.length < filtered.length,
    };
  }
}

export async function getPublicProductBySlug(slug: string): Promise<PublicProduct | null> {
  try {
    await connectDB();

    let product: any = null;
    if (mongoose.Types.ObjectId.isValid(slug)) {
      product = await Product.findById(slug).lean();
    }
    if (!product) {
      product = await Product.findOne({ slug }).lean();
    }
    if (product) {
      return serializeProduct(product);
    }

    const count = await Product.countDocuments();
    if (count === 0) {
      const fallback = initialProducts.find((p) => p.slug === slug);
      return fallback ? serializeProduct(fallback) : null;
    }
    return null;
  } catch {
    const fallback = initialProducts.find((p) => p.slug === slug);
    return fallback ? serializeProduct(fallback) : null;
  }
}

export async function getRelatedProducts(
  category: string,
  excludeSlug: string,
  limit: number = 3
): Promise<PublicProduct[]> {
  try {
    await connectDB();
    const docs = await Product.find({
      category,
      slug: { $ne: excludeSlug },
    })
      .sort({ isFeatured: -1, createdAt: -1 })
      .limit(limit)
      .lean();
    if (docs.length > 0) {
      return docs.map(serializeProduct);
    }
    const count = await Product.countDocuments();
    if (count > 0) return [];
  } catch {
    // Fall back to initialProducts below
  }

  return initialProducts
    .filter((p) => p.category === category && p.slug !== excludeSlug)
    .slice(0, limit)
    .map(serializeProduct);
}

export async function getAllProductSlugs(): Promise<{ slug: string; updatedAt?: string }[]> {
  try {
    await connectDB();
    const docs = await Product.find({}, { slug: 1, updatedAt: 1 }).sort({ updatedAt: -1 }).lean();
    if (docs.length > 0) {
      return docs
        .filter((d) => Boolean(d.slug))
        .map((d) => ({
          slug: String(d.slug),
          ...(d.updatedAt ? { updatedAt: new Date(d.updatedAt).toISOString() } : {}),
        }));
    }
  } catch {
    // Fall back to initialProducts below
  }

  return initialProducts
    .filter((p) => Boolean(p.slug))
    .map((p) => ({ slug: String(p.slug) }));
}
