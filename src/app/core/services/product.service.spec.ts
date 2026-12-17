import { TestBed } from '@angular/core/testing';
import { discountPercent, filterProducts, normalizeText, ProductService } from './product.service';

describe('ProductService', () => {
  function createService(): ProductService {
    return TestBed.inject(ProductService);
  }

  it('expone de 6 a 8 productos de ejemplo con slugs únicos e imágenes', () => {
    const products = createService().all();
    expect(products.length).toBeGreaterThanOrEqual(6);
    expect(products.length).toBeLessThanOrEqual(8);
    expect(new Set(products.map((product) => product.slug)).size).toBe(products.length);
    for (const product of products) {
      expect(product.images.length).toBeGreaterThanOrEqual(2);
      expect(Number.isInteger(product.price)).toBe(true);
      expect(product.colors.length).toBeGreaterThan(0);
      expect(product.sizes.map((entry) => entry.size)).toEqual([37, 38, 39, 40, 41, 42, 43]);
    }
  });

  it('busca por slug', () => {
    const service = createService();
    expect(service.bySlug('vans-old-skool')?.brand).toBe('Vans');
    expect(service.bySlug('no-existe')).toBeUndefined();
  });

  it('lista marcas únicas ordenadas', () => {
    const brands = createService().brands();
    expect(brands).toEqual([...new Set(brands)].sort((a, b) => a.localeCompare(b, 'es')));
    expect(brands).toContain('Nike');
  });

  it('filtra por texto sin distinguir mayúsculas ni tildes', () => {
    const products = createService().all();
    expect(filterProducts(products, { search: 'VANS' }).map((p) => p.slug)).toEqual([
      'vans-old-skool',
    ]);
    expect(filterProducts(products, { search: 'nike pegasus' }).length).toBe(1);
    expect(normalizeText(' Clásicos ')).toBe('clasicos');
  });

  it('filtra por categoría, marca y talla disponible', () => {
    const products = createService().all();
    const running = filterProducts(products, { category: 'running' });
    expect(running.length).toBeGreaterThan(0);
    expect(running.every((product) => product.category === 'running')).toBe(true);

    const nike = filterProducts(products, { brand: 'Nike' });
    expect(nike.every((product) => product.brand === 'Nike')).toBe(true);

    const size37 = filterProducts(products, { size: 37 });
    expect(size37.map((product) => product.slug)).not.toContain('nike-air-force-1-07');
    expect(size37.every((product) => product.sizes.some((s) => s.size === 37 && s.inStock))).toBe(
      true,
    );
  });

  it('calcula el porcentaje de descuento redondeado', () => {
    expect(discountPercent(220000, 260000)).toBe(15);
    expect(discountPercent(220000)).toBe(0);
    expect(discountPercent(220000, 200000)).toBe(0);
  });

  it('expone la guía de tallas de hombre y mujer con filas CO, EURO, USA y CM alineadas', () => {
    const [men, women] = createService().sizeGuide();
    expect(men.label).toBe('Hombre');
    expect(women.label).toBe('Mujer');
    for (const table of [men, women]) {
      expect(table.rows.map((row) => row.label)).toEqual(['CO', 'EURO', 'USA', 'CM']);
      const lengths = new Set(table.rows.map((row) => row.values.length));
      expect(lengths.size).toBe(1);
    }
    expect(men.rows[0].values).toHaveLength(17);
    expect(men.rows[1].values.at(-1)).toBe(48.5);
    expect(women.rows[0].values).toHaveLength(13);
    expect(women.rows[3].values).toEqual([
      22, 22.5, 23, 23.5, 24, 24.5, 25, 25.5, 26, 26.5, 27, 27.5, 28,
    ]);
  });
});
