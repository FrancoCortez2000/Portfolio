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
  // Anota cuántos ms después de empezar la página las entradas empiezan a observar (data-reveals-live).
  await page.addInitScript(() => {
    const start = performance.now();
    new MutationObserver((_, observer) => {
      const root = document.documentElement;
      if (!('revealsLive' in root.dataset)) return;
      root.dataset.testLiveAfterMs = String(Math.round(performance.now() - start));
      observer.disconnect();
    }).observe(document, { subtree: true, attributes: true, attributeFilter: ['data-reveals-live'] });
  });
  await page.goto('/');

  // Si las entradas nunca arrancan, es un error de verdad y la prueba falla acá.
  await expect(page.locator('html')).toHaveAttribute('data-test-live-after-ms', /^\d+$/, { timeout: 15_000 });
  const liveAfterMs = Number(await page.locator('html').getAttribute('data-test-live-after-ms'));
  // Con el servidor de desarrollo cargado (muchas pruebas a la vez), React puede tardar más de 3 s en
  // arrancar: entonces el respaldo muestra todo, como corresponde, y no queda nada que medir.
  test.skip(liveAfterMs >= 3000, `las entradas arrancaron a los ${liveAfterMs} ms, después del respaldo de 3 s`);

  await page.waitForFunction(() => performance.now() > 3500);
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
