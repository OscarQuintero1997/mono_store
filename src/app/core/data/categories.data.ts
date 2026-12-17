import { Category } from '../../shared/interfaces';

export const CATEGORIES: readonly Category[] = [
  {
    slug: 'running',
    name: 'Running',
    shortName: 'Running',
    description: 'Amortiguación y ligereza para sumar kilómetros.',
  },
  {
    slug: 'urbano',
    name: 'Urbano / Streetwear',
    shortName: 'Urbano',
    description: 'Siluetas para el día a día en la ciudad.',
  },
  {
    slug: 'clasicos',
    name: 'Clásicos',
    shortName: 'Clásicos',
    description: 'Modelos que no pasan de moda.',
  },
  {
    slug: 'deportivos',
    name: 'Deportivos',
    shortName: 'Deportivos',
    description: 'Rendimiento para cancha, gimnasio y entrenamiento.',
  },
];
