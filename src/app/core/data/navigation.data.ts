import { NavItem } from '../../shared/interfaces';
import { ROUTE_PATHS } from '../routing/route-paths';
import { CATEGORIES } from './categories.data';

const CATALOG_PATH = `/${ROUTE_PATHS.catalog}`;

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Catálogo', path: CATALOG_PATH },
  ...CATEGORIES.map((category) => ({
    label: category.shortName,
    path: CATALOG_PATH,
    queryParams: { category: category.slug },
  })),
  { label: 'Guía de tallas', path: `/${ROUTE_PATHS.sizeGuide}` },
];
