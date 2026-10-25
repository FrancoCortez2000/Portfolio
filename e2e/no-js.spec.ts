import { expect, test } from '@playwright/test';

test.use({ javaScriptEnabled: false });

test('content is visible without JavaScript', async ({ page }) => {
  await page.goto('/');
  const reveals = page.locator('[data-reveal]');

  expect(await reveals.count()).toBeGreaterThan(0);
  for (const el of await reveals.all()) await expect(el).toHaveCSS('opacity', '1');
  for (const line of await page.locator('.reveal-line-inner').all()) {
    await expect(line).toHaveCSS('transform', 'none');
  }
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});
