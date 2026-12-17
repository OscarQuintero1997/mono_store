import AxeBuilder from '@axe-core/playwright';
import { expect, Page, test } from '@playwright/test';

const CART_KEY = 'mono_store.cart.v1';
const CART_LINE = {
  productId: 'MS-CLA-002',
  slug: 'vans-old-skool',
  name: 'Old Skool',
  brand: 'Vans',
  image: '/images/products/vans-old-skool-1.svg',
  unitPrice: 220000,
  variant: { color: { name: 'Negro / Blanco', hex: '#111111' }, size: 40 },
  quantity: 1,
};

/** Auditoría AXE completa (WCAG 2.x A/AA + buenas prácticas) de la página tal como se ve. */
async function expectNoAxeViolations(page: Page): Promise<void> {
  const { violations } = await new AxeBuilder({ page }).analyze();
  const summary = violations.map(
    (violation) =>
      `${violation.id} (${violation.impact}): ${violation.help}\n` +
      violation.nodes.map((node) => `    ${node.target.join(' ')}`).join('\n'),
  );
  expect(summary, summary.join('\n')).toEqual([]);
}

test.describe('accesibilidad (AXE)', () => {
  for (const path of [
    '/',
    '/catalog',
    '/catalog?category=running',
    '/product/vans-old-skool',
    '/size-guide',
  ]) {
    test(`sin violaciones en ${path}`, async ({ page }) => {
      await page.goto(path);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      await expectNoAxeViolations(page);
    });
  }

  test('sin violaciones en el detalle con errores y en "no encontrado"', async ({ page }) => {
    await page.goto('/product/vans-old-skool');
    await page.getByRole('button', { name: 'Agregar al carrito' }).click();
    await expect(page.getByRole('alert')).toBeVisible();
    await expectNoAxeViolations(page);

    await page.goto('/product/no-existe');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Producto no encontrado');
    await expectNoAxeViolations(page);
  });

  test('sin violaciones con la guía de tallas en "Mujer" y abierta en el detalle', async ({
    page,
  }) => {
    await page.goto('/size-guide');
    await page.getByRole('tab', { name: 'Mujer' }).click();
    await expect(page.getByRole('tab', { name: 'Mujer' })).toHaveAttribute('aria-selected', 'true');
    await page.getByTestId('whatsapp-float').hover();
    await expectNoAxeViolations(page);

    await page.goto('/product/vans-old-skool');
    await page.getByTestId('size-guide').locator('summary').click();
    await expect(page.getByTestId('size-guide').getByRole('tablist')).toBeVisible();
    await expectNoAxeViolations(page);
  });

  test('sin violaciones con la FAQ abierta y el menú móvil desplegado', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: '¿Cómo sé cuál es mi talla?' }).click();
    await expect(page.getByRole('region', { name: '¿Cómo sé cuál es mi talla?' })).toBeVisible();
    if ((page.viewportSize()?.width ?? 0) < 768) {
      await page.getByRole('button', { name: 'Abrir menú de navegación' }).click();
      await expect(page.locator('#mobile-menu')).toBeVisible();
    }
    await expectNoAxeViolations(page);
  });

  test('sin violaciones en el carrito: vacío, con productos, con errores y confirmado', async ({
    page,
    context,
  }) => {
    await context.route('https://wa.me/**', (route) =>
      route.fulfill({ status: 200, contentType: 'text/html', body: '<p>wa.me</p>' }),
    );
    await page.goto('/cart');
    await expect(page.getByText('Tu carrito está vacío.')).toBeVisible();
    await expectNoAxeViolations(page);

    await page.evaluate(([key, value]) => localStorage.setItem(key, value), [
      CART_KEY,
      JSON.stringify([CART_LINE]),
    ] as const);
    await page.reload();
    await expect(page.getByTestId('cart-line')).toHaveCount(1);
    await expectNoAxeViolations(page);

    await page.getByRole('button', { name: /Enviar pedido por WhatsApp/ }).click();
    await expect(page.getByLabel('Nombre completo')).toBeFocused();
    await expectNoAxeViolations(page);

    await page.getByLabel('Nombre completo').fill('Ana Pérez');
    await page.getByLabel('Ciudad / departamento').fill('Bogotá, Cundinamarca');
    await page.getByLabel('Dirección de entrega').fill('Calle 80 # 15-20');
    await page.getByLabel('Método de pago').selectOption('Nequi / Daviplata');
    const popupPromise = page.waitForEvent('popup');
    await page.getByRole('button', { name: /Enviar pedido por WhatsApp/ }).click();
    await (await popupPromise).close();
    await expect(page.getByTestId('order-confirmation')).toBeFocused();
    await expectNoAxeViolations(page);
  });
});
