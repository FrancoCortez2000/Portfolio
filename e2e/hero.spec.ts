import { expect, test } from '@playwright/test';

test('hero shows the headline and both calls to action', async ({ page }) => {
  await page.goto('/');
  const hero = page.locator('#inicio');

  await expect(
    hero.getByRole('heading', { level: 1, name: 'Sitios y apps hechos a medida.' }),
  ).toBeVisible();
  await expect(hero.getByRole('link', { name: 'Ver proyectos' })).toHaveAttribute('href', '#proyectos');
  await expect(hero.getByRole('link', { name: /Contacto/ })).toHaveAttribute('href', '#contacto');
});

test('live width dimension matches the real headline width', async ({ page }) => {
  await page.goto('/');
  const headline = page.locator('#inicio h1');
  const dimension = page.getByTestId('dimension-width');

  await expect(dimension).toHaveText(/↔ \d+ PX/);
  await expect
    .poll(async () => {
      const shown = Number((await dimension.textContent())?.match(/\d+/)?.[0]);
      const real = (await headline.boundingBox())!.width;
      return Math.abs(shown - real);
    })
    .toBeLessThanOrEqual(2);
});

test('font-size annotation states the headline’s real size', async ({ page, isMobile }) => {
  test.skip(isMobile, 'La anotación del cuerpo tipográfico aparece desde lg');
  await page.goto('/');
  const annotation = page.getByTestId('dimension-font-size');

  await expect(annotation).toBeVisible();
  await expect
    .poll(async () => {
      const shown = Number((await annotation.textContent())?.match(/(\d+) PX/)?.[1]);
      const real = await page
        .locator('#inicio h1')
        .evaluate((el) => Math.round(Number.parseFloat(getComputedStyle(el).fontSize)));
      return shown === real;
    })
    .toBe(true);
});

test('no availability badge while site.available is not true', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByText('Disponible para proyectos')).toHaveCount(0);
});
