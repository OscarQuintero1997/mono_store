import { TestBed } from '@angular/core/testing';
import { CartItem, OrderCustomer } from '../../shared/interfaces';
import { buildOrderMessage, WhatsappOrderService } from './whatsapp-order.service';

const ITEMS: CartItem[] = [
  {
    productId: 'MS-CLA-002',
    slug: 'vans-old-skool',
    name: 'Old Skool',
    brand: 'Vans',
    image: '',
    unitPrice: 220000,
    variant: { color: { name: 'Negro / Blanco', hex: '#000' }, size: 40 },
    quantity: 2,
  },
  {
    productId: 'MS-RUN-002',
    slug: 'puma-velocity-nitro-3',
    name: 'Velocity Nitro 3',
    brand: 'Puma',
    image: '',
    unitPrice: 329000,
    variant: { color: { name: 'Negro', hex: '#000' }, size: 42 },
    quantity: 1,
  },
];

const CUSTOMER: OrderCustomer = {
  fullName: '  Ana Pérez ',
  city: 'Medellín, Antioquia',
  address: 'Calle 10 # 20-30, apto 401',
  paymentMethod: 'Pago contraentrega',
};

describe('WhatsappOrderService', () => {
  it('arma el mensaje con referencias, tallas, colores, cantidades, total y entrega', () => {
    const message = buildOrderMessage(ITEMS, CUSTOMER);

    expect(message).toContain('1. *Vans Old Skool*');
    expect(message).toContain('Ref: MS-CLA-002');
    expect(message).toContain('Talla: 40 · Color: Negro / Blanco');
    expect(message).toContain('Cantidad: 2 × $220.000 = $440.000');
    expect(message).toContain('2. *Puma Velocity Nitro 3*');
    expect(message).toContain('*Total: $769.000* (3 pares, IVA incluido)');
    expect(message).toContain('Envío: Por confirmar / acordar en el chat');
    expect(message).toContain('Nombre: Ana Pérez\n');
    expect(message).toContain('Ciudad / departamento: Medellín, Antioquia');
    expect(message).toContain('Dirección: Calle 10 # 20-30, apto 401');
    expect(message).toContain('Método de pago: Pago contraentrega');
  });

  it('genera el enlace wa.me con el texto codificado', () => {
    const url = TestBed.inject(WhatsappOrderService).orderUrl(ITEMS, CUSTOMER);
    expect(url.startsWith('https://wa.me/573215832115?text=')).toBe(true);
    const text = decodeURIComponent(url.split('?text=')[1]);
    expect(text).toBe(buildOrderMessage(ITEMS, CUSTOMER));
    expect(url).not.toContain(' ');
    expect(url).not.toContain('#');
  });
});
