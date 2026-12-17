import { expect, test } from '@playwright/test';

const CART_KEY = 'mono_store.cart.v1';
const CART_LINE = {
  productId: 'p1',
  slug: 'tenis-prueba',
  name: 'Tenis Prueba',
  brand: 'Marca',
  image: '',
  unitPrice: 189000,
  variant: { color: { name: 'Negro', hex: '#000000' }, size: 40 },
  quantity: 2,
};

function isMobile(width: number | undefined): boolean {
  return (width ?? 0) < 768;
}

test.describe('layout shell', () => {
  test('home muestra hero, navbar y footer sin desborde horizontal', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.getByRole('link', { name: 'mono_store, ir al inicio' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Carrito, vacío' })).toBeVisible();
    await expect(page.locator('footer')).toBeAttached();

    const { scrollWidth, innerWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    expect(scrollWidth).toBeLessThanOrEqual(innerWidth);
  });

  test('navega a una categoría del catálogo', async ({ page }) => {
    await page.goto('/');
    if (isMobile(page.viewportSize()?.width)) {
      await page.getByRole('button', { name: 'Abrir menú de navegación' }).click();
      await page.locator('#mobile-menu').getByRole('link', { name: 'Running' }).click();
    } else {
      await page.getByRole('banner').getByRole('link', { name: 'Running' }).click();
    }

    await expect(page).toHaveURL(/\/catalog\?category=running$/);
    await expect(page.getByRole('heading', { level: 1, name: 'Running' })).toBeVisible();
    await expect(page).toHaveTitle('Catálogo | mono_store');
  });

  test('restaura el carrito de localStorage y muestra el badge', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'error') {
        errors.push(message.text());
      }
    });
    await page.addInitScript(([key, value]) => localStorage.setItem(key, value), [
      CART_KEY,
      JSON.stringify([CART_LINE]),
    ] as const);

    await page.goto('/');
    await expect(page.getByTestId('cart-badge')).toHaveText('2');

    await page.getByRole('link', { name: 'Carrito, 2 productos' }).click();
    await expect(page).toHaveURL(/\/cart$/);
    await expect(page.getByText('$378.000').first()).toBeVisible();
    expect(errors).toEqual([]);
  });
});
