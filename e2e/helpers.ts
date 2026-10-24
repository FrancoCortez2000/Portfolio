import { expect, type Page } from '@playwright/test';

/** Espera a que termine el scroll suave (scrollY sin cambios durante 150 ms). */
export async function waitForScrollToSettle(page: Page) {
  await expect
    .poll(
      async () => {
        const before = await page.evaluate(() => window.scrollY);
        await page.waitForTimeout(150);
        const after = await page.evaluate(() => window.scrollY);
        return before === after;
      },
      { timeout: 8000 },
    )
    .toBe(true);
}

/** Alto del encabezado fijo en px. */
export async function headerHeight(page: Page) {
  return (await page.locator('header').first().boundingBox())!.height;
}
