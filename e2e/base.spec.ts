import { expect, test } from '@playwright/test';

test('html is Spanish and uses the papel background', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'es-AR');
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(242, 238, 230)');
});
