import { afterNextRender, computed, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CART_STORAGE_KEY, COMMERCE } from '../config/store.config';
import { CartItem } from '../../shared/interfaces';

/** Clave única de una línea: mismo producto + mismo color + misma talla. */
export function cartLineKey(item: Pick<CartItem, 'productId' | 'variant'>): string {
  return `${item.productId}|${item.variant.color.name}|${item.variant.size}`;
}

function clampQuantity(quantity: number): number {
  return Math.min(Math.max(Math.trunc(quantity), 0), COMMERCE.maxQuantityPerLine);
}

function isCartItem(value: unknown): value is CartItem {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const item = value as Partial<CartItem>;
  return (
    typeof item.productId === 'string' &&
    typeof item.slug === 'string' &&
    typeof item.name === 'string' &&
    typeof item.unitPrice === 'number' &&
    typeof item.quantity === 'number' &&
    typeof item.variant?.size === 'number' &&
    typeof item.variant?.color?.name === 'string'
  );
}

/** Suma `incoming` a `lines`, fusionando cantidades de la misma variante. */
function mergeLine(lines: readonly CartItem[], incoming: CartItem): CartItem[] {
  const key = cartLineKey(incoming);
  const existing = lines.find((line) => cartLineKey(line) === key);
  if (!existing) {
    return [...lines, { ...incoming, quantity: clampQuantity(incoming.quantity) }];
  }
  return lines.map((line) =>
    line === existing
      ? { ...line, quantity: clampQuantity(line.quantity + incoming.quantity) }
      : line,
  );
}

/**
 * Carrito de compras con signals, persistido en `localStorage`.
 *
 * El estado guardado se restaura después del primer render en el navegador para que el HTML
 * generado en el servidor (carrito vacío) coincida con la hidratación.
 */
@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly lines = signal<CartItem[]>([]);
  private restored = false;

  readonly items = this.lines.asReadonly();
  readonly count = computed(() => this.lines().reduce((sum, line) => sum + line.quantity, 0));
  readonly subtotal = computed(() =>
    this.lines().reduce((sum, line) => sum + line.unitPrice * line.quantity, 0),
  );
  readonly isEmpty = computed(() => this.lines().length === 0);

  constructor() {
    afterNextRender(() => this.restore());
  }

  add(item: Omit<CartItem, 'quantity'>, quantity = 1): void {
    if (quantity <= 0) {
      return;
    }
    this.restore();
    this.commit(mergeLine(this.lines(), { ...item, quantity }));
  }

  updateQuantity(key: string, quantity: number): void {
    this.restore();
    const next = clampQuantity(quantity);
    if (next === 0) {
      this.remove(key);
      return;
    }
    this.commit(
      this.lines().map((line) => (cartLineKey(line) === key ? { ...line, quantity: next } : line)),
    );
  }

  remove(key: string): void {
    this.restore();
    this.commit(this.lines().filter((line) => cartLineKey(line) !== key));
  }

  clear(): void {
    this.restore();
    this.commit([]);
  }

  /**
   * Carga el carrito guardado una sola vez, sumándolo a lo que haya en memoria. Las mutaciones lo
   * invocan antes de escribir para no sobrescribir ni duplicar lo guardado.
   */
  restore(): void {
    if (this.restored || !this.isBrowser) {
      return;
    }
    this.restored = true;
    const stored = this.read();
    if (stored.length === 0) {
      return;
    }
    const merged = this.lines().reduce(mergeLine, stored);
    this.lines.set(merged);
    this.write(merged);
  }

  private commit(lines: CartItem[]): void {
    this.lines.set(lines);
    this.write(lines);
  }

  private read(): CartItem[] {
    if (!this.isBrowser) {
      return [];
    }
    try {
      const parsed: unknown = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) ?? '[]');
      return Array.isArray(parsed)
        ? parsed.filter(isCartItem).filter((item) => clampQuantity(item.quantity) > 0)
        : [];
    } catch {
      return [];
    }
  }

  private write(lines: CartItem[]): void {
    if (!this.isBrowser) {
      return;
    }
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // Almacenamiento lleno o bloqueado (modo privado): el carrito sigue en memoria.
    }
  }
}
