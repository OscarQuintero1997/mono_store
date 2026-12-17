import { CopCurrencyPipe, formatCop } from './cop-currency.pipe';

describe('CopCurrencyPipe', () => {
  const pipe = new CopCurrencyPipe();

  it('formatea COP sin decimales con punto de miles', () => {
    expect(formatCop(189000)).toBe('$189.000');
    expect(formatCop(1250000)).toBe('$1.250.000');
    expect(pipe.transform(99999.6)).toBe('$100.000');
  });

  it('devuelve cadena vacía para valores no numéricos', () => {
    expect(pipe.transform(null)).toBe('');
    expect(pipe.transform(Number.NaN)).toBe('');
  });
});
