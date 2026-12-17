import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Footprints, LucideAngularModule, MessagesSquare, Ruler, Search } from 'lucide-angular';
import { WHATSAPP } from '../../core/config/store.config';
import { ROUTE_PATHS } from '../../core/routing/route-paths';
import { buildWhatsappUrl } from '../../core/services/whatsapp-order.service';
import { BrandIcon } from '../../shared/components/brand-icon/brand-icon';
import { SizeGuideTable } from '../../shared/components/size-guide-table/size-guide-table';

/** Página `/size-guide`: cómo medir el pie y tabla de equivalencias Hombre / Mujer. */
@Component({
  selector: 'app-size-guide',
  imports: [RouterLink, LucideAngularModule, SizeGuideTable, BrandIcon],
  templateUrl: './size-guide.html',
  styleUrl: './size-guide.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SizeGuide {
  protected readonly icons = { MessagesSquare, Search };
  protected readonly catalogPath = `/${ROUTE_PATHS.catalog}`;
  protected readonly whatsappUrl = buildWhatsappUrl(WHATSAPP.sizeInquiry);
  protected readonly steps = [
    {
      icon: Footprints,
      title: 'Apoya el pie en una hoja',
      description: 'Con la media puesta, de pie y con el talón contra la pared.',
    },
    {
      icon: Ruler,
      title: 'Mide del talón a la punta',
      description: 'Marca el dedo más largo y mide la distancia en centímetros.',
    },
    {
      icon: Search,
      title: 'Busca tu medida en CM',
      description: 'Si quedas entre dos tallas, elige la mayor para mayor comodidad.',
    },
  ] as const;
}
