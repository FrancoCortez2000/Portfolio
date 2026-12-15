import { expect, test } from '@playwright/test';

test('unknown pages answer 404 with a way back home', async ({ page }) => {
  const response = await page.goto('/no-existe');

  expect(response!.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1, name: 'Esta página no existe.' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Volver al inicio' })).toHaveAttribute('href', '/');
});

test('section links on the 404 page lead to the home page sections', async ({ page }) => {
  await page.goto('/no-existe');
  // "Saltar al contenido" (#contenido) apunta al <main>, que existe en todas las páginas.
  const hrefs = await page
    .locator('a[href*="#"]:not([href="#contenido"])')
    .evaluateAll((els) => els.map((el) => el.getAttribute('href')));

  expect(hrefs.length).toBeGreaterThan(0);
  for (const href of hrefs) expect(href).toMatch(/^\/#[a-z-]+$/);
});

test('the title shown by Google and LinkedIn names the role', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle('Franco Cortez — Desarrollador Full Stack');
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /desarrollador Full Stack/);
  await expect(page.locator('meta[name="description"]')).not.toHaveAttribute('content', /a medida/);
});

test('the Open Graph image is a PNG', async ({ page, request }) => {
  await page.goto('/');
  const content = await page.locator('meta[property="og:image"]').getAttribute('content');
  // metadataBase apunta a la URL pública; la imagen se pide al servidor de prueba.
  const { pathname, search } = new URL(content!);
  const image = await request.get(pathname + search);

  expect(image.status()).toBe(200);
  expect(image.headers()['content-type']).toBe('image/png');
});

test('the page declares a favicon that is served', async ({ page, request }) => {
  await page.goto('/');
  const href = await page.locator('link[rel="icon"]').first().getAttribute('href');
  const icon = await request.get(href!);

  expect(icon.status()).toBe(200);
  expect(icon.headers()['content-type']).toBe('image/png');
});

test('the page carries Person structured data', async ({ page }) => {
  await page.goto('/');
  const json = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);

  expect(json['@type']).toBe('Person');
});

test('robots.txt and sitemap.xml are served', async ({ request }) => {
  expect((await request.get('/robots.txt')).status()).toBe(200);
  expect((await request.get('/sitemap.xml')).status()).toBe(200);
});
