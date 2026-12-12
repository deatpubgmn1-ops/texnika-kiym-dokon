import { PRODUCTS_PART_1 } from './productsPart1';
import { PRODUCTS_PART_2 } from './productsPart2';
import { Product } from '../types/store';

export const PRODUCTS: Product[] = [...PRODUCTS_PART_1, ...PRODUCTS_PART_2];

export const FEATURED_PRODUCTS: Product[] = PRODUCTS.filter((p) => p.isFeatured);

export const BRANDS: string[] = Array.from(new Set(PRODUCTS.map((p) => p.brand))).sort();

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}
