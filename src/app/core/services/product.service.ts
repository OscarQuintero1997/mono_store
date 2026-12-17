import { Injectable } from '@angular/core';
import { CATEGORIES } from '../data/categories.data';
import { PRODUCTS } from '../data/products.data';
import { SIZE_GUIDE } from '../data/size-guide.data';
import {
  Category,
  Product,
  ProductFilters,
  SHOE_SIZES,
  ShoeSize,
  SizeGuideTable,
} from '../../shared/interfaces';

/** Minúsculas y sin tildes, para búsquedas tolerantes ("clasicos" encuentra "Clásicos"). */
export function normalizeText(value: string): string {
  return value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();
}

export function filterProducts(
  products: readonly Product[],
  filters: Partial<ProductFilters>,
): Product[] {
  const terms = normalizeText(filters.search ?? '')
    .split(/\s+/)
    .filter(Boolean);
  return products.filter((product) => {
    const haystack = normalizeText(`${product.brand} ${product.name}`);
    return (
      terms.every((term) => haystack.includes(term)) &&
      (!filters.category || product.category === filters.category) &&
      (!filters.brand || product.brand === filters.brand) &&
      (filters.size == null ||
        product.sizes.some((entry) => entry.size === filters.size && entry.inStock))
    );
  });
}

/** Porcentaje de descuento redondeado; 0 si no hay precio anterior mayor. */
export function discountPercent(price: number, compareAtPrice?: number): number {
  if (!compareAtPrice || compareAtPrice <= price) {
    return 0;
  }
  return Math.round((1 - price / compareAtPrice) * 100);
}

/**
 * Acceso al catálogo. Hoy lee datos locales de ejemplo; cambiar a API/CMS solo afecta a este
 * servicio.
 */
@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly products = PRODUCTS;

  all(): readonly Product[] {
    return this.products;
  }

  bySlug(slug: string): Product | undefined {
    return this.products.find((product) => product.slug === slug);
  }

  featured(limit = 4): readonly Product[] {
    return this.products.slice(0, limit);
  }

  filter(filters: Partial<ProductFilters>): Product[] {
    return filterProducts(this.products, filters);
  }

  categories(): readonly Category[] {
    return CATEGORIES;
  }

  brands(): string[] {
    return [...new Set(this.products.map((product) => product.brand))].sort((a, b) =>
      a.localeCompare(b, 'es'),
    );
  }

  sizes(): readonly ShoeSize[] {
    return SHOE_SIZES;
  }

  sizeGuide(): readonly SizeGuideTable[] {
    return SIZE_GUIDE;
  }
}
