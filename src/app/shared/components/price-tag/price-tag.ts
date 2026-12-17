import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { discountPercent } from '../../../core/services/product.service';
import { CopCurrencyPipe } from '../../pipes/cop-currency.pipe';

/** Precio en COP; si hay oferta muestra el precio anterior tachado y el badge `% OFF`. */
@Component({
  selector: 'app-price-tag',
  imports: [CopCurrencyPipe],
  templateUrl: './price-tag.html',
  styleUrl: './price-tag.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PriceTag {
  readonly price = input.required<number>();
  readonly compareAtPrice = input<number>();
  readonly size = input<'sm' | 'lg'>('sm');

  protected readonly discount = computed(() =>
    discountPercent(this.price(), this.compareAtPrice()),
  );
}
