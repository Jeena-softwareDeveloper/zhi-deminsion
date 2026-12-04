import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Product } from '@/lib/models/Product';
import { initialProducts } from '@/lib/data/initialData';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  const search = searchParams.get('search');
  const featured = searchParams.get('featured');
  const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10) || 1);
  const limit = Math.max(1, parseInt(searchParams.get('limit') || '100', 10) || 100);
  const skipParam = searchParams.get('skip');
  const skip = skipParam !== null ? Math.max(0, parseInt(skipParam, 10) || 0) : (page - 1) * limit;

  try {
    await connectDB();

    const query: any = {};
    if (category && category !== 'All') {
      query.category = category;
    }
    if (featured === 'true') {
      query.isFeatured = true;
    }
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { shortDescription: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    const [total, products] = await Promise.all([
      Product.countDocuments(query),
      Product.find(query).sort({ createdAt: -1, _id: -1 }).skip(skip).limit(limit),
    ]);

    return NextResponse.json({
      success: true,
      count: products.length,
      total,
      page,
      limit,
      hasMore: skip + products.length < total,
      products,
    });
  } catch {
    const filtered = initialProducts.filter((p) => {
      if (category && category !== 'All' && p.category !== category) return false;
      if (featured === 'true' && !p.isFeatured) return false;
      if (search) {
        const q = search.toLowerCase();
        const hay = `${p.name} ${p.shortDescription || ''} ${p.description || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    const sliced = filtered.slice(skip, skip + limit);
    return NextResponse.json({
      success: true,
      count: sliced.length,
      total: filtered.length,
      page,
      limit,
      hasMore: skip + sliced.length < filtered.length,
      products: sliced,
      fallback: true,
    });
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();
    
    // Auto-generate slug if not provided
    if (!body.slug && body.name) {
      body.slug = body.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    }

    const newProduct = await Product.create(body);
    return NextResponse.json({ success: true, product: newProduct }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

