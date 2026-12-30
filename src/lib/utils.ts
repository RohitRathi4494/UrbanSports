export function formatPrice(price: number): string {
  return '₹' + price.toLocaleString('en-IN', { maximumFractionDigits: 2 });
}

export function calculateDiscount(mrp: number, price: number): number {
  if (mrp <= 0) return 0;
  return Math.round(((mrp - price) / mrp) * 100);
}

export function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category_id: string;
  brand: string;
  sku: string;
  description: string;
  features: string[];
  specifications: Record<string, string>;
  price: number;
  mrp: number;
  images: string[];
  variants?: string[];
  stock: number;
  low_stock_threshold: number;
  status: 'active' | 'inactive' | 'out_of_stock';
  is_featured: boolean;
  is_new_arrival: boolean;
  tags: string[];
  meta_title: string;
  meta_description: string;
  display_order: number;
  created_at: string;
  updated_at: string;
  category_name?: string;
  category_slug?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image_url: string;
  display_order: number;
  is_active: boolean;
  product_count?: number;
}

export interface Order {
  id: string;
  order_number: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  shipping_address: {
    address: string;
    city: string;
    state: string;
    pincode: string;
  };
  items: OrderItem[];
  subtotal: number;
  delivery_charge: number;
  discount: number;
  total: number;
  promo_code: string;
  payment_method: 'razorpay' | 'whatsapp_cod';
  payment_status: 'pending' | 'paid' | 'failed';
  razorpay_order_id: string;
  razorpay_payment_id: string;
  fulfillment_status: 'pending' | 'confirmed' | 'packed' | 'shipped' | 'delivered' | 'cancelled';
  admin_notes: string;
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  product_id: string;
  name: string;
  price: number;
  mrp: number;
  quantity: number;
  image: string;
}

export interface PromoCode {
  id: string;
  code: string;
  discount_type: 'percentage' | 'flat';
  discount_value: number;
  min_order_value: number;
  expiry_date: string;
  usage_limit: number;
  usage_count: number;
  is_active: boolean;
}
