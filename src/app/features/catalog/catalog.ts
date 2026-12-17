import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { CATEGORIES } from '../../core/data/categories.data';

/** Página de catálogo. P1: encabezado y categoría activa; el listado y filtros llegan en P2. */
@Component({
  selector: 'app-catalog',
  templateUrl: './catalog.html',
  styleUrl: './catalog.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Catalog {
  /** Query param `?category=` (enlazado por `withComponentInputBinding`). */
  readonly category = input<string>();

  protected readonly activeCategory = computed(() =>
    CATEGORIES.find((category) => category.slug === this.category()),
  );
}
