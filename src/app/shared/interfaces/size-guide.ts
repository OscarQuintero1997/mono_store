export type SizeGuideGender = 'men' | 'women';

/** Sistemas de medida de la tabla de equivalencias. */
export type SizeSystem = 'co' | 'euro' | 'usa' | 'cm';

/** Una fila de la tabla: todas las tallas de un sistema, en el mismo orden que las demás filas. */
export interface SizeGuideRow {
  system: SizeSystem;
  /** Etiqueta visible, p. ej. "CO" o "CM". */
  label: string;
  /** Descripción para lectores de pantalla, p. ej. "Talla Colombia". */
  description: string;
  values: readonly number[];
}

/** Tabla de equivalencias de un género (Hombre / Mujer). */
export interface SizeGuideTable {
  gender: SizeGuideGender;
  label: string;
  rows: readonly SizeGuideRow[];
}
