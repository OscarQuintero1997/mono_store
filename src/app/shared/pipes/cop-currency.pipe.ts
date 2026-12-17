import { Pipe, PipeTransform } from '@angular/core';
import { COMMERCE } from '../../core/config/store.config';

const formatter = new Intl.NumberFormat(COMMERCE.locale, { maximumFractionDigits: 0 });

/** Formatea pesos colombianos sin decimales: 189000 → "$189.000". */
export function formatCop(value: number): string {
  return `$${formatter.format(Math.round(value))}`;
}

@Pipe({ name: 'cop' })
export class CopCurrencyPipe implements PipeTransform {
  transform(value: number | null | undefined): string {
    return typeof value === 'number' && Number.isFinite(value) ? formatCop(value) : '';
  }
}
