import { expect, test } from '@playwright/test';

test('hero shows the headline and both calls to action', async ({ page }) => {
  await page.goto('/');
  const hero = page.locator('#inicio');

  await expect(
    hero.getByRole('heading', { level: 1, name: 'Diseño y desarrollo sitios web y aplicaciones.' }),
  ).toBeVisible();
  await expect(hero.getByRole('link', { name: 'Ver proyectos' })).toHaveAttribute('href', '#proyectos');
  await expect(hero.getByRole('link', { name: /Contacto/ })).toHaveAttribute('href', '#contacto');
});

test('smooth scroll is on when motion is allowed', async ({ page }) => {
  await page.goto('/');

  await expect(page.locator('html')).toHaveClass(/\blenis\b/);
});

test('no availability badge while site.available is not true', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByText('Disponible para proyectos')).toHaveCount(0);
});
