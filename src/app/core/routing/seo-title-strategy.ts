import { inject, Injectable } from '@angular/core';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { STORE } from '../config/store.config';
import { SeoService } from '../services/seo.service';

/** Datos de SEO que acepta `Route.data` junto con `Route.title`. */
export interface RouteSeoData {
  description?: string;
  noindex?: boolean;
}

/**
 * Aplica `title` + `data.description` de la ruta activa más profunda en cada navegación, para que
 * la meta descripción no se quede con la de la página anterior. Las páginas dinámicas (detalle de
 * producto) la sobrescriben después con `SeoService`.
 */
@Injectable({ providedIn: 'root' })
export class SeoTitleStrategy extends TitleStrategy {
  private readonly seo = inject(SeoService);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    let route = snapshot.root;
    while (route.firstChild) {
      route = route.firstChild;
    }
    const data = route.data as RouteSeoData;
    this.seo.update({
      title: this.buildTitle(snapshot) ?? `${STORE.name} | ${STORE.tagline}`,
      description: data.description,
      noindex: data.noindex,
    });
  }
}
