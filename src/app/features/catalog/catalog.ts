import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { LucideAngularModule, RotateCcw, Search, SearchX, SlidersHorizontal } from 'lucide-angular';
import { map } from 'rxjs';
import { ProductService } from '../../core/services/product.service';
import { ProductCard } from '../../shared/components/product-card/product-card';
import { CategorySlug, ProductFilters, ShoeSize } from '../../shared/interfaces';

/** Catálogo con buscador y filtros (categoría sincronizada con `?category=`). */
@Component({
  selector: 'app-catalog',
  imports: [ReactiveFormsModule, LucideAngularModule, ProductCard],
  templateUrl: './catalog.html',
  styleUrl: './catalog.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Catalog {
  private readonly products = inject(ProductService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  /** Query param `?category=` (enlazado por `withComponentInputBinding`). */
  readonly category = input<string>();

  protected readonly icons = { RotateCcw, Search, SearchX, SlidersHorizontal };
  protected readonly categories = this.products.categories();
  protected readonly brands = this.products.brands();
  protected readonly sizes = this.products.sizes();
  /** Primeras tarjetas del catálogo completo: prioridad fija por producto (NgOptimizedImage). */
  protected readonly priorityIds = new Set(
    this.products
      .all()
      .slice(0, 2)
      .map((product) => product.id),
  );

  protected readonly form = new FormGroup({
    search: new FormControl('', { nonNullable: true }),
    category: new FormControl<CategorySlug | ''>('', { nonNullable: true }),
    brand: new FormControl('', { nonNullable: true }),
    size: new FormControl<ShoeSize | null>(null),
  });

  private readonly filters = toSignal(
    this.form.valueChanges.pipe(map((): ProductFilters => this.form.getRawValue())),
    { initialValue: this.form.getRawValue() },
  );

  protected readonly results = computed(() => this.products.filter(this.filters()));
  protected readonly activeCategory = computed(() =>
    this.categories.find((category) => category.slug === this.filters().category),
  );
  protected readonly hasFilters = computed(() => {
    const { search, category, brand, size } = this.filters();
    return Boolean(search.trim() || category || brand || size !== null);
  });
  protected readonly resultLabel = computed(() => {
    const count = this.results().length;
    return `${count} ${count === 1 ? 'modelo encontrado' : 'modelos encontrados'}`;
  });

  constructor() {
    // URL → formulario (enlaces del navbar / inicio).
    effect(() => {
      const slug = this.categories.find((category) => category.slug === this.category())?.slug;
      const control = this.form.controls.category;
      if (control.value !== (slug ?? '')) {
        control.setValue(slug ?? '');
      }
    });

    // Formulario → URL, para poder compartir el enlace filtrado.
    this.form.controls.category.valueChanges.pipe(takeUntilDestroyed()).subscribe((value) => {
      if (value === (this.category() ?? '')) {
        return;
      }
      void this.router.navigate([], {
        relativeTo: this.route,
        queryParams: { category: value || null },
        queryParamsHandling: 'merge',
        replaceUrl: true,
      });
    });
  }

  protected clearFilters(): void {
    this.form.reset();
  }
}
