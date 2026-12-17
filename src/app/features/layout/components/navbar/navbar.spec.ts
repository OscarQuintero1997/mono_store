import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CartService } from '../../../../core/services/cart.service';
import { Navbar } from './navbar';

describe('Navbar', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [Navbar],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  function render(): HTMLElement {
    const fixture = TestBed.createComponent(Navbar);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  it('muestra el carrito vacío sin badge', () => {
    const element = render();
    const cartLink = element.querySelector('a[href="/cart"]');
    expect(cartLink?.getAttribute('aria-label')).toBe('Carrito, vacío');
    expect(element.querySelector('[data-testid="cart-badge"]')).toBeNull();
  });

  it('muestra el badge con la cantidad del carrito', async () => {
    TestBed.inject(CartService).add(
      {
        productId: 'p1',
        slug: 'p1',
        name: 'Tenis',
        brand: 'Marca',
        image: '',
        unitPrice: 100000,
        variant: { color: { name: 'Negro', hex: '#000' }, size: 40 },
      },
      2,
    );
    const element = render();
    expect(element.querySelector('[data-testid="cart-badge"]')?.textContent?.trim()).toBe('2');
    expect(element.querySelector('a[href="/cart"]')?.getAttribute('aria-label')).toBe(
      'Carrito, 2 productos',
    );
  });

  it('abre y cierra el menú móvil', () => {
    const fixture = TestBed.createComponent(Navbar);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    const toggle = element.querySelector<HTMLButtonElement>('button[aria-controls="mobile-menu"]');

    toggle?.click();
    fixture.detectChanges();
    expect(toggle?.getAttribute('aria-expanded')).toBe('true');
    expect(element.querySelector('#mobile-menu')?.classList.contains('hidden')).toBe(false);

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();
    expect(toggle?.getAttribute('aria-expanded')).toBe('false');
  });
});
