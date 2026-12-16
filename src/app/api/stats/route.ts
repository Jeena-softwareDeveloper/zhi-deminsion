import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Product } from '@/lib/models/Product';
import { Category } from '@/lib/models/Category';
import { Enquiry } from '@/lib/models/Enquiry';
import { Quotation } from '@/lib/models/Quotation';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await connectDB();

    const [
      actualProductCount,
      actualCategoryCount,
      actualEnquiryCount,
      pendingQuotationsCount,
      lowStockCount,
      recentEnquiries,
      recentProducts,
    ] = await Promise.all([
      Product.countDocuments(),
      Category.countDocuments({ status: { $ne: 'Inactive' } }),
      Enquiry.countDocuments(),
      Quotation.countDocuments({ status: { $in: ['Pending', 'Draft'] } }),
      Product.countDocuments({ stockStatus: 'Low Stock' }),
      Enquiry.find({}).sort({ createdAt: -1 }).limit(10),
      Product.find({}).sort({ createdAt: -1 }).limit(6),
    ]);

    return NextResponse.json({
      success: true,
      stats: {
        totalProducts: actualProductCount,
        totalCategories: actualCategoryCount,
        totalEnquiries: actualEnquiryCount,
        pendingQuotations: pendingQuotationsCount,
        lowStock: lowStockCount,
        actualCounts: {
          products: actualProductCount,
          categories: actualCategoryCount,
          enquiries: actualEnquiryCount,
          quotations: pendingQuotationsCount,
          lowStock: lowStockCount,
        },
      },
      recentEnquiries,
      recentProducts,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

