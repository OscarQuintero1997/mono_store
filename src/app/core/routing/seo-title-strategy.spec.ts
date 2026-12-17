import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Meta, Title } from '@angular/platform-browser';
import { provideRouter, Router, TitleStrategy } from '@angular/router';
import { SeoTitleStrategy } from './seo-title-strategy';

@Component({ template: '' })
class Blank {}

describe('SeoTitleStrategy', () => {
  it('aplica título y descripción de cada ruta al navegar', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: 'a', title: 'A | tienda', data: { description: 'Desc A' }, component: Blank },
          { path: 'b', title: 'B | tienda', data: { description: 'Desc B' }, component: Blank },
        ]),
        { provide: TitleStrategy, useClass: SeoTitleStrategy },
      ],
    });
    const router = TestBed.inject(Router);
    const meta = TestBed.inject(Meta);

    await router.navigateByUrl('/a');
    expect(TestBed.inject(Title).getTitle()).toBe('A | tienda');
    expect(meta.getTag('name="description"')?.content).toBe('Desc A');

    await router.navigateByUrl('/b');
    expect(TestBed.inject(Title).getTitle()).toBe('B | tienda');
    expect(meta.getTag('name="description"')?.content).toBe('Desc B');
  });
});
