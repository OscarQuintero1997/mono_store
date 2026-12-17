/** Configuración y textos globales de la tienda. */
export const STORE = {
  name: 'mono_store',
  tagline: 'Tenis y calzado urbano',
  description:
    'Tenis running, urbanos, clásicos y deportivos. Haz tu pedido y confírmalo por WhatsApp.',
  copyrightYear: 2026,
} as const;

export const COMMERCE = {
  currency: 'COP',
  locale: 'es-CO',
  taxNote: 'Precios en pesos colombianos (COP) con IVA incluido.',
  shippingNote: 'Por confirmar / acordar en el chat',
  maxQuantityPerLine: 10,
  /** Opciones del formulario de pedido (editables). */
  paymentMethods: ['Transferencia bancaria', 'Nequi / Daviplata', 'Pago contraentrega'],
} as const;

export const WHATSAPP = {
  /** Número en formato internacional sin "+" ni espacios. */
  phone: '573215832115',
  baseUrl: 'https://wa.me/573215832115',
  /** Mensaje prellenado del botón flotante (consulta general). */
  generalInquiry: '¡Hola mono_store! Tengo una consulta sobre sus tenis.',
} as const;

export const CART_STORAGE_KEY = 'mono_store.cart.v1';
