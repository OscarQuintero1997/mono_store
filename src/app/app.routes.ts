import { Routes } from '@angular/router';
import { RouteSeoData } from './core/routing/seo-title-strategy';
import { ROUTE_PATHS } from './core/routing/route-paths';

export const routes: Routes = [
  {
    path: ROUTE_PATHS.home,
    pathMatch: 'full',
    title: 'mono_store | Tenis y calzado urbano',
    data: {
      description:
        'Tenis running, urbanos, clásicos y deportivos con envíos a toda Colombia. Paga contraentrega, por Nequi o transferencia y confirma tu pedido por WhatsApp.',
    } satisfies RouteSeoData,
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
  },
  {
    path: ROUTE_PATHS.catalog,
    title: 'Catálogo | mono_store',
    data: {
      description:
        'Catálogo de tenis y calzado urbano: filtra por categoría, marca y talla (37 a 44). Precios en COP con IVA incluido.',
    } satisfies RouteSeoData,
    loadComponent: () => import('./features/catalog/catalog').then((m) => m.Catalog),
  },
  {
    path: `${ROUTE_PATHS.product}/:slug`,
    title: 'Producto | mono_store',
    loadComponent: () => import('./features/product/product-detail').then((m) => m.ProductDetail),
  },
  {
    path: ROUTE_PATHS.sizeGuide,
    title: 'Guía de tallas | mono_store',
    data: {
      description:
        'Tabla de tallas de tenis para hombre y mujer: equivalencias Colombia (CO), Europa, Estados Unidos y centímetros.',
    } satisfies RouteSeoData,
    loadComponent: () => import('./features/size-guide/size-guide').then((m) => m.SizeGuide),
  },
  {
    path: ROUTE_PATHS.cart,
    title: 'Carrito | mono_store',
    data: {
      description: 'Revisa tu carrito y envía tu pedido de tenis por WhatsApp.',
      noindex: true,
    } satisfies RouteSeoData,
    loadComponent: () => import('./features/cart/cart').then((m) => m.Cart),
  },
  { path: '**', redirectTo: ROUTE_PATHS.home },
];
