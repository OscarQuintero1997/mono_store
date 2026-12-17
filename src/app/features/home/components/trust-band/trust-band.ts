import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  ArrowLeftRight,
  LucideAngularModule,
  LucideIconData,
  MessagesSquare,
  Truck,
  Wallet,
} from 'lucide-angular';
import { TRUST_BENEFITS } from '../../../../core/data/trust.data';
import { TrustIcon } from '../../../../shared/interfaces';

/** Banda de beneficios clave (envíos, cambios, pagos y asesoría). */
@Component({
  selector: 'app-trust-band',
  imports: [LucideAngularModule],
  templateUrl: './trust-band.html',
  styleUrl: './trust-band.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TrustBand {
  protected readonly benefits = TRUST_BENEFITS;
  protected readonly icons: Record<TrustIcon, LucideIconData> = {
    truck: Truck,
    exchange: ArrowLeftRight,
    wallet: Wallet,
    chat: MessagesSquare,
  };
}
