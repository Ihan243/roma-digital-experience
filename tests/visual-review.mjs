import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';

const baseURL = process.env.ROMA_QA_URL || 'http://127.0.0.1:3000';
const output = 'qa-captures';
const widths = [1920, 1440, 1280, 1024, 768, 430, 390, 375, 320];
const browser = await chromium.launch();
const context = await browser.newContext({ baseURL, reducedMotion: 'reduce', locale: 'es-MX' });
const page = await context.newPage();
const measurements = [];
const problems = new Set();
let current = 'inicio';
page.on('pageerror', error => problems.add(current + ' | ' + error.message));
page.on('console', entry => {
  if (entry.type() === 'error' && !(current === '404' && entry.text().includes('404'))) {
    problems.add(current + ' | ' + entry.text());
  }
});
await mkdir(output, { recursive: true });
async function visit(path, expected = 200) {
  const response = await page.goto(path, { waitUntil: 'load' });
  if (response?.status() !== expected) problems.add(path + ' | HTTP ' + response?.status());
  await page.locator('main').waitFor();
  await page.evaluate(() => document.fonts.ready);
}
async function inspect(label, takeScreens = true, full = false) {
  current = label;
  for (const width of widths) {
    await page.setViewportSize({ width, height: width < 768 ? 844 : 950 });
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    const result = await page.evaluate(() => ({
      heading: document.querySelector('h1')?.textContent?.trim(),
      viewport: document.documentElement.clientWidth,
      page: document.documentElement.scrollWidth,
      broken: [...document.images].filter(img => img.complete && img.currentSrc && img.naturalWidth === 0).map(img => img.alt),
    }));
    measurements.push({ label, width, ...result });
    if (result.page > result.viewport + 1) problems.add(label + ' | desbordamiento a ' + width + ' px: ' + result.page);
    if (result.broken.length) problems.add(label + ' | imágenes: ' + result.broken.join(', '));
    if (!result.heading) problems.add(label + ' | falta el encabezado principal');
    if (takeScreens && [1440, 390].includes(width)) {
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
      await page.screenshot({ path: output + '/' + label + '-' + width + '.png', animations: 'disabled' });
      if (full) {
        await page.evaluate(async () => {
          for (const img of document.images) img.loading = 'eager';
          await Promise.all([...document.images].map(img => img.decode().catch(() => {})));
        });
        await page.screenshot({ path: output + '/' + label + '-' + width + '-completa.png', fullPage: true, animations: 'disabled' });
      }
    }
  }
}
async function view(label, path, options = {}) {
  current = label;
  await visit(path, options.status);
  await inspect(label, options.capture, options.full);
}
try {
  await view('inicio', '/', { full: true });
  await view('menu', '/menu');
  const categories = await page.locator('main a[href^="/menu/"]').evaluateAll(items => [...new Set(items.map(item => item.getAttribute('href')))]);
  for (const category of categories) await view('categoria-' + category.split('/').pop(), category, { capture: false });
  await view('detalle', '/producto/burgers-la-clasica');
  await view('pizza', '/producto/pizzas-francia', { full: true });
  await page.getByRole('button', { name: /agregar a (mi|tu) pedido/i }).click();
  await view('calzone', '/producto/calzone-armado-a-tu-eleccion', { full: true });
  await view('alitas', '/producto/alitas-y-boneless-alitas', { capture: false });
  await view('carrito', '/pedido');
  await view('solicitud', '/pedido/solicitud');
  await view('vista-pedido', '/pedido/preview', { full: true });
  await view('experiencia', '/experiencia');
  await view('galeria', '/galeria', { full: true });
  await view('ubicacion', '/ubicaciones');
  await view('reserva', '/reservar', { full: true });
  await page.getByLabel('Fecha preferida').fill(await page.getByLabel('Fecha preferida').getAttribute('min'));
  await page.getByLabel('Hora preferida').fill('17:00');
  await page.getByRole('button', { name: /vista previa/i }).click();
  await page.waitForURL('**/reservar/preview');
  await inspect('vista-reserva');
  await view('menu-qr', '/menu?source=qr');
  await view('exhibidor-qr', '/utilidades/qr');
  await view('404', '/pagina-de-prueba-inexistente', { status: 404, capture: false });
} finally {
  await writeFile(output + '/responsive.json', JSON.stringify({ baseURL, measurements, problems: [...problems] }, null, 2));
  await browser.close();
}
console.log(measurements.length + ' comprobaciones. ' + problems.size + ' incidencias.');
for (const problem of problems) console.error(problem);
if (problems.size) process.exitCode = 1;
