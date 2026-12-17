import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LucideAngularModule, Menu, ShoppingBag, X } from 'lucide-angular';
import { STORE } from '../../../../core/config/store.config';
import { NAV_ITEMS } from '../../../../core/data/navigation.data';
import { ROUTE_PATHS } from '../../../../core/routing/route-paths';
import { CartService } from '../../../../core/services/cart.service';
import { SocialLinks } from '../../../../shared/components/social-links/social-links';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, LucideAngularModule, SocialLinks],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'closeMenu()',
  },
})
export class Navbar {
  private readonly cart = inject(CartService);

  protected readonly icons = { Menu, ShoppingBag, X };
  protected readonly storeName = STORE.name;
  protected readonly navItems = NAV_ITEMS;
  protected readonly cartPath = `/${ROUTE_PATHS.cart}`;
  protected readonly isMenuOpen = signal(false);

  protected readonly cartCount = this.cart.count;
  protected readonly cartBadge = computed(() =>
    this.cartCount() > 9 ? '9+' : `${this.cartCount()}`,
  );
  protected readonly cartLabel = computed(() => {
    const count = this.cartCount();
    if (count === 0) {
      return 'Carrito, vacío';
    }
    return `Carrito, ${count} ${count === 1 ? 'producto' : 'productos'}`;
  });

  toggleMenu(): void {
    this.isMenuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.isMenuOpen.set(false);
  }
}
