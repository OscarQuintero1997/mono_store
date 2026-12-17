import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { COMMERCE, STORE, WHATSAPP } from '../../../../core/config/store.config';
import { CATEGORIES } from '../../../../core/data/categories.data';
import { ROUTE_PATHS } from '../../../../core/routing/route-paths';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  protected readonly store = STORE;
  protected readonly commerce = COMMERCE;
  protected readonly whatsappUrl = WHATSAPP.baseUrl;
  protected readonly categories = CATEGORIES;
  protected readonly catalogPath = `/${ROUTE_PATHS.catalog}`;
}
