import { CategorySlug } from './category';

/** Escala de tallas colombiana / EU manejada por la tienda. */
export const SHOE_SIZES = [37, 38, 39, 40, 41, 42, 43, 44] as const;
export type ShoeSize = (typeof SHOE_SIZES)[number];

export interface ProductColor {
  /** Nombre visible, p. ej. "Negro / Blanco". */
  name: string;
  /** Color de muestra para el swatch (solo decorativo). */
  hex: string;
}

export interface SizeAvailability {
  size: ShoeSize;
  inStock: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: CategorySlug;
  description: string;
  /** Precio final en COP (entero, IVA incluido). */
  price: number;
  /** Precio anterior en COP; si es mayor que `price`, el producto está en oferta. */
  compareAtPrice?: number;
  /** Rutas servidas desde `public/` (2 a 4 por producto). */
  images: string[];
  colors: ProductColor[];
  sizes: SizeAvailability[];
}

/** Combinación concreta que el cliente elige de un producto. */
export interface ProductVariant {
  color: ProductColor;
  size: ShoeSize;
}
