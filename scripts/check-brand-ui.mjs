import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const base = process.env.APP_URL || 'http://127.0.0.1:5173/';
const browser = await chromium.launch({ channel:'msedge', headless:true });
fs.mkdirSync('reports', { recursive:true });
const results = [];
try {
  for (const viewport of [{ width:360, height:800 }, { width:320, height:568 }, { width:1280, height:900 }]) {
    const context = await browser.newContext({ viewport, locale:'ar-EG', reducedMotion:'reduce' });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(base, { waitUntil:'domcontentloaded' });
    const guest = page.getByRole('button', { name:'دخول كضيف', exact:true });
    await guest.waitFor({ timeout:30000 });
    await page.waitForTimeout(500);
    const auth = page.locator('.auth-preview');
    assert.equal(await auth.locator('img').evaluate(image => image.complete && image.naturalWidth > 0), true);
    assert.equal(await auth.evaluate(node => node.scrollWidth <= node.clientWidth + 1), true);
    await page.screenshot({ path:`reports/trustoffices-login-${viewport.width}.png` });
    await guest.click();
    await auth.waitFor({ state:'hidden' });
    await page.locator('main > header[aria-label="TrustedOffices"]').waitFor();
    await page.waitForTimeout(500);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true);
    await page.screenshot({ path:`reports/trustoffices-home-${viewport.width}.png` });
    await page.getByRole('button', { name:/الإعدادات/ }).click();
    await page.screenshot({ path:`reports/trustoffices-settings-${viewport.width}.png` });
    assert.deepEqual(errors, []);
    results.push({ viewport, pageErrors:errors, logoLoaded:true, horizontalOverflow:false, guestEntry:true, settings:true });
    await context.close();
  }
  fs.writeFileSync('reports/trustoffices-ui.json', JSON.stringify(results, null, 2));
  console.log(JSON.stringify(results, null, 2));
} finally {
  await browser.close();
}
