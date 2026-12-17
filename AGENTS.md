# AGENTS.md — mono_store

## Resumen del proyecto

- **mono_store**: tienda online de tenis / calzado urbano para el mercado colombiano. El pedido se cierra por **WhatsApp** (no hay pasarela de pago).
- Angular 21 standalone (sin NgModules), **SSR + prerender** (`@angular/ssr`, `outputMode: server`, `src/server.ts` con Express, `app.routes.server.ts` con `RenderMode.Prerender`). Gestor de paquetes: `npm`.
- Flujo de arranque: `src/main.ts` / `src/main.server.ts` → `src/app/app.config.ts` (+ `app.config.server.ts`) → `src/app/app.ts` (`app-root`).
- Idioma de la UI: **solo español** (`lang="es"`). Los textos viven en constantes/configuración tipada, no sueltos en plantillas.

## Estructura (canónica, igual que oscar-dev-portfolio)

```
src/app/
  core/        config/ (constantes: WhatsApp, moneda, textos), data/ (*.data.ts), services/, routing/
  shared/      components/ (reutilizables), interfaces/ (modelos tipados + barrel index.ts), pipes/
  features/    layout/ (shell: navbar + router-outlet + footer), catalog/, product/, cart/, ...
```

- Las rutas de features se cargan **lazy** (`loadComponent`). Detalle de producto: `/product/:slug` con `withComponentInputBinding()`.
- Imágenes estáticas en `public/images/products/` (2 a 4 por producto, `images: string[]`). Usar `NgOptimizedImage`.

## Reglas de negocio

- **Moneda**: COP, sin decimales, formato `$189.000` (`es-CO`). Precios finales con **IVA incluido**: nunca desglosar impuestos.
- **Descuentos**: si hay `compareAtPrice` mayor que `price` se muestra precio anterior tachado + precio actual + badge `% OFF` (redondeado).
- **Catálogo**: datos en `core/data/*.data.ts` tipados con interfaces de `shared/interfaces/`. Los componentes consumen **servicios**, nunca los `.data.ts` directamente, para poder cambiar a API/CMS sin tocar componentes.
- **Variantes**: marca, categoría (Running, Urbano / Streetwear, Clásicos, Deportivos), colores y tallas (escala 37–44) con disponibilidad por talla.
- **Carrito**: servicio con signals, persistido en `localStorage` (acceso protegido con `isPlatformBrowser` por SSR). Línea = producto + talla + color + cantidad.
- **Checkout por WhatsApp**: formulario reactivo (nombre completo, ciudad/departamento, dirección, método de pago) → mensaje con productos (nombre, talla, color, cantidad, precio unitario), total y datos de entrega → `https://wa.me/573215832115?text=<encodeURIComponent(mensaje)>`. Envío: _"Por confirmar / acordar en el chat"_.
- **Tras enviar el pedido** el carrito se vacía y se muestra la confirmación (con enlace de respaldo al chat). El botón flotante de WhatsApp se oculta en `/cart`.
- **SEO**: `SeoTitleStrategy` aplica `title` + `data.description` (`RouteSeoData`) de cada ruta; páginas dinámicas usan `SeoService.update()`.

## Sistema visual

- **Solo modo oscuro**. Tokens en el bloque `@theme` de `src/styles.css` (Tailwind v4); no usar hex sueltos fuera de ahí.
- Estética streetwear / minimalista oscura que resalte la foto del producto. Contraste mínimo WCAG AA.

## Comandos (desde la raíz)

- Instalar: `npm install` · Dev: `npm start` (http://localhost:4200) · Build: `npm run build` · SSR local: `npm run serve:ssr:mono-store`
- Tests unitarios (Vitest + jsdom): `npx ng test --watch=false` · por archivo `--include <ruta>` · por nombre `--filter "patrón"`
- Lint (angular-eslint, `eslint.config.js`): `npm run lint`
- Typecheck (app + specs + e2e): `npm run typecheck`
- Formato: `npm run format:check` (solo lectura) / `npx prettier --write <archivos>` sobre lo que tocaste
- E2E (Playwright, `e2e/*.e2e.ts`, proyectos desktop y mobile Chromium): `npm run e2e` · primera vez: `npx playwright install chromium`
- Auditoría de accesibilidad: `e2e/a11y.e2e.ts` con `@axe-core/playwright` (todas las reglas, sin excepciones) en cada página y estado clave; corre dentro de `npm run e2e`.

Verificación antes de terminar un cambio: `format:check`, `lint`, `typecheck`, `ng test --watch=false`, `build` y `e2e` si cambia UI/navegación.

## Convenciones

- Componentes standalone, `OnPush`, prefijo `app-`, clase sin sufijo `Component`, archivos `nombre.ts|html|css` con `templateUrl`/`styleUrl`, `:host { display: block; }`.
- `input()`/`output()`/`model()`, `inject()`, `computed()` para estado derivado, `protected readonly` para lo que solo usa la plantilla. Sin `any`.
- Cada componente/servicio tiene un `*.spec.ts` mínimo al lado. Si usa `routerLink`/`router-outlet`: `provideRouter([])`.
- Nada de `window`, `document` o `localStorage` sin comprobar plataforma (SSR).
- `.gitattributes` normaliza a LF. No eliminar archivos ni código sin preguntar.

## Flujo Git (obligatorio en todas las fases)

- Rama principal: **`main`** (renombrada desde `master` con `git branch -M main`).
- Cada fase o entrega se trabaja en una **rama descriptiva creada desde `main`** antes de hacer commit, p. ej. `feat/p1-layout-theme-shell`, `feat/p2-catalog-whatsapp-cart`.
- Solo se hace commit cuando pasan las **6 verificaciones**: `npm run lint`, `npm run typecheck`, `npm run format:check`, `npx ng test --watch=false`, `npm run build` y `npm run e2e`.
- Tras el commit en la rama: `git checkout main && git merge --no-ff <rama>`. La rama **se conserva** en local (no borrarla).
- **Sin `push`** hasta que el usuario lo indique explícitamente.

---

You are an expert in TypeScript, Angular, and scalable web application development. You write functional, maintainable, performant, and accessible code following Angular and TypeScript best practices.

## TypeScript Best Practices

- Use strict type checking
- Prefer type inference when the type is obvious
- Avoid the `any` type; use `unknown` when type is uncertain

## Angular Best Practices

- Always use standalone components over NgModules
- Must NOT set `standalone: true` inside Angular decorators. It's the default in Angular v20+.
- Use signals for state management
- Implement lazy loading for feature routes
- Do NOT use the `@HostBinding` and `@HostListener` decorators. Put host bindings inside the `host` object of the `@Component` or `@Directive` decorator instead
- Use `NgOptimizedImage` for all static images.
  - `NgOptimizedImage` does not work for inline base64 images.

## Accessibility Requirements

- It MUST pass all AXE checks.
- It MUST follow all WCAG AA minimums, including focus management, color contrast, and ARIA attributes.

### Components

- Keep components small and focused on a single responsibility
- Use `input()` and `output()` functions instead of decorators
- Use `computed()` for derived state
- Set `changeDetection: ChangeDetectionStrategy.OnPush` in `@Component` decorator
- Prefer inline templates for small components
- Prefer Reactive forms instead of Template-driven ones
- Do NOT use `ngClass`, use `class` bindings instead
- Do NOT use `ngStyle`, use `style` bindings instead
- When using external templates/styles, use paths relative to the component TS file.

## State Management

- Use signals for local component state
- Use `computed()` for derived state
- Keep state transformations pure and predictable
- Do NOT use `mutate` on signals, use `update` or `set` instead

## Templates

- Keep templates simple and avoid complex logic
- Use native control flow (`@if`, `@for`, `@switch`) instead of `*ngIf`, `*ngFor`, `*ngSwitch`
- Use the async pipe to handle observables
- Do not assume globals like (`new Date()`) are available.

## Services

- Design services around a single responsibility
- Use the `providedIn: 'root'` option for singleton services
- Use the `inject()` function instead of constructor injection
