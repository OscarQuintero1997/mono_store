import { expect, Page, test } from '@playwright/test';

function trackConsoleErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') {
      errors.push(message.text());
    }
  });
  page.on('pageerror', (error) => errors.push(error.message));
  return errors;
}

async function expectNoHorizontalScroll(page: Page): Promise<void> {
  const { scrollWidth, innerWidth } = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }));
  expect(scrollWidth).toBeLessThanOrEqual(innerWidth);
}

test.describe('tienda', () => {
  test('el catálogo filtra por búsqueda, marca y talla', async ({ page }) => {
    const errors = trackConsoleErrors(page);
    await page.goto('/catalog');
    const cards = page.locator('app-product-card');
    await expect(cards).toHaveCount(8);
    await expectNoHorizontalScroll(page);

    await page.getByLabel('Buscar', { exact: true }).fill('pegasus');
    await expect(cards).toHaveCount(1);
    await expect(page.getByTestId('result-count')).toHaveText('1 modelo encontrado');

    await page.getByRole('button', { name: 'Limpiar filtros' }).first().click();
    await page.getByLabel('Marca', { exact: true }).selectOption('Nike');
    await expect(cards).toHaveCount(3);
    await page.getByLabel('Talla disponible').selectOption('37');
    await expect(cards).toHaveCount(1);

    await page.getByLabel('Categoría', { exact: true }).selectOption('clasicos');
    await expect(page).toHaveURL(/category=clasicos/);
    await expect(page.getByRole('heading', { level: 1, name: 'Clásicos' })).toBeVisible();
    expect(errors).toEqual([]);
  });

  test('compra completa: detalle → carrito → pedido por WhatsApp', async ({ page, context }) => {
    const errors = trackConsoleErrors(page);
    await context.route('https://wa.me/**', (route) =>
      route.fulfill({ status: 200, contentType: 'text/html', body: '<p>wa.me</p>' }),
    );

    await page.goto('/catalog');
    await page.getByRole('link', { name: 'Old Skool' }).click();
    await expect(page).toHaveURL(/\/product\/vans-old-skool$/);
    await expect(page).toHaveTitle('Vans Old Skool | mono_store');
    await expect(page.getByTestId('discount-badge')).toHaveText('15% OFF');
    await expectNoHorizontalScroll(page);

    await page.getByRole('button', { name: 'Ver imagen 2 de 3' }).click();
    await expect(page.getByTestId('main-image')).toHaveAttribute('src', /vans-old-skool-2\.svg/);

    await page.getByRole('button', { name: 'Agregar al carrito' }).click();
    await expect(page.getByRole('alert')).toContainText('Elige una talla');

    await expect(page.locator('#size-41')).toBeDisabled();
    await page.locator('label', { hasText: 'Azul marino' }).click();
    await page.locator('label', { has: page.locator('#size-42') }).click();
    await page.getByRole('button', { name: 'Agregar al carrito' }).click();
    await expect(page.getByRole('status')).toContainText('Talla 42 · Azul marino');
    await expect(page.getByTestId('cart-badge')).toHaveText('1');

    await page.getByRole('link', { name: 'Ver carrito', exact: true }).click();
    await expect(page).toHaveURL(/\/cart$/);
    await page.getByRole('button', { name: 'Agregar un par de Old Skool' }).click();
    await expect(page.getByTestId('line-quantity')).toHaveText('2');
    await expect(page.getByTestId('cart-total')).toHaveText('$440.000');
    await expectNoHorizontalScroll(page);

    await page.getByRole('button', { name: /Enviar pedido por WhatsApp/ }).click();
    await expect(page.getByLabel('Nombre completo')).toBeFocused();

    await page.getByLabel('Nombre completo').fill('Ana Pérez');
    await page.getByLabel('Ciudad / departamento').fill('Bogotá, Cundinamarca');
    await page.getByLabel('Dirección de entrega').fill('Calle 80 # 15-20');
    await page.getByLabel('Método de pago').selectOption('Pago contraentrega');

    const popupPromise = page.waitForEvent('popup');
    await page.getByRole('button', { name: /Enviar pedido por WhatsApp/ }).click();
    const popup = await popupPromise;
    const url = new URL(popup.url());
    expect(`${url.origin}${url.pathname}`).toBe('https://wa.me/573215832115');
    const text = url.searchParams.get('text') ?? '';
    expect(text).toContain('*Vans Old Skool*');
    expect(text).toContain('Ref: MS-CLA-002');
    expect(text).toContain('Talla: 42 · Color: Azul marino');
    expect(text).toContain('Cantidad: 2 × $220.000 = $440.000');
    expect(text).toContain('*Total: $440.000*');
    expect(text).toContain('Dirección: Calle 80 # 15-20');
    expect(text).toContain('Método de pago: Pago contraentrega');

    // Tras abrir WhatsApp el carrito se vacía y se confirma en pantalla.
    await popup.close();
    const confirmation = page.getByTestId('order-confirmation');
    await expect(confirmation).toContainText('¡Tu pedido está listo en WhatsApp!');
    await expect(confirmation).toBeFocused();
    await expect(page.getByTestId('cart-badge')).toHaveCount(0);
    await expect(page.getByRole('link', { name: 'Carrito, vacío' })).toBeVisible();
    expect(await page.evaluate(() => localStorage.getItem('mono_store.cart.v1'))).toBe('[]');
    expect(errors).toEqual([]);
  });

  test('un slug desconocido muestra "Producto no encontrado"', async ({ page }) => {
    await page.goto('/product/no-existe');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Producto no encontrado');
  });
});
