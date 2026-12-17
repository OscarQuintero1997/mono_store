import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SizeGuide } from './size-guide';

describe('SizeGuide', () => {
  it('muestra el título, los pasos para medir, la tabla y la asesoría por WhatsApp', async () => {
    await TestBed.configureTestingModule({
      imports: [SizeGuide],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(SizeGuide);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('h1')?.textContent).toContain('Guía de tallas');
    expect(element.querySelectorAll('ol > li').length).toBe(3);
    expect(element.querySelector('app-size-guide-table [role="tablist"]')).not.toBeNull();
    const whatsapp = element.querySelector('a[href^="https://wa.me/"]');
    expect(decodeURIComponent(whatsapp?.getAttribute('href') ?? '')).toContain('talla');
  });
});
