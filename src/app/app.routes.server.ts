import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // Páginas estáticas: se generan en build.
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'catalog', renderMode: RenderMode.Prerender },
  // Ruta dinámica: SSR por petición (SEO) sin necesidad de `getPrerenderParams`.
  // Cuando el catálogo exista (P2) se puede pasar a Prerender listando los slugs.
  { path: 'product/:slug', renderMode: RenderMode.Server },
  // Depende de localStorage: solo cliente.
  { path: 'cart', renderMode: RenderMode.Client },
  { path: '**', renderMode: RenderMode.Prerender },
];
