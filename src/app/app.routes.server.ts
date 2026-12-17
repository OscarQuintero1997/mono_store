import { inject } from '@angular/core';
import { RenderMode, ServerRoute } from '@angular/ssr';
import { ProductService } from './core/services/product.service';

export const serverRoutes: ServerRoute[] = [
  // Páginas estáticas: se generan en build.
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'catalog', renderMode: RenderMode.Prerender },
  { path: 'size-guide', renderMode: RenderMode.Prerender },
  // Un HTML por producto del catálogo; slugs desconocidos caen a SSR por petición.
  {
    path: 'product/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () =>
      inject(ProductService)
        .all()
        .map((product) => ({ slug: product.slug })),
  },
  // Depende de localStorage: solo cliente.
  { path: 'cart', renderMode: RenderMode.Client },
  { path: '**', renderMode: RenderMode.Prerender },
];
