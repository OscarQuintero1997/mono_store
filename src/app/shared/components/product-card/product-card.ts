import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ArrowRight, LucideAngularModule, Ruler } from 'lucide-angular';
import { ROUTE_PATHS } from '../../../core/routing/route-paths';
import { Product } from '../../interfaces';
import { PriceTag } from '../price-tag/price-tag';

/** Tarjeta de producto reutilizable (catálogo, destacados del inicio). */
@Component({
  selector: 'app-product-card',
  imports: [NgOptimizedImage, RouterLink, LucideAngularModule, PriceTag],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductCard {
  readonly product = input.required<Product>();
  /** `true` para las primeras tarjetas visibles (LCP). */
  readonly priority = input(false);

  protected readonly icons = { ArrowRight, Ruler };
  protected readonly sizeGuidePath = `/${ROUTE_PATHS.sizeGuide}`;
  protected readonly link = computed(() => ['/', ROUTE_PATHS.product, this.product().slug]);
  protected readonly availableSizes = computed(() =>
    this.product()
      .sizes.filter((entry) => entry.inStock)
      .map((entry) => entry.size),
  );
  protected readonly sizeRange = computed(() => {
    const sizes = this.availableSizes();
    return sizes.length ? `Tallas ${sizes[0]}–${sizes[sizes.length - 1]}` : 'Agotado';
  });
}
