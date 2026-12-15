export const BRAND_INFO = {
  name: 'ZHI DIMENSION',
  tagline: 'Built with Purpose. Made for Progress.',
  subtitle: 'Innovative Products for Agriculture, Homes & Industries.',
  positioning: 'An Independent Product Manufacturing Brand',
  whatsappNumber: '919344335271',
  phoneDisplay: '+91 93443 35271',
  secondaryPhoneNumber: '916379923363',
  secondaryPhoneDisplay: '+91 63799 23363',
  email: 'sales@zhidimension.com',
  hours: 'Mon - Sat: 9:00 AM - 6:00 PM',
  addressLine1: '76, Sathy-Athani Main Road',
  addressLine2: 'Vaniputhur 638506',
  location: '76, Sathy-Athani Main Road, Vaniputhur 638506',
} as const;

export const APPROVED_CATEGORIES = [
  'Material Handling & Workshop Storage',
] as const;

export type ApprovedCategory = (typeof APPROVED_CATEGORIES)[number];

export interface CategoryMeta {
  name: ApprovedCategory;
  slug: string;
  navLabel: string;
  description: string;
  href: string;
}

export interface NavCategoryItem {
  name: string;
  slug: string;
  href: string;
}

export const CATEGORY_DETAILS: CategoryMeta[] = [
  {
    name: 'Material Handling & Workshop Storage',
    slug: 'material-handling',
    navLabel: 'Material Handling',
    description:
      'Heavy-duty industrial trolleys, multi-tier parts organizer racks, and mobile workshop utility carts built for rugged daily logistics.',
    href: '/products?category=Material+Handling+%26+Workshop+Storage',
  },
];

export const DEFAULT_NAV_CATEGORIES: NavCategoryItem[] = CATEGORY_DETAILS.map((c) => ({
  name: c.name,
  slug: c.slug,
  href: c.href,
}));

/**
 * Fetch active product categories with fallback to static defaults.
 */
export async function fetchActiveNavCategories(): Promise<NavCategoryItem[]> {
  try {
    const res = await fetch('/api/categories?activeOnly=true');
    const data = await res.json();
    if (data.success && Array.isArray(data.categories) && data.categories.length > 0) {
      return data.categories.map((c: { name: string; slug?: string }) => ({
        name: c.name,
        slug: c.slug || c.name,
        href: `/products?category=${encodeURIComponent(c.name)}`,
      }));
    }
  } catch {
    // Keep static CATEGORY_DETAILS fallback
  }
  return DEFAULT_NAV_CATEGORIES;
}

export const DEFAULT_WHATSAPP_MESSAGE =
  'Hello ZHI DIMENSION, I am interested in your products. Please share your order details.';

/**
 * Build a WhatsApp click-to-chat URL with a pre-filled enquiry message.
 */
export function getWhatsAppUrl(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  return `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Build a product-specific WhatsApp enquiry URL.
 */
export function getProductWhatsAppUrl(
  productName: string,
  category?: string,
  quantity?: string
): string {
  const details = [
    `Hello ZHI DIMENSION, I am interested in ordering *${productName}*`,
    category ? ` (${category})` : '',
    '. Please share order details',
    quantity ? ` for quantity: ${quantity}` : '',
    '.',
  ].join('');
  return getWhatsAppUrl(details);
}

/**
 * Build a product-specific WhatsApp individual unit order URL.
 */
export function getIndividualOrderWhatsAppUrl(
  productName: string,
  category?: string
): string {
  const details = [
    `Hello ZHI DIMENSION, I would like to place an order for *${productName}*`,
    category ? ` (${category})` : '',
    '. Please share product availability and order details.',
  ].join('');
  return getWhatsAppUrl(details);
}
