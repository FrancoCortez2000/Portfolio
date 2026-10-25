import { expect, test } from '@playwright/test';

test('Plásticos Florida comes first and El Galpón second', async ({ page }) => {
  await page.goto('/');

  await expect(page.locator('#proyectos article h3')).toHaveText(['Plásticos Florida', 'El Galpón']);
});

test('plates link to the live sites', async ({ page }) => {
  await page.goto('/');
  const links = page.locator('#proyectos article').getByRole('link', { name: /Ver sitio/ });

  await expect(links).toHaveCount(2);
  await expect(links.nth(0)).toHaveAttribute('href', 'https://plasticos-florida.vercel.app/');
  await expect(links.nth(1)).toHaveAttribute('href', 'https://el-galpon-psi.vercel.app/');
});

test('hovering a plate scrolls the screenshot', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Solo con mouse');
  await page.goto('/');
  const plate = page.locator('#proyectos article').first();

  await expect
    .poll(
      async () => {
        // Se repite el hover: si la página se recarga o se mueve (servidor en frío), el navegador lo pierde.
        await plate.hover();
        const transform = await plate.locator('.frame-shot').evaluate((el) => getComputedStyle(el).transform);
        const matrix = transform.match(/matrix\(([^)]+)\)/);
        return matrix ? Number(matrix[1].split(',')[5]) : 0;
      },
      { timeout: 10_000 },
    )
    .toBeLessThan(0);
});

test('on touch devices links are visible without hover', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Solo en táctil');
  await page.goto('/');

  for (const link of await page.locator('#proyectos article').getByRole('link', { name: /Ver sitio/ }).all()) {
    await link.scrollIntoViewIfNeeded();
    await expect(link).toBeVisible();
  }
});

test('screenshots are served through next/image', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByAltText('Captura de escritorio de Plásticos Florida')).toHaveAttribute(
    'src',
    /\/_next\/image/,
  );
});
