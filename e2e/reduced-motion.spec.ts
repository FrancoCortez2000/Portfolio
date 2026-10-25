import { expect, test } from '@playwright/test';

test.use({ contextOptions: { reducedMotion: 'reduce' } });

test('reduced motion shows everything at once and skips Lenis', async ({ page }) => {
  await page.goto('/');
  // La cota se llena en el cliente: si ya tiene texto, los efectos ya corrieron.
  await expect(page.getByTestId('dimension-width')).toHaveText(/PX/);

  for (const el of await page.locator('[data-reveal]').all()) await expect(el).toHaveCSS('opacity', '1');
  for (const line of await page.locator('.reveal-line-inner').all()) {
    await expect(line).toHaveCSS('transform', 'none');
  }
  await expect(page.locator('html')).not.toHaveClass(/\blenis\b/);
});
