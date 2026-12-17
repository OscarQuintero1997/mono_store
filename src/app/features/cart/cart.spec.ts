import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { Cart } from './cart';

const LINE = {
  productId: 'p1',
  slug: 'p1',
  name: 'Tenis Prueba',
  brand: 'Marca',
  image: '',
  unitPrice: 189000,
  variant: { color: { name: 'Negro', hex: '#000' }, size: 41 as const },
};

describe('Cart', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [Cart],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  function render(): ComponentFixture<Cart> {
    const fixture = TestBed.createComponent(Cart);
    fixture.detectChanges();
    return fixture;
  }

  function fill(fixture: ComponentFixture<Cart>, id: string, value: string): void {
    const control = (fixture.nativeElement as HTMLElement).querySelector<
      HTMLInputElement | HTMLSelectElement
    >(`#${id}`);
    if (!control) {
      throw new Error(`No existe #${id}`);
    }
    control.value = value;
    control.dispatchEvent(new Event(control instanceof HTMLSelectElement ? 'change' : 'input'));
  }

  it('muestra el estado vacío', () => {
    expect((render().nativeElement as HTMLElement).textContent).toContain('Tu carrito está vacío');
  });

  it('muestra líneas y total en COP', () => {
    TestBed.inject(CartService).add(LINE, 2);
    const text = (render().nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Talla 41');
    expect(text).toContain('$378.000');
  });

  it('edita cantidades y elimina pares', () => {
    const cart = TestBed.inject(CartService);
    cart.add(LINE, 2);
    const fixture = render();
    const element = fixture.nativeElement as HTMLElement;

    element
      .querySelector<HTMLButtonElement>('button[aria-label="Agregar un par de Tenis Prueba"]')
      ?.click();
    fixture.detectChanges();
    expect(cart.count()).toBe(3);
    expect(element.querySelector('[data-testid="cart-total"]')?.textContent).toContain('$567.000');

    element
      .querySelector<HTMLButtonElement>('button[aria-label="Quitar un par de Tenis Prueba"]')
      ?.click();
    fixture.detectChanges();
    expect(cart.count()).toBe(2);

    element
      .querySelector<HTMLButtonElement>('button[aria-label^="Eliminar Tenis Prueba"]')
      ?.click();
    fixture.detectChanges();
    expect(cart.isEmpty()).toBe(true);
    expect(element.textContent).toContain('Tu carrito está vacío');
  });

  it('valida el formulario y no abre WhatsApp si faltan datos', () => {
    TestBed.inject(CartService).add(LINE);
    const open = vi.spyOn(window, 'open').mockReturnValue(null);
    const fixture = render();
    const element = fixture.nativeElement as HTMLElement;

    element.querySelector<HTMLButtonElement>('form button[type="submit"]')?.click();
    fixture.detectChanges();

    expect(open).not.toHaveBeenCalled();
    expect(element.querySelector('#checkout-fullName')?.getAttribute('aria-invalid')).toBe('true');
    expect(document.activeElement?.id).toBe('checkout-fullName');
    open.mockRestore();
  });

  it('abre wa.me con el pedido estructurado', () => {
    TestBed.inject(CartService).add(LINE, 2);
    const open = vi.spyOn(window, 'open').mockReturnValue(null);
    const fixture = render();
    fill(fixture, 'checkout-fullName', 'Ana Pérez');
    fill(fixture, 'checkout-city', 'Cali, Valle del Cauca');
    fill(fixture, 'checkout-address', 'Carrera 5 # 10-20');
    fill(fixture, 'checkout-paymentMethod', 'Nequi / Daviplata');
    fixture.detectChanges();

    (fixture.nativeElement as HTMLElement)
      .querySelector<HTMLButtonElement>('form button[type="submit"]')
      ?.click();
    fixture.detectChanges();

    expect(open).toHaveBeenCalledTimes(1);
    const url = String(open.mock.calls[0][0]);
    expect(url.startsWith('https://wa.me/573215832115?text=')).toBe(true);
    const text = decodeURIComponent(url.split('?text=')[1]);
    expect(text).toContain('Talla: 41 · Color: Negro');
    expect(text).toContain('Cantidad: 2');
    expect(text).toContain('*Total: $378.000*');
    expect(text).toContain('Método de pago: Nequi / Daviplata');
    open.mockRestore();
  });

  it('vacía el carrito tras enviar y muestra la confirmación con el enlace de respaldo', async () => {
    const cart = TestBed.inject(CartService);
    cart.add(LINE, 2);
    const open = vi.spyOn(window, 'open').mockReturnValue(null);
    const fixture = render();
    fill(fixture, 'checkout-fullName', 'Ana Pérez');
    fill(fixture, 'checkout-city', 'Cali, Valle del Cauca');
    fill(fixture, 'checkout-address', 'Carrera 5 # 10-20');
    fill(fixture, 'checkout-paymentMethod', 'Pago contraentrega');
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    element.querySelector<HTMLButtonElement>('form button[type="submit"]')?.click();
    await fixture.whenStable();

    expect(open).toHaveBeenCalledTimes(1);
    expect(cart.isEmpty()).toBe(true);
    expect(localStorage.getItem('mono_store.cart.v1')).toBe('[]');
    const confirmation = element.querySelector<HTMLElement>('#order-confirmation');
    expect(confirmation?.textContent).toContain('¡Tu pedido está listo en WhatsApp!');
    expect(confirmation?.textContent).toContain('escríbenos directamente en el chat');
    expect(confirmation?.querySelector('a')?.getAttribute('href')).toBe(
      String(open.mock.calls[0][0]),
    );
    expect(document.activeElement).toBe(confirmation);
    expect(element.querySelector('form')).toBeNull();
    expect(element.textContent).not.toContain('Tu carrito está vacío');
    open.mockRestore();
  });
});
