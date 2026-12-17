import { TestBed } from '@angular/core/testing';
import { Meta, Title } from '@angular/platform-browser';
import { STORE } from '../config/store.config';
import { SeoService } from './seo.service';

describe('SeoService', () => {
  it('actualiza título, descripción y Open Graph', () => {
    const seo = TestBed.inject(SeoService);
    const meta = TestBed.inject(Meta);
    seo.update({ title: 'Prueba | mono_store', description: 'Descripción de prueba' });

    expect(TestBed.inject(Title).getTitle()).toBe('Prueba | mono_store');
    expect(meta.getTag('name="description"')?.content).toBe('Descripción de prueba');
    expect(meta.getTag('property="og:title"')?.content).toBe('Prueba | mono_store');
    expect(meta.getTag('property="og:description"')?.content).toBe('Descripción de prueba');
    expect(meta.getTag('name="robots"')).toBeNull();
  });

  it('usa la descripción de la tienda por defecto y marca noindex', () => {
    const seo = TestBed.inject(SeoService);
    const meta = TestBed.inject(Meta);
    seo.update({ title: 'No encontrado', noindex: true });
    expect(meta.getTag('name="description"')?.content).toBe(STORE.description);
    expect(meta.getTag('name="robots"')?.content).toBe('noindex');

    seo.update({ title: 'Otra' });
    expect(meta.getTag('name="robots"')).toBeNull();
  });
});
