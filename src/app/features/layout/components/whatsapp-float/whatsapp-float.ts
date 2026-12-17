import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';
import { WHATSAPP } from '../../../../core/config/store.config';
import { ROUTE_PATHS } from '../../../../core/routing/route-paths';
import { buildWhatsappUrl } from '../../../../core/services/whatsapp-order.service';
import { BrandIcon } from '../../../../shared/components/brand-icon/brand-icon';

/**
 * Botón flotante de WhatsApp para consultas generales. Se oculta en el carrito, donde el botón
 * "Enviar pedido por WhatsApp" ya cumple esa función y en móvil quedaría tapado.
 */
@Component({
  selector: 'app-whatsapp-float',
  imports: [BrandIcon],
  templateUrl: './whatsapp-float.html',
  styleUrl: './whatsapp-float.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WhatsappFloat {
  private readonly router = inject(Router);
  private readonly url = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  protected readonly href = buildWhatsappUrl(WHATSAPP.generalInquiry);
  /** Invitación visible al pasar el cursor o enfocar (forma parte del nombre accesible). */
  protected readonly label = '¿Necesitas ayuda? Escríbenos';
  protected readonly isVisible = computed(() => {
    const path = this.url().split(/[?#]/)[0];
    return path !== `/${ROUTE_PATHS.cart}`;
  });
}
