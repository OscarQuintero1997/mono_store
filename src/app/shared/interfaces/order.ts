/** Datos de entrega que el cliente llena antes de confirmar el pedido por WhatsApp. */
export interface OrderCustomer {
  fullName: string;
  /** Ciudad y departamento, p. ej. "Medellín, Antioquia". */
  city: string;
  address: string;
  paymentMethod: string;
}
