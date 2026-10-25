import { expect, type Page, test } from '@playwright/test';

async function fillForm(page: Page) {
  const form = page.getByRole('form', { name: 'Formulario de contacto' });
  await form.scrollIntoViewIfNeeded();
  await form.getByLabel('Nombre').fill('Ana Pérez');
  await form.getByLabel('Email').fill('ana@example.com');
  await form.getByText('Sitio web', { exact: true }).click();
  await form.getByLabel('Mensaje').fill('Quiero un sitio para mi estudio.');
  return form;
}

test('a successful send replaces the form with a thank-you message', async ({ page }) => {
  let sent: unknown;
  await page.route('/api/contact', async (route) => {
    sent = route.request().postDataJSON();
    await route.fulfill({ json: { ok: true } });
  });
  await page.goto('/#contacto');

  const form = await fillForm(page);
  await form.getByRole('button', { name: 'Enviar mensaje' }).click();

  await expect(page.getByText('Listo, tu mensaje fue enviado. ¡Gracias!')).toBeVisible();
  await expect(form).toBeHidden();
  expect(sent).toMatchObject({ name: 'Ana Pérez', email: 'ana@example.com', projectType: 'sitio-web' });
});

test('a network failure shows an alert with a mailto fallback', async ({ page }) => {
  await page.route('/api/contact', (route) => route.abort());
  await page.goto('/#contacto');

  const form = await fillForm(page);
  await form.getByRole('button', { name: 'Enviar mensaje' }).click();

  const alert = form.getByRole('alert');
  await expect(alert).toContainText('No se pudo enviar el mensaje.');
  await expect(alert.getByRole('link')).toHaveAttribute('href', /^mailto:/);
});

test('invalid fields are flagged without sending', async ({ page }) => {
  let requests = 0;
  await page.route('/api/contact', (route) => {
    requests += 1;
    return route.fulfill({ json: { ok: true } });
  });
  await page.goto('/#contacto');

  const form = page.getByRole('form', { name: 'Formulario de contacto' });
  await form.getByRole('button', { name: 'Enviar mensaje' }).click();

  await expect(form.getByLabel('Nombre')).toBeFocused();
  await expect(form.getByLabel('Nombre')).toHaveAccessibleDescription('Ingresá tu nombre.');
  expect(requests).toBe(0);
});

test('the form fits the phone screen without horizontal scroll', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Solo en el proyecto móvil');
  await page.goto('/#contacto');
  await fillForm(page);

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});
