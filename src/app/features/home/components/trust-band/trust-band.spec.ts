import { TestBed } from '@angular/core/testing';
import { TrustBand } from './trust-band';

describe('TrustBand', () => {
  it('muestra los 4 beneficios con su título', async () => {
    await TestBed.configureTestingModule({ imports: [TrustBand] }).compileComponents();
    const fixture = TestBed.createComponent(TrustBand);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelectorAll('[data-testid="trust-item"]').length).toBe(4);
    expect(element.textContent).toContain('Envíos a toda Colombia');
    expect(element.textContent).toContain('Asesoría directa por WhatsApp');
    expect(
      element.querySelectorAll('svg[aria-hidden="true"], [aria-hidden="true"] svg').length,
    ).toBe(4);
  });
});
