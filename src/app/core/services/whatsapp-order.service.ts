import { Injectable } from '@angular/core';
import { COMMERCE, STORE, WHATSAPP } from '../config/store.config';
import { CartItem, OrderCustomer } from '../../shared/interfaces';
import { formatCop } from '../../shared/pipes/cop-currency.pipe';

/** Texto plano del pedido, con *negritas* de WhatsApp. */
export function buildOrderMessage(items: readonly CartItem[], customer: OrderCustomer): string {
  const total = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const pairs = items.reduce((sum, item) => sum + item.quantity, 0);

  const lines = items.map((item, index) =>
    [
      `${index + 1}. *${item.brand} ${item.name}*`,
      `   Ref: ${item.productId}`,
      `   Talla: ${item.variant.size} · Color: ${item.variant.color.name}`,
      `   Cantidad: ${item.quantity} × ${formatCop(item.unitPrice)} = ${formatCop(
        item.unitPrice * item.quantity,
      )}`,
    ].join('\n'),
  );

  return [
    `¡Hola ${STORE.name}! Quiero hacer este pedido:`,
    '',
    ...lines,
    '',
    `*Total: ${formatCop(total)}* (${pairs} ${pairs === 1 ? 'par' : 'pares'}, IVA incluido)`,
    `Envío: ${COMMERCE.shippingNote}`,
    '',
    '*Datos de entrega*',
    `Nombre: ${customer.fullName.trim()}`,
    `Ciudad / departamento: ${customer.city.trim()}`,
    `Dirección: ${customer.address.trim()}`,
    `Método de pago: ${customer.paymentMethod}`,
  ].join('\n');
}

export function buildWhatsappUrl(message: string): string {
  return `${WHATSAPP.baseUrl}?text=${encodeURIComponent(message)}`;
}

/** Arma el enlace `wa.me` con el pedido estructurado. */
@Injectable({ providedIn: 'root' })
export class WhatsappOrderService {
  orderUrl(items: readonly CartItem[], customer: OrderCustomer): string {
    return buildWhatsappUrl(buildOrderMessage(items, customer));
  }
}
