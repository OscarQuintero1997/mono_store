import { expect, test } from '@playwright/test';

test.describe('confianza, FAQ y WhatsApp flotante', () => {
  test('el inicio muestra la banda de beneficios', async ({ page }) => {
    await page.goto('/');
    const band = page.locator('app-trust-band');
    await expect(band.getByRole('heading', { name: 'Compra con confianza' })).toBeVisible();
    await expect(band.getByTestId('trust-item')).toHaveCount(4);
    for (const title of [
      'Envíos a toda Colombia',
      'Cambios de talla sin complicaciones',
      'Contraentrega, Nequi o transferencia',
      'Asesoría directa por WhatsApp',
    ]) {
      await expect(band.getByRole('heading', { name: title })).toBeVisible();
    }
  });

  test('la FAQ se abre y cierra con teclado', async ({ page }) => {
    await page.goto('/');
    const question = page.getByRole('button', { name: '¿Qué métodos de pago aceptan?' });
    await expect(question).toHaveAttribute('aria-expanded', 'false');
    await expect(page.getByText('Transferencia bancaria, Nequi / Daviplata')).toBeHidden();

    await question.focus();
    await page.keyboard.press('Enter');
    await expect(question).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByText('Transferencia bancaria, Nequi / Daviplata')).toBeVisible();

    await page.keyboard.press('Space');
    await expect(question).toHaveAttribute('aria-expanded', 'false');
  });

  test('el botón flotante abre WhatsApp y se oculta en el carrito', async ({ page }) => {
    await page.goto('/');
    const fab = page.getByTestId('whatsapp-float');
    await expect(fab).toBeVisible();
    await expect(fab).toHaveAccessibleName(
      '¿Necesitas ayuda? Escríbenos por WhatsApp (se abre en una pestaña nueva)',
    );
    const href = (await fab.getAttribute('href')) ?? '';
    const url = new URL(href);
    expect(`${url.origin}${url.pathname}`).toBe('https://wa.me/573215832115');
    expect(url.searchParams.get('text')).toContain('Tengo una consulta');

    await page.goto('/cart');
    await expect(page.getByRole('heading', { level: 1, name: 'Tu carrito' })).toBeVisible();
    await expect(page.getByTestId('whatsapp-float')).toHaveCount(0);
  });

  test('títulos y meta descripción cambian por página', async ({ page }) => {
    const description = page.locator('meta[name="description"]');

    await page.goto('/');
    await expect(page).toHaveTitle('mono_store | Tenis y calzado urbano');
    await expect(description).toHaveAttribute('content', /envíos a toda Colombia/);

    await page.goto('/product/vans-old-skool');
    await expect(page).toHaveTitle('Vans Old Skool | mono_store');
    await expect(description).toHaveAttribute('content', /\$220\.000 con IVA incluido/);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
      'content',
      'Vans Old Skool | mono_store',
    );

    // Navegación del lado del cliente: la descripción no se queda con la del producto.
    await page.getByRole('link', { name: 'mono_store, ir al inicio' }).click();
    await expect(page).toHaveTitle('mono_store | Tenis y calzado urbano');
    await expect(description).toHaveAttribute('content', /envíos a toda Colombia/);
  });
});
