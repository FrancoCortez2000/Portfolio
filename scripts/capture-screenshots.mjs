/*
 * Genera las capturas de los proyectos en src/assets/projects/<slug>/.
 * Uso: npm run capture [slug]
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { chromium } from '@playwright/test';

const PROJECTS = [
  { slug: 'plasticos-florida', url: 'https://plasticos-florida.vercel.app/' },
  { slug: 'el-galpon', url: 'https://el-galpon-psi.vercel.app/' },
  { slug: 'fabril', url: 'https://fabril-test.vercel.app/' },
];

const QUALITY = 82;
const MAX_DESKTOP_HEIGHT = 9000;

const only = process.argv[2];
const targets = only ? PROJECTS.filter((p) => p.slug === only) : PROJECTS;
if (targets.length === 0) {
  console.error(`No hay un proyecto con el slug "${only}".`);
  process.exit(1);
}

// Recorre la página hasta el final para disparar contadores y carga diferida, y vuelve arriba.
async function scrollThrough(page) {
  await page.evaluate(async () => {
    const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    for (let y = 0; y < document.documentElement.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await pause(150);
    }
  });
  await page.waitForTimeout(1500);
  // Los iframes diferidos (p. ej. un mapa) arrancan recién al verse: esperar a que terminen.
  // Si la página nunca deja de pedir datos (un carrusel, un video), se sigue igual.
  await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
  await Promise.all(page.frames().map((frame) => frame.waitForLoadState('load')));
  await page.waitForTimeout(2000);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);
}

/*
 * En la captura de página completa, Chromium deja en blanco los iframes de otro
 * dominio (mapas, videos). Se capturan aparte, con el iframe en pantalla, para
 * pegarlos después en su lugar.
 */
async function captureIframes(page, maxHeight) {
  const patches = [];
  for (const frame of await page.locator('iframe').all()) {
    const box = await frame.evaluate((el) => {
      const rect = el.getBoundingClientRect();
      return { x: rect.left + scrollX, y: rect.top + scrollY, width: rect.width, height: rect.height };
    });
    if (box.width < 1 || box.height < 1 || box.y >= maxHeight) continue;
    await frame.scrollIntoViewIfNeeded();
    await page.waitForTimeout(2500);
    patches.push({ ...box, data: (await frame.screenshot({ type: 'png' })).toString('base64') });
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);
  return patches;
}

// Pega los recortes sobre la captura completa en un canvas y devuelve el JPEG final.
async function composite(browser, base, patches, width, height) {
  const page = await browser.newPage();
  const dataUrl = await page.evaluate(
    async ({ base, patches, width, height, quality }) => {
      const load = (src) =>
        new Promise((resolve, reject) => {
          const img = new Image();
          img.onload = () => resolve(img);
          img.onerror = reject;
          img.src = src;
        });
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(await load(`data:image/png;base64,${base}`), 0, 0);
      for (const p of patches) {
        ctx.drawImage(await load(`data:image/png;base64,${p.data}`), p.x, p.y, p.width, p.height);
      }
      return canvas.toDataURL('image/jpeg', quality);
    },
    { base, patches, width, height, quality: QUALITY / 100 },
  );
  await page.close();
  return Buffer.from(dataUrl.split(',')[1], 'base64');
}

const browser = await chromium.launch();

for (const { slug, url } of targets) {
  const dir = join('src', 'assets', 'projects', slug);
  await mkdir(dir, { recursive: true });

  const desktop = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
    reducedMotion: 'reduce',
  });
  const page = await desktop.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  await scrollThrough(page);
  const height = Math.min(
    await page.evaluate(() => document.documentElement.scrollHeight),
    MAX_DESKTOP_HEIGHT,
  );
  const patches = await captureIframes(page, height);
  const base = await page.screenshot({
    type: 'png',
    fullPage: true,
    clip: { x: 0, y: 0, width: 1440, height },
  });
  await writeFile(
    join(dir, 'desktop.jpg'),
    await composite(browser, base.toString('base64'), patches, 1440, height),
  );
  await desktop.close();

  const mobile = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
    reducedMotion: 'reduce',
  });
  const mobilePage = await mobile.newPage();
  await mobilePage.goto(url, { waitUntil: 'networkidle' });
  await scrollThrough(mobilePage);
  await mobilePage.screenshot({ path: join(dir, 'mobile.jpg'), type: 'jpeg', quality: QUALITY });
  await mobile.close();

  console.log(`${slug}: capturas guardadas en ${dir}`);
}

await browser.close();
