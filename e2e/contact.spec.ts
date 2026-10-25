import { expect, test } from '@playwright/test';
import { site } from '../src/content/site';

test('the email call to action opens the mail app', async ({ page }) => {
  await page.goto('/#contacto');
  const section = page.locator('#contacto');

  await expect(section.getByRole('link', { name: 'Enviame un email' })).toHaveAttribute('href', `mailto:${site.email}`);
  await expect(section.getByRole('form')).toHaveCount(0);
});

test('the copy button puts the email on the clipboard and says so', async ({ page }) => {
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/#contacto');
  const section = page.locator('#contacto');

  await section.getByRole('button', { name: 'Copiar email' }).click();

  await expect(section.getByRole('status').filter({ hasText: 'Email copiado' })).toHaveCount(1);
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(site.email);
});

test('the contact section fits the phone screen without horizontal scroll', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Solo en el proyecto móvil');
  await page.goto('/#contacto');
  await expect(page.locator('#contacto-title')).toBeVisible();

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});
