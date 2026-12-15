import { expect, test } from '@playwright/test';
import { headerHeight, waitForScrollToSettle } from './helpers';

test('nav link starts the section right below the fixed header', async ({ page, isMobile }) => {
  await page.goto('/');
  if (isMobile) await page.getByRole('button', { name: 'Abrir menú' }).click();
  const nav = isMobile
    ? page.getByRole('dialog', { name: 'Menú' })
    : page.getByRole('navigation', { name: 'Principal' });
  await nav.getByRole('link', { name: 'Contacto' }).click();
  await waitForScrollToSettle(page);

  await expect(page.locator('#contacto-title')).toBeInViewport();
  const sectionTop = (await page.locator('#contacto').boundingBox())!.y;
  expect(Math.abs(sectionTop - (await headerHeight(page)))).toBeLessThanOrEqual(2);
});

test('nav lists the page sections in order, each pointing to a section that exists', async ({ page, isMobile }) => {
  test.skip(isMobile, 'La navegación de escritorio no se muestra en móvil');
  await page.goto('/');
  const links = page.getByRole('navigation', { name: 'Principal' }).getByRole('link');
  await expect(links).toHaveText(['Proyectos', 'Sobre mí', 'Estudios', 'Contacto']);
  // Los enlaces van a "/#seccion" para funcionar también desde la página 404.
  for (const href of await links.evaluateAll((els) => els.map((el) => el.getAttribute('href')!))) {
    await expect(page.locator(new URL(href, page.url()).hash)).toHaveCount(1);
  }
});

test('direct load of /#proyectos starts the section right below the header', async ({ page }) => {
  await page.goto('/#proyectos');
  await waitForScrollToSettle(page);
  await expect(page.locator('#proyectos-title')).toBeInViewport();
  const sectionTop = (await page.locator('#proyectos').boundingBox())!.y;
  expect(Math.abs(sectionTop - (await headerHeight(page)))).toBeLessThanOrEqual(2);
});

test('header turns solid after scrolling', async ({ page }) => {
  await page.goto('/');
  const header = page.locator('header').first();
  await expect(header).toHaveAttribute('data-scrolled', 'false');
  await page.evaluate(() => window.scrollTo(0, 400));
  await expect(header).toHaveAttribute('data-scrolled', 'true');
});

test('skip link moves focus to main content', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Saltar al contenido' });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press('Enter');
  await expect(page.locator('#contenido')).toBeFocused();
});

test('active nav link follows the visible section', async ({ page, isMobile }) => {
  test.skip(isMobile, 'La navegación de escritorio no se muestra en móvil');
  await page.goto('/');
  const nav = page.getByRole('navigation', { name: 'Principal' });
  await nav.getByRole('link', { name: 'Sobre mí' }).click();
  await waitForScrollToSettle(page);
  await expect(nav.getByRole('link', { name: 'Sobre mí' })).toHaveAttribute('aria-current', 'location');
  await expect(nav.getByRole('link', { name: 'Proyectos' })).not.toHaveAttribute('aria-current', 'location');
});
