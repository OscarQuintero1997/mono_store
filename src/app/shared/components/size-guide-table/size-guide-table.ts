import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  input,
  signal,
  viewChildren,
} from '@angular/core';
import { LucideAngularModule, Ruler } from 'lucide-angular';
import { ProductService } from '../../../core/services/product.service';
import { SizeGuideGender } from '../../interfaces';

/**
 * Tabla de equivalencias de tallas con pestañas Hombre / Mujer (patrón ARIA "tabs":
 * flechas, Inicio y Fin mueven el foco y activan la pestaña).
 */
@Component({
  selector: 'app-size-guide-table',
  imports: [LucideAngularModule],
  templateUrl: './size-guide-table.html',
  styleUrl: './size-guide-table.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SizeGuideTable {
  /** Prefijo de los `id` internos, por si hay más de una tabla en la página. */
  readonly idPrefix = input('size-guide');

  protected readonly icons = { Ruler };
  protected readonly tables = inject(ProductService).sizeGuide();
  protected readonly active = signal<SizeGuideGender>(this.tables[0].gender);
  protected readonly activeIndex = computed(() =>
    this.tables.findIndex((table) => table.gender === this.active()),
  );

  private readonly tabs = viewChildren<ElementRef<HTMLButtonElement>>('tab');

  protected tabId(gender: SizeGuideGender): string {
    return `${this.idPrefix()}-tab-${gender}`;
  }

  protected panelId(gender: SizeGuideGender): string {
    return `${this.idPrefix()}-panel-${gender}`;
  }

  protected select(gender: SizeGuideGender): void {
    this.active.set(gender);
  }

  protected onKeydown(event: KeyboardEvent): void {
    const last = this.tables.length - 1;
    const current = this.activeIndex();
    const next =
      event.key === 'ArrowRight'
        ? current === last
          ? 0
          : current + 1
        : event.key === 'ArrowLeft'
          ? current === 0
            ? last
            : current - 1
          : event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? last
              : null;
    if (next === null) {
      return;
    }
    event.preventDefault();
    this.active.set(this.tables[next].gender);
    this.tabs()[next]?.nativeElement.focus();
  }
}
