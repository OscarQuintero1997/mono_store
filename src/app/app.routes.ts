import { Routes } from '@angular/router';
import { ROUTE_PATHS } from './core/routing/route-paths';

export const routes: Routes = [
  {
    path: ROUTE_PATHS.home,
    pathMatch: 'full',
    title: 'mono_store | Tenis y calzado urbano',
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
  },
  {
    path: ROUTE_PATHS.catalog,
    title: 'Catálogo | mono_store',
    loadComponent: () => import('./features/catalog/catalog').then((m) => m.Catalog),
  },
  {
    path: `${ROUTE_PATHS.product}/:slug`,
    title: 'Producto | mono_store',
    loadComponent: () => import('./features/product/product-detail').then((m) => m.ProductDetail),
  },
  {
    path: ROUTE_PATHS.cart,
    title: 'Carrito | mono_store',
    loadComponent: () => import('./features/cart/cart').then((m) => m.Cart),
  },
  { path: '**', redirectTo: ROUTE_PATHS.home },
];
