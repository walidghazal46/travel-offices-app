import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const output = path.resolve('reports/app-screenshots');
fs.mkdirSync(output, { recursive:true });
const browser = await chromium.launch({ channel:'chrome', headless:true, timeout:20000 });
const context = await browser.newContext({ viewport:{ width:437, height:815 }, deviceScaleFactor:2, locale:'ar-EG', reducedMotion:'reduce', ignoreHTTPSErrors:true });
const page = await context.newPage();
page.setDefaultTimeout(15000);
const captured = [];
const errors = [];
page.on('pageerror', error => errors.push(error.message));
async function capture(file, title) {
  await page.waitForTimeout(600);
  await Promise.race([page.evaluate(() => document.fonts.ready), new Promise(resolve => setTimeout(resolve, 3000))]);
  await page.waitForFunction(() => [...document.images].filter(image => {
    const bounds = image.getBoundingClientRect();
    return bounds.width > 0 && bounds.height > 0 && bounds.top < innerHeight && bounds.bottom > 0;
  }).every(image => image.complete && image.naturalWidth > 0), null, { timeout:10000 }).catch(() => {});
  await page.evaluate(async () => {
    await Promise.all([...document.images].filter(image => image.complete && image.naturalWidth > 0).map(image => image.decode().catch(() => {})));
  });
  await page.screenshot({ path:path.join(output, file), animations:'disabled', timeout:15000 });
  captured.push({ file, title });
  console.log(`Captured ${file}`);
}
async function navigate(name) {
  await page.locator('nav.premium-nav').getByRole('button', { name, exact:true }).click();
  await page.waitForTimeout(700);
}
try {
  console.log('Opening app');
  await page.goto(process.env.APP_URL || 'http://127.0.0.1:5173/', { waitUntil:'domcontentloaded', timeout:25000 });
  const guest = page.getByRole('button', { name:'دخول كضيف', exact:true });
  await guest.waitFor();
  await capture('01-login.png', 'تسجيل الدخول');
  await guest.click();
  await page.locator('.auth-preview').waitFor({ state:'hidden' });
  await capture('02-home.png', 'الرئيسية واختيار الدولة');
  await page.locator('button.ios-country-tile').filter({ hasText:'مصر' }).click();
  await page.getByRole('heading', { name:'اختر القسم', exact:true }).waitFor();
  await capture('03-egypt.png', 'أقسام المكاتب والخدمات');
  await navigate('التوظيف');
  await page.locator('.cv-pricing-card').first().waitFor();
  await capture('04-employment.png', 'باقات التوظيف');
  await navigate('مكاتب الدراسة');
  await page.locator('[class*="lockedAccessCard"]').waitFor();
  await capture('05-study.png', 'مكاتب الدراسة بالخارج');
  await navigate('الإعدادات');
  await page.locator('[data-testid="settings-preferences-tile"]').waitFor();
  await page.locator('[data-testid="settings-preferences-tile"]').evaluate(node => node.scrollIntoView({ block:'start', behavior:'instant' }));
  await capture('06-settings.png', 'الإعدادات');
  fs.writeFileSync(path.join(output, 'manifest.json'), JSON.stringify({ viewport:{ width:437, height:815 }, scale:2, source:'Actual web UI at mobile viewport, guest mode; not native Android device captures', captured, errors }, null, 2));
  console.log(JSON.stringify({ captured:captured.length, output, errors }));
} catch (error) {
  await page.screenshot({ path:path.join(output, 'capture-error.png'), timeout:5000 }).catch(() => {});
  console.error(error);
  process.exitCode = 1;
} finally {
  await context.close();
  await browser.close();
}
