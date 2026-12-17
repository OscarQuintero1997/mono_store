import { expect, Page, test } from '@playwright/test';

function isMobile(page: Page): boolean {
  return (page.viewportSize()?.width ?? 0) < 768;
}

test.describe('pulido visual: cards, WhatsApp, redes y guía de tallas', () => {
  test('las cards del catálogo tienen la misma altura en cada fila', async ({ page }) => {
    await page.goto('/catalog');
    const cards = page.getByTestId('product-card');
    await expect(cards.first()).toBeVisible();

    const boxes = await cards.evaluateAll((elements) =>
      elements.map((element) => {
        const rect = element.getBoundingClientRect();
        return { top: Math.round(rect.top), height: Math.round(rect.height) };
      }),
    );
    const rows = new Map<number, number[]>();
    for (const box of boxes) {
      rows.set(box.top, [...(rows.get(box.top) ?? []), box.height]);
    }
    for (const heights of rows.values()) {
      expect(Math.max(...heights) - Math.min(...heights)).toBeLessThanOrEqual(1);
    }
    // En escritorio hay filas con varias cards, así que la comparación no es trivial.
    if (!isMobile(page)) {
      expect([...rows.values()].some((heights) => heights.length > 1)).toBe(true);
    }
  });

  test('el botón de WhatsApp pulsa, se detiene en hover y muestra la invitación', async ({
    page,
  }) => {
    await page.goto('/');
    const fab = page.getByTestId('whatsapp-float');
    const pulse = page.getByTestId('whatsapp-float-pulse');
    await expect(pulse).toHaveCSS('animation-name', 'wa-pulse');
    await expect(pulse).toHaveCSS('animation-play-state', 'running');

    if (!isMobile(page)) {
      const label = page.getByTestId('whatsapp-float-label');
      await expect(label).toHaveCSS('opacity', '0');
      await fab.hover();
      await expect(pulse).toHaveCSS('animation-play-state', 'paused');
      await expect(label).toHaveCSS('opacity', '1');
      await expect(label).toHaveText('¿Necesitas ayuda? Escríbenos');
    }
  });

  test('el botón "Hablar por WhatsApp" del inicio resalta en verde al pasar el cursor', async ({
    page,
  }) => {
    test.skip(isMobile(page), 'hover solo en escritorio');
    await page.goto('/');
    const cta = page.getByTestId('hero-whatsapp');
    await expect(cta).toHaveAccessibleName('Hablar por WhatsApp (se abre en una pestaña nueva)');
    await expect(cta).toHaveCSS('color', 'rgb(250, 250, 250)');
    await expect(cta).toHaveCSS('animation-name', 'wa-glow');
    await cta.hover();
    await expect(cta).toHaveCSS('animation-name', 'none');
    await expect(cta).toHaveCSS('color', 'rgb(37, 211, 102)');
    await expect(cta).toHaveCSS('border-color', 'rgb(37, 211, 102)');
  });

  test('respeta prefers-reduced-motion: sin pulso', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await expect(page.getByTestId('whatsapp-float')).toBeVisible();
    await expect(page.getByTestId('whatsapp-float-pulse')).toBeHidden();
    await expect(page.getByTestId('hero-whatsapp')).toHaveCSS('animation-name', 'none');
  });

  test('el footer enlaza Instagram, TikTok y la guía de tallas', async ({ page }) => {
    await page.goto('/');
    const footer = page.locator('footer');
    await expect(footer.getByTestId('social-instagram')).toHaveAttribute(
      'href',
      'https://instagram.com',
    );
    await expect(footer.getByTestId('social-tiktok')).toHaveAttribute('href', 'https://tiktok.com');
    await expect(footer.getByTestId('social-tiktok')).toHaveAccessibleName(
      'TikTok de mono_store (se abre en una pestaña nueva)',
    );

    await footer.getByRole('link', { name: 'Guía de tallas' }).click();
    await expect(page).toHaveURL(/\/size-guide$/);
    await expect(page).toHaveTitle('Guía de tallas | mono_store');
  });

  test('guía de tallas: pestañas Hombre / Mujer con teclado y scroll horizontal', async ({
    page,
  }) => {
    await page.goto('/catalog');
    await page.getByTestId('card-size-guide').first().click();
    await expect(page.getByRole('heading', { level: 1, name: 'Guía de tallas' })).toBeVisible();

    const men = page.getByRole('tab', { name: 'Hombre' });
    const women = page.getByRole('tab', { name: 'Mujer' });
    await expect(men).toHaveAttribute('aria-selected', 'true');
    const menPanel = page.getByRole('tabpanel', { name: 'Hombre' });
    await expect(menPanel.getByRole('columnheader')).toHaveCount(17);
    await expect(menPanel.getByRole('row', { name: /^EURO/ })).toContainText('48.5');

    await men.focus();
    await page.keyboard.press('ArrowRight');
    await expect(women).toBeFocused();
    await expect(women).toHaveAttribute('aria-selected', 'true');
    const womenPanel = page.getByRole('tabpanel', { name: 'Mujer' });
    await expect(womenPanel.getByRole('columnheader')).toHaveCount(13);
    await expect(womenPanel.getByRole('columnheader').first()).toHaveText('35');
    await expect(menPanel).toBeHidden();

    // En móvil la tabla se desplaza dentro de su contenedor, no la página.
    const { scrollWidth, innerWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    expect(scrollWidth).toBeLessThanOrEqual(innerWidth);
    if (isMobile(page)) {
      const scroller = womenPanel.getByRole('region');
      const overflows = await scroller.evaluate(
        (element) => element.scrollWidth > element.clientWidth,
      );
      expect(overflows).toBe(true);
    }
  });
});
