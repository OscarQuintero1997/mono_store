/** Identificadores de las categorías del catálogo (usados en URLs y filtros). */
export type CategorySlug = 'running' | 'urbano' | 'clasicos' | 'deportivos';

export interface Category {
  slug: CategorySlug;
  /** Nombre completo, p. ej. "Urbano / Streetwear". */
  name: string;
  /** Nombre corto para navegación, p. ej. "Urbano". */
  shortName: string;
  description: string;
}
