import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { expect, test } from '@playwright/test';

test('wakatime-widget renders sanitized data without console errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', err => errors.push(err.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') { errors.push(msg.text()); }
  });

  const dataScript = await readFile(resolve('data/wakatime-data.js'), 'utf8');
  const widgetScript = await readFile(resolve('assets/js/wakatime-widget.js'), 'utf8');

  expect(dataScript).toContain('window.WAKATIME_DATA');
  expect(dataScript).not.toContain('/Users/');
  expect(dataScript).not.toContain('waka_');

  await page.setContent('<!doctype html><html lang="es"><body><section id="coding-activity"></section></body></html>');
  await page.addScriptTag({ content: dataScript });
  await page.addScriptTag({ content: widgetScript });

  await expect(page.locator('#coding-activity')).toContainText('Actividad de Código');

  await page.evaluate(() => {
    document.documentElement.lang = 'en';
  });
  await expect(page.locator('#coding-activity')).toContainText('Coding Activity');

  await page.evaluate(() => {
    document.documentElement.lang = 'es';
  });
  await expect(page.locator('#coding-activity')).toContainText('Actividad de Código');

  // Toggle Bar -> Pie
  await page.locator('[data-waka-mode="pie"]').click();
  await expect(page.locator('#coding-activity svg')).toBeVisible();

  // Expand in window -> Close
  await page.locator('[data-waka-expand]').click();
  await expect(page.locator('[data-waka-backdrop]')).toBeVisible();
  await page.locator('[data-waka-expand]').click();
  await expect(page.locator('[data-waka-backdrop]')).toHaveCount(0);

  expect(errors).toEqual([]);
});
