import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SOCIAL_LINKS } from '../../../core/config/store.config';
import { BrandIcon } from '../brand-icon/brand-icon';

/** Botones de redes sociales de la tienda (Instagram, TikTok). */
@Component({
  selector: 'app-social-links',
  imports: [BrandIcon],
  template: `
    <ul class="flex items-center gap-3">
      @for (link of links; track link.network) {
        <li>
          <a
            class="flex size-11 items-center justify-center rounded-xl border border-line bg-card text-muted transition hover:-translate-y-0.5 hover:border-accent hover:text-accent motion-reduce:hover:translate-y-0"
            [href]="link.url"
            target="_blank"
            rel="noopener noreferrer"
            [attr.data-testid]="'social-' + link.network"
            [attr.aria-label]="link.label + ' de mono_store (se abre en una pestaña nueva)'"
          >
            <app-brand-icon class="size-5" [name]="link.network" />
          </a>
        </li>
      }
    </ul>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SocialLinks {
  protected readonly links = SOCIAL_LINKS;
}
