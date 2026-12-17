export type TrustIcon = 'truck' | 'exchange' | 'wallet' | 'chat';

/** Beneficio de compra que se muestra en la banda de confianza. */
export interface TrustBenefit {
  icon: TrustIcon;
  title: string;
  description: string;
}
