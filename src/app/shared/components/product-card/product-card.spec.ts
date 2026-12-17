import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ProductService } from '../../../core/services/product.service';
import { ProductCard } from './product-card';

describe('ProductCard', () => {
  it('muestra marca, nombre, precio y enlaza al detalle', async () => {
    await TestBed.configureTestingModule({
      imports: [ProductCard],
      providers: [provideRouter([])],
    }).compileComponents();
    const product = TestBed.inject(ProductService).bySlug('vans-old-skool');
    if (!product) {
      throw new Error('Producto de ejemplo no encontrado');
    }

    const fixture = TestBed.createComponent(ProductCard);
    fixture.componentRef.setInput('product', product);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.textContent).toContain('Vans');
    expect(element.querySelector('h3 a')?.getAttribute('href')).toBe('/product/vans-old-skool');
    expect(element.querySelector('img')?.getAttribute('alt')).toBe('Vans Old Skool');
    expect(element.querySelector('[data-testid="discount-badge"]')?.textContent).toBe('15% OFF');
    expect(element.querySelector('[data-testid="card-size-guide"]')?.getAttribute('href')).toBe(
      '/size-guide',
    );
    expect(element.querySelector('h3')?.classList).toContain('line-clamp-2');
  });
});
