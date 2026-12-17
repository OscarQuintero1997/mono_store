import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ROUTE_PATHS } from '../../core/routing/route-paths';

/** Detalle de producto en `/product/:slug`. P1: estructura base; el contenido llega en P2. */
@Component({
  selector: 'app-product-detail',
  imports: [RouterLink],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductDetail {
  readonly slug = input.required<string>();

  protected readonly catalogPath = `/${ROUTE_PATHS.catalog}`;
}
