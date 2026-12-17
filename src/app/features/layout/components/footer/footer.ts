import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CircleHelp, LucideAngularModule, Ruler } from 'lucide-angular';
import { COMMERCE, STORE, WHATSAPP } from '../../../../core/config/store.config';
import { CATEGORIES } from '../../../../core/data/categories.data';
import { ROUTE_PATHS } from '../../../../core/routing/route-paths';
import { BrandIcon } from '../../../../shared/components/brand-icon/brand-icon';
import { SocialLinks } from '../../../../shared/components/social-links/social-links';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, LucideAngularModule, BrandIcon, SocialLinks],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  protected readonly icons = { CircleHelp, Ruler };
  protected readonly store = STORE;
  protected readonly commerce = COMMERCE;
  protected readonly whatsappUrl = WHATSAPP.baseUrl;
  protected readonly categories = CATEGORIES;
  protected readonly catalogPath = `/${ROUTE_PATHS.catalog}`;
  protected readonly sizeGuidePath = `/${ROUTE_PATHS.sizeGuide}`;
}
