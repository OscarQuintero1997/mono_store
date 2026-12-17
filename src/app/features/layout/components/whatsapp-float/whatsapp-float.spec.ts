import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { WhatsappFloat } from './whatsapp-float';

@Component({ template: '' })
class Blank {}

describe('WhatsappFloat', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WhatsappFloat],
      providers: [
        provideRouter([
          { path: '', component: Blank },
          { path: 'cart', component: Blank },
        ]),
      ],
    }).compileComponents();
  });

  it('enlaza a wa.me con un mensaje de consulta general', () => {
    const fixture = TestBed.createComponent(WhatsappFloat);
    fixture.detectChanges();
    const link = (fixture.nativeElement as HTMLElement).querySelector('a');

    expect(link?.getAttribute('href')).toMatch(/^https:\/\/wa\.me\/573215832115\?text=/);
    expect(decodeURIComponent(link?.getAttribute('href')?.split('?text=')[1] ?? '')).toContain(
      'Tengo una consulta',
    );
    expect(link?.getAttribute('target')).toBe('_blank');
    expect(link?.querySelector('.sr-only')?.textContent?.trim()).toBe(
      '¿Necesitas ayuda? Escríbenos por WhatsApp (se abre en una pestaña nueva)',
    );
    expect(
      link?.querySelector('[data-testid="whatsapp-float-pulse"]')?.getAttribute('aria-hidden'),
    ).toBe('true');
  });

  it('se oculta en el carrito', async () => {
    const fixture = TestBed.createComponent(WhatsappFloat);
    await TestBed.inject(Router).navigateByUrl('/cart');
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelector('a')).toBeNull();

    await TestBed.inject(Router).navigateByUrl('/');
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelector('a')).not.toBeNull();
  });
});
