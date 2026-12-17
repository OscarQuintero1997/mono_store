import { CategorySlug } from './category';
import { ShoeSize } from './product';

/** Criterios del catálogo. Un campo vacío / `null` no filtra. */
export interface ProductFilters {
  /** Texto libre: busca en nombre y marca (sin distinguir mayúsculas ni tildes). */
  search: string;
  category: CategorySlug | '';
  brand: string;
  /** Talla que debe estar disponible. */
  size: ShoeSize | null;
}

export interface SizeGuideRow {
  eu: ShoeSize;
  cm: number;
  us: number;
}
