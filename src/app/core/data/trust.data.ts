import { TrustBenefit } from '../../shared/interfaces';

/** Beneficios clave para compradores (banda de confianza del inicio). */
export const TRUST_BENEFITS: readonly TrustBenefit[] = [
  {
    icon: 'truck',
    title: 'Envíos a toda Colombia',
    description: 'Despachamos a cualquier ciudad o municipio; el costo lo acordamos en el chat.',
  },
  {
    icon: 'exchange',
    title: 'Cambios de talla sin complicaciones',
    description: '¿No te quedó? Escríbenos y gestionamos el cambio por otra talla disponible.',
  },
  {
    icon: 'wallet',
    title: 'Contraentrega, Nequi o transferencia',
    description: 'Paga como prefieras: al recibir, por Nequi / Daviplata o transferencia bancaria.',
  },
  {
    icon: 'chat',
    title: 'Asesoría directa por WhatsApp',
    description: 'Te ayudamos a elegir modelo y talla antes de confirmar tu pedido.',
  },
];
