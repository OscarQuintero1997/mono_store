import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { Cart } from './cart';

describe('Cart', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [Cart],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('muestra el estado vacío', () => {
    const fixture = TestBed.createComponent(Cart);
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Tu carrito está vacío');
  });

  it('muestra líneas y subtotal en COP', () => {
    TestBed.inject(CartService).add(
      {
        productId: 'p1',
        slug: 'p1',
        name: 'Tenis Prueba',
        brand: 'Marca',
        image: '',
        unitPrice: 189000,
        variant: { color: { name: 'Negro', hex: '#000' }, size: 41 },
      },
      2,
    );
    const fixture = TestBed.createComponent(Cart);
    fixture.detectChanges();
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Talla 41');
    expect(text).toContain('$378.000');
  });
});
