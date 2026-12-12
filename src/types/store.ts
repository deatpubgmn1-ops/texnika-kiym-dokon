export type CategoryId =
  | 'elektronika'
  | 'kiyim-kechak'
  | 'uy-interyer'
  | 'soat-aksessuar'
  | 'gozallik-sport';

export interface CategoryInfo {
  id: CategoryId;
  name: string;
  shortName: string;
  description: string;
  coverImage: string;
  subcategories: string[];
}

export interface CollectionInfo {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  coverImage: string;
  productIds: string[];
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductReview {
  id: string;
  productId: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  comment: string;
}

export interface Product {
  id: string;
  sku: string;
  slug: string;
  name: string;
  brand: string;
  category: CategoryId;
  categoryName: string;
  subcategory: string;
  price: number;
  compareAtPrice?: number;
  image: string;
  inStock: boolean;
  stockCount: number;
  isNew?: boolean;
  isFeatured?: boolean;
  rating: number;
  reviewCount: number;
  shortDescription: string;
  description: string;
  variants: string[];
  variantLabel: string;
  specs: ProductSpec[];
  tags: string[];
}

export interface CartItem {
  productId: string;
  variant: string;
  quantity: number;
}

export type PaymentMethod = 'cod' | 'card';
export type DeliveryMethod = 'courier' | 'pickup';
export type OrderStatus = 'Tasdiqlandi' | 'Tayyorlanmoqda' | 'Yo\'lda' | 'Yetkazildi';

export interface Order {
  id: string;
  createdAt: string;
  customerName: string;
  phone: string;
  region: string;
  address: string;
  deliveryMethod: DeliveryMethod;
  paymentMethod: PaymentMethod;
  note?: string;
  items: {
    productId: string;
    name: string;
    brand: string;
    image: string;
    variant: string;
    price: number;
    quantity: number;
  }[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  promoCode?: string;
  status: OrderStatus;
}
