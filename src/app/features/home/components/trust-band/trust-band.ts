import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TRUST_BENEFITS } from '../../../../core/data/trust.data';

/** Banda de beneficios clave (envíos, cambios, pagos y asesoría). */
@Component({
  selector: 'app-trust-band',
  templateUrl: './trust-band.html',
  styleUrl: './trust-band.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TrustBand {
  protected readonly benefits = TRUST_BENEFITS;
}
