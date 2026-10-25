import { expect, test } from '@playwright/test';

test.use({ contextOptions: { reducedMotion: 'reduce' } });

test('reduced motion shows everything at once and skips Lenis', async ({ page }) => {
  await page.goto('/');
  // El encabezado reacciona al scroll solo después de hidratar: así sabemos que los efectos ya corrieron.
  await page.evaluate(() => window.scrollTo(0, 400));
  await expect(page.locator('header')).toHaveAttribute('data-scrolled', 'true');

  for (const el of await page.locator('[data-reveal]').all()) await expect(el).toHaveCSS('opacity', '1');
  for (const line of await page.locator('.reveal-line-inner').all()) {
    await expect(line).toHaveCSS('transform', 'none');
  }
  await expect(page.locator('html')).not.toHaveClass(/\blenis\b/);
});

test('reduced motion keeps the hero code still', async ({ page }) => {
  await page.goto('/');
  const columns = page.locator('#inicio [data-hero-code]');

  await expect(columns.first()).toBeAttached();
  for (const column of await columns.all()) await expect(column).toHaveCSS('animation-name', 'none');
});
