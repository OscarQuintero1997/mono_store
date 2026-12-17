import { SizeGuideRow, SizeGuideTable } from '../../shared/interfaces';

type SizeValues = Record<SizeGuideRow['system'], readonly number[]>;

const SYSTEMS: readonly Omit<SizeGuideRow, 'values'>[] = [
  { system: 'co', label: 'CO', description: 'Talla Colombia' },
  { system: 'euro', label: 'EURO', description: 'Talla europea' },
  { system: 'usa', label: 'USA', description: 'Talla Estados Unidos' },
  { system: 'cm', label: 'CM', description: 'Largo del pie en centímetros' },
];

function toRows(values: SizeValues): readonly SizeGuideRow[] {
  return SYSTEMS.map((system) => ({ ...system, values: values[system.system] }));
}

/** Tabla de equivalencias de tallas (Colombia, Europa, Estados Unidos y largo del pie). */
export const SIZE_GUIDE: readonly SizeGuideTable[] = [
  {
    gender: 'men',
    label: 'Hombre',
    rows: toRows({
      co: [37, 37.5, 38, 38.5, 39, 39.5, 40, 40.5, 41, 41.5, 42, 42.5, 43, 43.5, 44, 44.5, 45],
      euro: [38.5, 39, 40, 40.5, 41, 42, 42.5, 43, 44, 44.5, 45, 45.5, 46, 47, 47.5, 48, 48.5],
      usa: [6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12, 12.5, 13, 13.5, 14],
      cm: [24, 24.5, 25, 25.5, 26, 26.5, 27, 27.5, 28, 28.5, 29, 29.5, 30, 30.5, 31, 31.5, 32],
    }),
  },
  {
    gender: 'women',
    label: 'Mujer',
    rows: toRows({
      co: [35, 35.5, 36, 36.5, 37, 37.5, 38, 38.5, 39, 39.5, 40, 40.5, 41],
      euro: [35, 35.5, 36, 36.5, 37, 37.5, 38, 38.5, 39, 39.5, 40, 40.5, 41],
      usa: [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11],
      cm: [22, 22.5, 23, 23.5, 24, 24.5, 25, 25.5, 26, 26.5, 27, 27.5, 28],
    }),
  },
];
