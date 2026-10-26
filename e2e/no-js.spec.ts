import { expect, type Page, test } from '@playwright/test';

async function expectAllRevealed(page: Page, timeout?: number) {
  const reveals = page.locator('[data-reveal]');

  expect(await reveals.count()).toBeGreaterThan(0);
  for (const el of await reveals.all()) await expect(el).toHaveCSS('opacity', '1', { timeout });
  for (const line of await page.locator('.reveal-line-inner').all()) {
    await expect(line).toHaveCSS('transform', 'none', { timeout });
  }
}

test.describe('JavaScript disabled', () => {
  test.use({ javaScriptEnabled: false });

  test('content is visible without JavaScript', async ({ page }) => {
    await page.goto('/');

    await expectAllRevealed(page);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });
});

test('with JavaScript, content below the fold still waits for the scroll after the fallback delay', async ({
  page,
}) => {
  await page.goto('/');
  await page.waitForTimeout(3500);
  const contactText = page.locator('#contacto [data-reveal="fade"]').first();

  await expect(page.locator('html')).toHaveClass(/\bjs\b/);
  await expect(contactText).toHaveCSS('opacity', '0');
  await contactText.scrollIntoViewIfNeeded();
  await expect(contactText).toHaveCSS('opacity', '1');
});

test('content shows even when the JavaScript bundles never load', async ({ page }) => {
  // El script inline del <head> corre (y oculta las entradas), pero React nunca hidrata.
  await page.route('**/_next/static/chunks/**/*.js', (route) => route.abort());
  await page.goto('/');

  await expectAllRevealed(page, 8000);
  await expect(page.getByRole('link', { name: /Ver sitio/ }).first()).toBeVisible();
});
