import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Home } from './home';

describe('Home', () => {
  it('muestra el hero, las 4 categorías y los 3 pasos', async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(Home);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelectorAll('h1').length).toBe(1);
    expect(element.querySelector('a[href="/catalog"]')).not.toBeNull();
    expect(element.querySelectorAll('a[href^="/catalog?category="]').length).toBe(4);
    expect(element.querySelectorAll('ol > li').length).toBe(3);
    expect(element.querySelector('app-trust-band h2')?.textContent).toContain(
      'Compra con confianza',
    );
    expect(element.querySelector('app-faq #faq-title')).not.toBeNull();
  });
});
