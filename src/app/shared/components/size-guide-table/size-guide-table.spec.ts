import { TestBed } from '@angular/core/testing';
import { SizeGuideTable } from './size-guide-table';

describe('SizeGuideTable', () => {
  function setup(): HTMLElement {
    const fixture = TestBed.createComponent(SizeGuideTable);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  function visiblePanel(element: HTMLElement): HTMLElement | null {
    return element.querySelector('[role="tabpanel"]:not([hidden])');
  }

  it('muestra la tabla de Hombre por defecto con CO 37 a 45', () => {
    const element = setup();
    const tabs = element.querySelectorAll('[role="tab"]');

    expect(Array.from(tabs).map((tab) => tab.textContent?.trim())).toEqual(['Hombre', 'Mujer']);
    expect(tabs[0].getAttribute('aria-selected')).toBe('true');
    const headers = visiblePanel(element)?.querySelectorAll('thead th[scope="col"]') ?? [];
    expect(headers.length).toBe(17);
    expect(headers[0].textContent?.trim()).toBe('37');
    expect(headers[16].textContent?.trim()).toBe('45');
  });

  it('cambia a Mujer con clic y con las flechas del teclado', async () => {
    const fixture = TestBed.createComponent(SizeGuideTable);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    const [men, women] = Array.from(element.querySelectorAll<HTMLButtonElement>('[role="tab"]'));

    women.click();
    fixture.detectChanges();
    expect(women.getAttribute('aria-selected')).toBe('true');
    expect(women.getAttribute('tabindex')).toBe('0');
    expect(men.getAttribute('tabindex')).toBe('-1');
    const rows = visiblePanel(element)?.querySelectorAll('tbody tr') ?? [];
    const cells = Array.from(rows[2]?.querySelectorAll('th, td') ?? []).map((cell) =>
      cell.textContent?.trim(),
    );
    expect(cells.join(' ')).toBe('CM 22 22.5 23 23.5 24 24.5 25 25.5 26 26.5 27 27.5 28');

    women.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    fixture.detectChanges();
    expect(men.getAttribute('aria-selected')).toBe('true');
    expect(document.activeElement).toBe(men);
  });
});
