import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { COMMERCE } from '../../core/config/store.config';
import { ROUTE_PATHS } from '../../core/routing/route-paths';
import { CartService } from '../../core/services/cart.service';
import { CopCurrencyPipe } from '../../shared/pipes/cop-currency.pipe';

/** Página del carrito. P1: resumen de líneas y subtotal; edición y checkout llegan en P2. */
@Component({
  selector: 'app-cart',
  imports: [RouterLink, CopCurrencyPipe],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Cart {
  private readonly cart = inject(CartService);

  protected readonly items = this.cart.items;
  protected readonly count = this.cart.count;
  protected readonly subtotal = this.cart.subtotal;
  protected readonly isEmpty = this.cart.isEmpty;
  protected readonly shippingNote = COMMERCE.shippingNote;
  protected readonly catalogPath = `/${ROUTE_PATHS.catalog}`;
}
