import { NgOptimizedImage } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  linkedSignal,
  signal,
  untracked,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  CircleCheck,
  LucideAngularModule,
  Ruler,
  ShoppingCart,
} from 'lucide-angular';
import { map } from 'rxjs';
import { STORE } from '../../core/config/store.config';
import { ROUTE_PATHS } from '../../core/routing/route-paths';
import { CartService } from '../../core/services/cart.service';
import { ProductService } from '../../core/services/product.service';
import { SeoService } from '../../core/services/seo.service';
import { PriceTag } from '../../shared/components/price-tag/price-tag';
import { SizeGuideTable } from '../../shared/components/size-guide-table/size-guide-table';
import { Product, ShoeSize } from '../../shared/interfaces';
import { formatCop } from '../../shared/pipes/cop-currency.pipe';

/** Detalle de producto en `/product/:slug`: galería, color, talla y agregar al carrito. */
@Component({
  selector: 'app-product-detail',
  imports: [
    NgOptimizedImage,
    ReactiveFormsModule,
    RouterLink,
    LucideAngularModule,
    PriceTag,
    SizeGuideTable,
  ],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductDetail {
  private readonly products = inject(ProductService);
  private readonly cart = inject(CartService);
  private readonly seo = inject(SeoService);

  readonly slug = input.required<string>();

  protected readonly catalogPath = `/${ROUTE_PATHS.catalog}`;
  protected readonly cartPath = `/${ROUTE_PATHS.cart}`;
  protected readonly sizeGuidePath = `/${ROUTE_PATHS.sizeGuide}`;
  protected readonly icons = {
    ArrowLeft,
    ArrowRight,
    ChevronDown,
    CircleCheck,
    Ruler,
    ShoppingCart,
  };

  protected readonly product = computed(() => this.products.bySlug(this.slug()));
  protected readonly category = computed(() =>
    this.products.categories().find((category) => category.slug === this.product()?.category),
  );
  protected readonly imageIndex = linkedSignal({ source: this.product, computation: () => 0 });
  protected readonly currentImage = computed(() => this.product()?.images[this.imageIndex()] ?? '');

  protected readonly form = new FormGroup({
    color: new FormControl('', { nonNullable: true, validators: Validators.required }),
    size: new FormControl<ShoeSize | null>(null, Validators.required),
  });
  private readonly selection = toSignal(
    this.form.valueChanges.pipe(map(() => this.form.getRawValue())),
    { initialValue: this.form.getRawValue() },
  );
  protected readonly showSizeError = signal(false);
  protected readonly addedMessage = signal('');

  protected readonly selectedColor = computed(() => this.selection().color);

  constructor() {
    effect(() => {
      const product = this.product();
      untracked(() => {
        this.form.reset({ color: product?.colors[0]?.name ?? '', size: null });
        this.showSizeError.set(false);
        this.addedMessage.set('');
        this.updateSeo();
      });
    });
  }

  protected selectImage(index: number): void {
    this.imageIndex.set(index);
  }

  protected addToCart(): void {
    const product = this.product();
    const { color: colorName, size } = this.form.getRawValue();
    const color = product?.colors.find((option) => option.name === colorName);
    if (!product || !color || size === null) {
      this.showSizeError.set(size === null);
      this.addedMessage.set('');
      this.form.markAllAsTouched();
      return;
    }

    this.cart.add({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      brand: product.brand,
      image: product.images[0],
      unitPrice: product.price,
      variant: { color, size },
    });
    this.showSizeError.set(false);
    this.addedMessage.set(`Agregaste ${product.name} · Talla ${size} · ${color.name}.`);
  }

  protected onSizeChange(): void {
    this.showSizeError.set(false);
    this.addedMessage.set('');
  }

  private updateSeo(): void {
    const product = this.product();
    if (!product) {
      this.seo.update({ title: `Producto no encontrado | ${STORE.name}`, noindex: true });
      return;
    }
    this.seo.update({
      title: `${product.brand} ${product.name} | ${STORE.name}`,
      description: productMetaDescription(product),
    });
  }
}

/** Meta descripción del producto: texto, precio, tallas disponibles y cierre por WhatsApp. */
export function productMetaDescription(product: Product): string {
  const sizes = product.sizes.filter((option) => option.inStock).map((option) => option.size);
  const sizeText = sizes.length ? ` Tallas ${Math.min(...sizes)} a ${Math.max(...sizes)}.` : '';
  return `${product.description} ${formatCop(product.price)} con IVA incluido.${sizeText} Pide por WhatsApp con envío a toda Colombia.`;
}
