import { expect, test } from '@playwright/test';
import { site } from '../src/content/site';

test('hero shows the headline and both calls to action', async ({ page }) => {
  await page.goto('/');
  const hero = page.locator('#inicio');

  await expect(hero.getByRole('heading', { level: 1, name: 'Desarrollador Full Stack.' })).toBeVisible();
  // El código decorativo del fondo repite el texto: se busca el párrafo visible.
  await expect(
    hero.locator('p').filter({ hasText: 'Busco sumarme a un equipo de desarrollo. También tomo proyectos freelance.' }),
  ).toBeVisible();
  await expect(hero.getByRole('link', { name: 'Ver proyectos' })).toHaveAttribute('href', '#proyectos');
  await expect(hero.getByRole('link', { name: /Contacto/ })).toHaveAttribute('href', '#contacto');
});

test('smooth scroll is on when motion is allowed', async ({ page }) => {
  await page.goto('/');

  await expect(page.locator('html')).toHaveClass(/\blenis\b/);
});

test('availability badge follows site.available', async ({ page }) => {
  await page.goto('/');
  const badge = page.locator('#inicio').getByText('Disponible para proyectos');

  if (site.available === true) await expect(badge).toBeVisible();
  else await expect(badge).toHaveCount(0);
});

test('hero background shows slowly scrolling code, hidden from assistive tech', async ({ page }) => {
  await page.goto('/');
  const columns = page.locator('#inicio [data-hero-code]');

  await expect(columns.first()).toContainText('return');
  await expect(page.locator('#inicio [aria-hidden="true"]:has([data-hero-code])')).toHaveCount(1);
  for (const column of await columns.all()) {
    await expect(column).not.toHaveCSS('animation-name', 'none');
  }
});
