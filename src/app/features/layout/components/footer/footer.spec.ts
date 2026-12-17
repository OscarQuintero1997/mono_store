import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Footer } from './footer';

describe('Footer', () => {
  it('enlaza las categorías, la guía de tallas, WhatsApp y las redes sociales', async () => {
    await TestBed.configureTestingModule({
      imports: [Footer],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(Footer);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelectorAll('a[href^="/catalog?category="]').length).toBe(4);
    expect(element.querySelector('a[href="/size-guide"]')?.textContent).toContain('Guía de tallas');
    const whatsapp = element.querySelector('a[href^="https://wa.me/"]');
    expect(whatsapp?.getAttribute('href')).toBe('https://wa.me/573215832115');
    expect(whatsapp?.getAttribute('rel')).toContain('noopener');
    expect(element.querySelector('[data-testid="social-instagram"]')).not.toBeNull();
    expect(element.querySelector('[data-testid="social-tiktok"]')).not.toBeNull();
  });
});
