export type BrandIconName = 'whatsapp' | 'instagram' | 'tiktok';

/** Perfil de la tienda en una red social. */
export interface SocialLink {
  network: Extract<BrandIconName, 'instagram' | 'tiktok'>;
  label: string;
  url: string;
}
