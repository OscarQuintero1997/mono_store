import { ProductVariant } from './product';

/**
 * Línea del carrito. Guarda una copia de los datos necesarios para mostrarla y armar el
 * mensaje de WhatsApp sin depender del catálogo.
 */
export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  brand: string;
  image: string;
  /** Precio unitario en COP (IVA incluido) al momento de agregarlo. */
  unitPrice: number;
  variant: ProductVariant;
  quantity: number;
}
