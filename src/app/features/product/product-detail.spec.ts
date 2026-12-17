import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Meta, Title } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { ProductDetail } from './product-detail';

describe('ProductDetail', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [ProductDetail],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  function render(slug: string): ComponentFixture<ProductDetail> {
    const fixture = TestBed.createComponent(ProductDetail);
    fixture.componentRef.setInput('slug', slug);
    fixture.detectChanges();
    return fixture;
  }

  function submit(fixture: ComponentFixture<ProductDetail>): void {
    (fixture.nativeElement as HTMLElement)
      .querySelector<HTMLButtonElement>('button[type="submit"]')
      ?.click();
    fixture.detectChanges();
  }

  it('muestra el producto con precio, colores, tallas y guía de tallas', () => {
    const element = render('vans-old-skool').nativeElement as HTMLElement;
    expect(element.querySelector('h1')?.textContent).toContain('Old Skool');
    expect(element.textContent).toContain('$220.000');
    expect(element.querySelectorAll('input[formControlName="color"]').length).toBe(2);
    expect(element.querySelectorAll('input[formControlName="size"]').length).toBe(7);
    expect(element.querySelector('#size-41')?.hasAttribute('disabled')).toBe(true);
    expect(element.querySelector('details table')).not.toBeNull();
  });

  it('cambia la imagen principal desde las miniaturas', () => {
    const fixture = render('vans-old-skool');
    const element = fixture.nativeElement as HTMLElement;
    element.querySelector<HTMLButtonElement>('button[aria-label="Ver imagen 2 de 3"]')?.click();
    fixture.detectChanges();
    expect(element.querySelector('[data-testid="main-image"]')?.getAttribute('src')).toContain(
      'vans-old-skool-2.svg',
    );
  });

  it('exige talla antes de agregar al carrito', () => {
    const fixture = render('vans-old-skool');
    submit(fixture);
    expect(
      (fixture.nativeElement as HTMLElement).querySelector('[role="alert"]')?.textContent,
    ).toContain('Elige una talla');
    expect(TestBed.inject(CartService).isEmpty()).toBe(true);
  });

  it('agrega la variante elegida al carrito', () => {
    const fixture = render('vans-old-skool');
    const element = fixture.nativeElement as HTMLElement;
    element.querySelectorAll<HTMLInputElement>('input[formControlName="color"]')[1].click();
    element.querySelector<HTMLInputElement>('#size-42')?.click();
    submit(fixture);

    const [line] = TestBed.inject(CartService).items();
    expect(line.productId).toBe('MS-CLA-002');
    expect(line.variant.size).toBe(42);
    expect(line.variant.color.name).toBe('Azul marino');
    expect(element.textContent).toContain('Agregaste Old Skool · Talla 42 · Azul marino.');
  });

  it('muestra "no encontrado" para un slug desconocido', () => {
    const element = render('no-existe').nativeElement as HTMLElement;
    expect(element.querySelector('h1')?.textContent).toContain('Producto no encontrado');
    expect(TestBed.inject(Title).getTitle()).toBe('Producto no encontrado | mono_store');
    expect(TestBed.inject(Meta).getTag('name="robots"')?.content).toBe('noindex');
  });

  it('actualiza título y meta descripción dinámicos del producto', () => {
    render('vans-old-skool');
    const meta = TestBed.inject(Meta);
    const description = meta.getTag('name="description"')?.content ?? '';
    expect(TestBed.inject(Title).getTitle()).toBe('Vans Old Skool | mono_store');
    expect(description).toContain('$220.000 con IVA incluido');
    expect(description).toContain('WhatsApp');
    expect(meta.getTag('property="og:title"')?.content).toBe('Vans Old Skool | mono_store');
    expect(meta.getTag('name="robots"')).toBeNull();
  });
});
