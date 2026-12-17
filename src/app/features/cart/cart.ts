import { DOCUMENT, NgOptimizedImage } from '@angular/common';
import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  inject,
  Injector,
  signal,
} from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ArrowLeft, LucideAngularModule, Minus, Plus, Trash2 } from 'lucide-angular';
import { COMMERCE } from '../../core/config/store.config';
import { ROUTE_PATHS } from '../../core/routing/route-paths';
import { CartService, cartLineKey } from '../../core/services/cart.service';
import { WhatsappOrderService } from '../../core/services/whatsapp-order.service';
import { CartItem, OrderCustomer } from '../../shared/interfaces';
import { CopCurrencyPipe } from '../../shared/pipes/cop-currency.pipe';

type CustomerField = keyof OrderCustomer;

/** Carrito: editar cantidades, quitar pares y confirmar el pedido por WhatsApp. */
@Component({
  selector: 'app-cart',
  imports: [
    NgOptimizedImage,
    ReactiveFormsModule,
    RouterLink,
    LucideAngularModule,
    CopCurrencyPipe,
  ],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Cart {
  private readonly cart = inject(CartService);
  private readonly whatsapp = inject(WhatsappOrderService);
  private readonly document = inject(DOCUMENT);

  protected readonly icons = { ArrowLeft, Minus, Plus, Trash2 };
  protected readonly items = this.cart.items;
  protected readonly count = this.cart.count;
  protected readonly subtotal = this.cart.subtotal;
  protected readonly isEmpty = this.cart.isEmpty;
  protected readonly shippingNote = COMMERCE.shippingNote;
  protected readonly taxNote = COMMERCE.taxNote;
  protected readonly maxQuantity = COMMERCE.maxQuantityPerLine;
  protected readonly paymentMethods = COMMERCE.paymentMethods;
  protected readonly catalogPath = `/${ROUTE_PATHS.catalog}`;
  protected readonly productPath = `/${ROUTE_PATHS.product}`;

  protected readonly form = new FormGroup({
    fullName: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3)],
    }),
    city: new FormControl('', { nonNullable: true, validators: Validators.required }),
    address: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(5)],
    }),
    paymentMethod: new FormControl('', { nonNullable: true, validators: Validators.required }),
  });

  /** Último enlace generado, como respaldo si el navegador bloquea la ventana nueva. */
  protected readonly orderUrl = signal('');
  /** El pedido ya se envió a WhatsApp y el carrito se vació: se muestra la confirmación. */
  protected readonly orderSent = signal(false);
  private readonly injector = inject(Injector);

  protected lineKey(item: CartItem): string {
    return cartLineKey(item);
  }

  protected decrease(item: CartItem): void {
    this.cart.updateQuantity(cartLineKey(item), item.quantity - 1);
  }

  protected increase(item: CartItem): void {
    this.cart.updateQuantity(cartLineKey(item), item.quantity + 1);
  }

  protected remove(item: CartItem): void {
    this.cart.remove(cartLineKey(item));
  }

  protected isInvalid(field: CustomerField): boolean {
    const control = this.form.controls[field];
    return control.invalid && control.touched;
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.focusFirstInvalid();
      return;
    }
    const url = this.whatsapp.orderUrl(this.items(), this.form.getRawValue());
    this.orderUrl.set(url);
    this.document.defaultView?.open(url, '_blank', 'noopener,noreferrer');
    this.cart.clear();
    this.form.reset();
    this.orderSent.set(true);
    // El formulario desaparece: llevar el foco a la confirmación para que se anuncie.
    afterNextRender(
      { write: () => this.document.getElementById('order-confirmation')?.focus() },
      { injector: this.injector },
    );
  }

  private focusFirstInvalid(): void {
    const field = (Object.keys(this.form.controls) as CustomerField[]).find(
      (name) => this.form.controls[name].invalid,
    );
    if (field) {
      this.document.getElementById(`checkout-${field}`)?.focus();
    }
  }
}
