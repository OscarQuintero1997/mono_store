import { Product, ShoeSize, SizeAvailability } from '../../shared/interfaces';

/**
 * CATÁLOGO DE EJEMPLO (datos de prueba).
 *
 * Marcas y modelos solo como referencia de muestra; precios, stock e imágenes son ficticios.
 * Para usar fotos reales, reemplaza los archivos de `public/images/products/` conservando el
 * nombre (`<slug>-<n>.svg`) o cambia las rutas de `images` (p. ej. a `.webp` 800×600).
 */

const SAMPLE_SIZES: readonly ShoeSize[] = [37, 38, 39, 40, 41, 42, 43];

/** Tallas 37–43; las indicadas quedan agotadas. */
function sizes(soldOut: readonly ShoeSize[] = []): SizeAvailability[] {
  return SAMPLE_SIZES.map((size) => ({ size, inStock: !soldOut.includes(size) }));
}

function images(slug: string): string[] {
  return [1, 2, 3].map((index) => `/images/products/${slug}-${index}.svg`);
}

export const PRODUCTS: readonly Product[] = [
  {
    id: 'MS-URB-001',
    slug: 'nike-air-force-1-07',
    name: "Air Force 1 '07",
    brand: 'Nike',
    category: 'urbano',
    description:
      'Silueta de cancha convertida en ícono urbano. Capellada en cuero sintético, suela de goma y amortiguación para el día a día.',
    price: 420000,
    images: images('nike-air-force-1-07'),
    colors: [
      { name: 'Blanco', hex: '#f4f4f5' },
      { name: 'Negro', hex: '#18181b' },
    ],
    sizes: sizes([37]),
  },
  {
    id: 'MS-URB-002',
    slug: 'adidas-forum-low',
    name: 'Forum Low',
    brand: 'Adidas',
    category: 'urbano',
    description:
      'Estilo retro de baloncesto con correa en el tobillo y detalles en contraste. Cómodo y fácil de combinar.',
    price: 349000,
    compareAtPrice: 399000,
    images: images('adidas-forum-low'),
    colors: [
      { name: 'Blanco / Azul', hex: '#1d4ed8' },
      { name: 'Blanco / Verde', hex: '#15803d' },
    ],
    sizes: sizes([43]),
  },
  {
    id: 'MS-URB-003',
    slug: 'new-balance-550',
    name: '550',
    brand: 'New Balance',
    category: 'urbano',
    description:
      'Inspirado en el baloncesto de los 80: perfil bajo, cuero sintético perforado y suela cupsole.',
    price: 459000,
    images: images('new-balance-550'),
    colors: [
      { name: 'Blanco / Verde', hex: '#15803d' },
      { name: 'Blanco / Gris', hex: '#a1a1aa' },
    ],
    sizes: sizes([38, 42]),
  },
  {
    id: 'MS-RUN-001',
    slug: 'nike-pegasus-41',
    name: 'Pegasus 41',
    brand: 'Nike',
    category: 'running',
    description:
      'Running diario con espuma reactiva y malla transpirable. Para rodajes suaves y entrenamientos de ritmo.',
    price: 489000,
    compareAtPrice: 559000,
    images: images('nike-pegasus-41'),
    colors: [
      { name: 'Gris oscuro / Naranja', hex: '#1f2937' },
      { name: 'Negro / Blanco', hex: '#0c0a09' },
    ],
    sizes: sizes(),
  },
  {
    id: 'MS-RUN-002',
    slug: 'puma-velocity-nitro-3',
    name: 'Velocity Nitro 3',
    brand: 'Puma',
    category: 'running',
    description:
      'Ligero y con buen agarre en mojado. Amortiguación con espuma infundida en nitrógeno.',
    price: 329000,
    images: images('puma-velocity-nitro-3'),
    colors: [
      { name: 'Rojo / Amarillo', hex: '#be123c' },
      { name: 'Negro', hex: '#18181b' },
    ],
    sizes: sizes([37, 38]),
  },
  {
    id: 'MS-CLA-001',
    slug: 'converse-chuck-taylor-all-star',
    name: 'Chuck Taylor All Star',
    brand: 'Converse',
    category: 'clasicos',
    description: 'El clásico de lona de caña baja. Puntera de goma y suela vulcanizada.',
    price: 185000,
    images: images('converse-chuck-taylor-all-star'),
    colors: [
      { name: 'Negro', hex: '#18181b' },
      { name: 'Blanco', hex: '#f4f4f5' },
      { name: 'Rojo', hex: '#dc2626' },
    ],
    sizes: sizes(),
  },
  {
    id: 'MS-CLA-002',
    slug: 'vans-old-skool',
    name: 'Old Skool',
    brand: 'Vans',
    category: 'clasicos',
    description:
      'Skate clásico con franja lateral, lona y gamuza, cuello acolchado y suela waffle de goma.',
    price: 220000,
    compareAtPrice: 260000,
    images: images('vans-old-skool'),
    colors: [
      { name: 'Negro / Blanco', hex: '#0c0a09' },
      { name: 'Azul marino', hex: '#1e3a8a' },
    ],
    sizes: sizes([41]),
  },
  {
    id: 'MS-DEP-001',
    slug: 'nike-metcon-9',
    name: 'Metcon 9',
    brand: 'Nike',
    category: 'deportivos',
    description:
      'Para gimnasio y entrenamiento funcional: talón estable para levantamientos y tracción para saltos.',
    price: 529000,
    images: images('nike-metcon-9'),
    colors: [{ name: 'Gris / Cian', hex: '#475569' }],
    sizes: sizes([37, 43]),
  },
];
