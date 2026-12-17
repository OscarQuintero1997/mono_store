import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Footer } from './footer';

describe('Footer', () => {
  it('enlaza las categorías y WhatsApp', async () => {
    await TestBed.configureTestingModule({
      imports: [Footer],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(Footer);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelectorAll('a[href^="/catalog?category="]').length).toBe(4);
    const whatsapp = element.querySelector('a[href^="https://wa.me/"]');
    expect(whatsapp?.getAttribute('href')).toBe('https://wa.me/573215832115');
    expect(whatsapp?.getAttribute('rel')).toContain('noopener');
  });
});
