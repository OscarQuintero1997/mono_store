import { inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { STORE } from '../config/store.config';

export interface SeoTags {
  title: string;
  description?: string;
  /** Evita que buscadores indexen la página (p. ej. producto inexistente o carrito). */
  noindex?: boolean;
}

/** Título, meta descripción y etiquetas Open Graph de la página actual. */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  update({ title, description = STORE.description, noindex = false }: SeoTags): void {
    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:site_name', content: STORE.name });
    this.meta.updateTag({ property: 'og:locale', content: 'es_CO' });
    if (noindex) {
      this.meta.updateTag({ name: 'robots', content: 'noindex' });
    } else {
      this.meta.removeTag('name="robots"');
    }
  }
}
