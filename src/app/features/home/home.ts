import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { COMMERCE, WHATSAPP } from '../../core/config/store.config';
import { CATEGORIES } from '../../core/data/categories.data';
import { ROUTE_PATHS } from '../../core/routing/route-paths';

interface PurchaseStep {
  title: string;
  description: string;
}

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  protected readonly catalogPath = `/${ROUTE_PATHS.catalog}`;
  protected readonly whatsappUrl = WHATSAPP.baseUrl;
  protected readonly categories = CATEGORIES;
  protected readonly highlights = [
    'Tallas 37 a 44',
    'Precios con IVA incluido',
    `Envío: ${COMMERCE.shippingNote.toLowerCase()}`,
  ] as const;
  protected readonly steps: readonly PurchaseStep[] = [
    {
      title: 'Elige tus pares',
      description: 'Agrega al carrito los modelos que quieras con su talla y color.',
    },
    {
      title: 'Completa tus datos',
      description: 'Nombre, ciudad, dirección de entrega y método de pago preferido.',
    },
    {
      title: 'Confirma por WhatsApp',
      description: 'Te enviamos el pedido armado al chat y acordamos el envío.',
    },
  ];
}
