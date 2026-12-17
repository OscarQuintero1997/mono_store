import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { ChevronDown, LucideAngularModule } from 'lucide-angular';
import { FAQ_ITEMS } from '../../../../core/data/faq.data';

/** Preguntas frecuentes en acordeón accesible (patrón de disclosure con `aria-expanded`). */
@Component({
  selector: 'app-faq',
  imports: [LucideAngularModule],
  templateUrl: './faq.html',
  styleUrl: './faq.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Faq {
  protected readonly icons = { ChevronDown };
  protected readonly items = FAQ_ITEMS;
  /** Ids de las preguntas abiertas (pueden abrirse varias a la vez). */
  private readonly openIds = signal<ReadonlySet<string>>(new Set());

  protected isOpen(id: string): boolean {
    return this.openIds().has(id);
  }

  protected toggle(id: string): void {
    this.openIds.update((current) => {
      const next = new Set(current);
      if (!next.delete(id)) {
        next.add(id);
      }
      return next;
    });
  }
}
