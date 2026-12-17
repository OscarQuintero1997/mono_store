import { PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { CART_STORAGE_KEY, COMMERCE } from '../config/store.config';
import { CartItem } from '../../shared/interfaces';
import { CartService, cartLineKey } from './cart.service';

const BASE_ITEM: Omit<CartItem, 'quantity'> = {
  productId: 'p1',
  slug: 'tenis-prueba',
  name: 'Tenis de prueba',
  brand: 'Marca',
  image: '/images/products/placeholder.svg',
  unitPrice: 189000,
  variant: { color: { name: 'Negro', hex: '#000000' }, size: 40 },
};

describe('CartService', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  function createService(): CartService {
    return TestBed.inject(CartService);
  }

  it('empieza vacío', () => {
    const cart = createService();
    expect(cart.count()).toBe(0);
    expect(cart.subtotal()).toBe(0);
    expect(cart.isEmpty()).toBe(true);
  });

  it('fusiona la misma variante y separa tallas distintas', () => {
    const cart = createService();
    cart.add(BASE_ITEM);
    cart.add(BASE_ITEM, 2);
    cart.add({ ...BASE_ITEM, variant: { ...BASE_ITEM.variant, size: 41 } });

    expect(cart.items().length).toBe(2);
    expect(cart.count()).toBe(4);
    expect(cart.subtotal()).toBe(4 * 189000);
  });

  it('limita la cantidad por línea y elimina con cantidad 0', () => {
    const cart = createService();
    cart.add(BASE_ITEM);
    const key = cartLineKey(cart.items()[0]);

    cart.updateQuantity(key, 999);
    expect(cart.count()).toBe(COMMERCE.maxQuantityPerLine);

    cart.updateQuantity(key, 0);
    expect(cart.isEmpty()).toBe(true);
  });

  it('persiste en localStorage', () => {
    const cart = createService();
    cart.add(BASE_ITEM, 2);

    const stored = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) ?? '[]') as CartItem[];
    expect(stored[0].quantity).toBe(2);
  });

  it('restaura el carrito guardado e ignora datos inválidos', () => {
    localStorage.setItem(
      CART_STORAGE_KEY,
      JSON.stringify([{ ...BASE_ITEM, quantity: 3 }, { basura: true }]),
    );
    const cart = createService();
    cart.restore();

    expect(cart.items().length).toBe(1);
    expect(cart.count()).toBe(3);
  });

  it('agregar antes de restaurar conserva lo guardado sin duplicar', () => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify([{ ...BASE_ITEM, quantity: 1 }]));
    const cart = createService();
    cart.add(BASE_ITEM, 2);
    cart.restore();

    expect(cart.count()).toBe(3);
    const stored = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) ?? '[]') as CartItem[];
    expect(stored[0].quantity).toBe(3);
  });

  it('tolera JSON corrupto', () => {
    localStorage.setItem(CART_STORAGE_KEY, '{no-json');
    const cart = createService();
    cart.restore();
    expect(cart.isEmpty()).toBe(true);
  });

  it('no usa localStorage en el servidor', () => {
    TestBed.configureTestingModule({ providers: [{ provide: PLATFORM_ID, useValue: 'server' }] });
    const cart = createService();
    cart.add(BASE_ITEM);

    expect(cart.count()).toBe(1);
    expect(localStorage.getItem(CART_STORAGE_KEY)).toBeNull();
  });
});
