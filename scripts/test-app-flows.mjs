import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const base = process.env.APP_URL || 'http://127.0.0.1:5173/';
const output = path.resolve('reports/functional-audit');
fs.mkdirSync(output, { recursive:true });
const browser = await chromium.launch({ channel:'chrome', headless:true, timeout:60000 });
const context = await browser.newContext({ viewport:{ width:437, height:815 }, locale:'ar-EG', reducedMotion:'reduce', ignoreHTTPSErrors:true });
const page = await context.newPage();
page.setDefaultTimeout(30000);
const results = [], runtimeErrors = [], consoleErrors = [], failedRequests = [];
page.on('pageerror', error => runtimeErrors.push(error.message));
page.on('console', message => { if (message.type() === 'error') consoleErrors.push(message.text().slice(0, 500)); });
page.on('requestfailed', request => failedRequests.push({ url:request.url().split('?')[0], error:request.failure()?.errorText }));
context.on('page', popup => { if (popup !== page) void popup.close(); });
async function check(name, action) {
  if (process.env.AUDIT_FILTER && !name.startsWith(process.env.AUDIT_FILTER)) return;
  const before = runtimeErrors.length;
  try {
    await action();
    assert.equal(runtimeErrors.length, before, runtimeErrors.slice(before).join('\n'));
    results.push({ name, status:'passed' });
    console.log(`PASS ${name}`);
  } catch (error) {
    results.push({ name, status:'failed', error:String(error.message).slice(0, 1500) });
    console.log(`FAIL ${name}: ${String(error.message).slice(0, 250)}`);
    await page.screenshot({ path:path.join(output, `failure-${results.length}.png`), timeout:5000 }).catch(() => {});
  }
}
async function openLogin() {
  await page.goto(base, { waitUntil:'domcontentloaded', timeout:25000 });
  const guest = page.getByRole('button', { name:'دخول كضيف', exact:true });
  if (!await guest.isVisible()) {
    const floating = page.locator('.floating-login-button');
    if (await floating.isVisible()) await floating.click();
  }
  await guest.waitFor();
}
async function guest() {
  await openLogin();
  await page.getByRole('button', { name:'دخول كضيف', exact:true }).click();
  await page.locator('.auth-preview').waitFor({ state:'hidden' });
}
async function nav(name) {
  await page.locator('nav.premium-nav').getByRole('button', { name, exact:true }).click();
}
async function settings() { await guest(); await nav('الإعدادات'); }
async function egyptOffices() {
  await guest();
  await page.locator('button.ios-country-tile').filter({ hasText:'مصر' }).click();
  await page.getByText('المكاتب الموثوقة', { exact:true }).click();
  await page.locator('.gov-card-premium').filter({ hasText:'القاهرة' }).click();
  await page.locator('main div[role="button"]').first().waitFor();
}
async function closePanel() {
  await page.getByRole('button', { name:/إغلاق/ }).last().click();
}
function overflowCheck() { return page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1); }
try {
  await check('login-logo-and-empty-validation', async () => {
    await openLogin();
    const auth = page.locator('.auth-preview');
    await auth.locator('img').evaluate(async image => { if (!image.complete) await Promise.race([new Promise(resolve => { image.addEventListener('load', resolve, { once:true }); image.addEventListener('error', resolve, { once:true }); }), new Promise(resolve => setTimeout(resolve, 5000))]); });
    assert.ok(await auth.locator('img').evaluate(image => image.naturalWidth > 0));
    await auth.getByRole('button', { name:'دخول', exact:true }).click();
    assert.match(await auth.innerText(), /اكتب|أدخل|يرجى|برجاء/);
    assert.equal(await overflowCheck(), true);
  });
  await check('signup-screen-and-return', async () => {
    await openLogin();
    await page.getByRole('button', { name:/ليس لديك حساب/ }).click();
    await page.getByPlaceholder('الاسم الكامل', { exact:true }).waitFor();
    await page.locator('.auth-preview').getByRole('button', { name:'رجوع', exact:true }).click();
    await page.getByRole('button', { name:'دخول كضيف', exact:true }).waitFor();
  });
  await check('password-recovery-screen-and-return', async () => {
    await openLogin();
    await page.getByText('نسيت كلمة المرور؟', { exact:true }).click();
    await page.getByText('استعادة الحساب', { exact:true }).waitFor();
    await page.getByRole('button', { name:'العودة إلى شاشة الدخول', exact:true }).click();
    await page.getByRole('button', { name:'دخول كضيف', exact:true }).waitFor();
  });
  await check('guest-landing-and-correct-visible-countries', async () => {
    await guest();
    const countries = page.locator('button.ios-country-tile');
    assert.equal(await countries.count(), 3);
    assert.ok((await countries.filter({ hasText:'الإمارات' }).locator('img').getAttribute('src')).endsWith('/ae.png'));
    await page.locator('main > header[aria-label="TrustedOffices"]').waitFor();
  });
  await check('recruitment-guest-guard-opens-signup', async () => {
    await guest();
    await page.getByRole('button', { name:/هل وظيفتك مسموح/ }).click();
    await page.getByText('تسجيل الدخول مطلوب', { exact:true }).waitFor();
    await page.getByRole('button', { name:'إنشاء حساب جديد', exact:true }).click();
    await page.getByPlaceholder('الاسم الكامل', { exact:true }).waitFor();
  });
  for (const name of ['مصر', 'السعودية', 'الإمارات']) {
    await check(`country-navigation-${name}`, async () => {
      await guest();
      await page.locator('button.ios-country-tile').filter({ hasText:name }).click();
      await page.getByRole('heading', { name:'اختر القسم', exact:true }).waitFor();
      await nav('مكاتب السفريات');
      assert.equal(await page.locator('button.ios-country-tile').count(), 3);
    });
  }
  await check('settings-theme-toggle', async () => {
    await settings();
    const group = page.locator('[data-testid="settings-preferences-tile"] [role="group"]').nth(0);
    await group.getByRole('button').nth(0).click();
    assert.equal(await page.locator('.app-root').getAttribute('data-theme'), 'dark');
    assert.equal(await group.getByRole('button').nth(0).getAttribute('aria-pressed'), 'true');
    await group.getByRole('button').nth(1).click();
    assert.equal(await page.locator('.app-root').getAttribute('data-theme'), 'light');
  });
  await check('settings-language-toggle-and-direction', async () => {
    await settings();
    const group = page.locator('[data-testid="settings-preferences-tile"] [role="group"]').nth(1);
    await group.getByRole('button').nth(1).click();
    assert.equal(await page.locator('.app-root').getAttribute('dir'), 'ltr');
    await group.getByRole('button').nth(0).click();
    assert.equal(await page.locator('.app-root').getAttribute('dir'), 'rtl');
  });
  for (const name of ['المفضلة', 'تتبع الطلبات', 'الدعم المباشر', 'الإحالة والمكافآت', 'الإشعارات']) {
    await check(`settings-panel-${name}`, async () => {
      await settings();
      await page.locator('main').getByRole('button', { name:new RegExp(`^${name}`) }).click();
      await page.getByRole('button', { name:/إغلاق/ }).last().waitFor();
      await closePanel();
      await page.locator('[data-testid="settings-preferences-tile"]').waitFor();
    });
  }
  await check('privacy-page-and-return', async () => {
    await settings();
    await page.locator('main').getByRole('button', { name:'سياسة الخصوصية', exact:true }).click();
    await page.getByRole('button', { name:/الرجوع إلى الإعدادات/ }).click();
    await page.locator('[data-testid="settings-preferences-tile"]').waitFor();
  });
  await check('guest-settings-links-and-hidden-admin-logout', async () => {
    await settings();
    for (const name of ['LinkedIn', 'YouTube']) {
      const link = page.locator('main').getByRole('link', { name, exact:true });
      assert.ok((await link.getAttribute('href')).startsWith('https://'));
    }
    assert.ok((await page.locator('main').getByRole('link', { name:'الدعم الفني', exact:true }).getAttribute('href')).startsWith('mailto:'));
    assert.equal(await page.locator('main').getByRole('button', { name:'حساب الأدمن', exact:true }).count(), 0);
    assert.equal(await page.locator('main').getByRole('button', { name:'تسجيل الخروج', exact:true }).count(), 0);
    await page.screenshot({ path:path.join(output, 'settings-light.png'), timeout:10000 });
  });
  for (const [key, title] of [['job_apply', 'باقة الوصول'], ['elite', 'باقة التميّز'], ['premium', 'باقة الانطلاق']]) {
    await check(`package-and-terms-${key}`, async () => {
      await guest();
      await nav('التوظيف');
      await page.locator(`.cv-pricing-card--${key}`).click();
      await page.locator('main button').filter({ hasText:title }).last().click();
      const dialog = page.getByRole('dialog', { name:'الموافقة على شروط الخدمة' });
      await dialog.waitFor();
      const confirm = dialog.getByRole('button', { name:'موافق، متابعة على واتساب', exact:true });
      assert.equal(await confirm.isDisabled(), true);
      await dialog.getByRole('checkbox').check();
      assert.equal(await confirm.isEnabled(), true);
      await dialog.getByRole('button', { name:'إلغاء', exact:true }).click();
      assert.equal(await dialog.count(), 0);
    });
  }
  await check('study-guest-preview-and-search', async () => {
    await guest(); await nav('مكاتب الدراسة');
    await page.getByRole('heading', { name:'مكاتب الدراسة بالخارج', exact:true }).waitFor();
    await page.locator('[class*="lockedAccessCard"]').waitFor();
    assert.equal(await page.locator('[class*="lockedAccessCard"] button').count(), 0);
    const search = page.getByRole('textbox').first();
    if (await search.count()) {
      await search.fill('اختبار غير موجود');
      await search.fill('');
    }
    assert.equal(await overflowCheck(), true);
  });
  await check('guest-order-remains-blocked-after-consent', async () => {
    await guest(); await nav('التوظيف');
    await page.locator('.cv-pricing-card--job_apply').click();
    await page.locator('main button').filter({ hasText:'باقة الوصول' }).last().click();
    const dialog = page.getByRole('dialog', { name:'الموافقة على شروط الخدمة' });
    await dialog.getByRole('checkbox').check();
    const before = await page.evaluate(() => Object.fromEntries(Object.keys(localStorage).filter(key => /paidOrders|cvPaidOrders/i.test(key)).map(key => [key, localStorage.getItem(key)])));
    await dialog.getByRole('button', { name:'موافق، متابعة على واتساب', exact:true }).click();
    await page.getByText(/وضع الضيف يسمح بعرض الخدمات المدفوعة فقط/).waitFor();
    const after = await page.evaluate(() => Object.fromEntries(Object.keys(localStorage).filter(key => /paidOrders|cvPaidOrders/i.test(key)).map(key => [key, localStorage.getItem(key)])));
    assert.deepEqual(after, before);
  });
  for (const viewport of [{ width:320, height:568 }, { width:437, height:815 }, { width:1280, height:900 }]) {
    await check(`responsive-login-${viewport.width}`, async () => {
      await page.setViewportSize(viewport); await openLogin();
      assert.equal(await overflowCheck(), true);
      await page.screenshot({ path:path.join(output, `login-${viewport.width}.png`), timeout:10000 });
    });
  }
  await check('office-search-and-clear', async () => {
    await page.setViewportSize({ width:437, height:815 });
    await egyptOffices();
    const search = page.locator('main').getByPlaceholder(/ابحث/).first();
    await search.fill('zz-no-such-office-audit-1907');
    await page.getByText('لا توجد نتائج مطابقة', { exact:true }).waitFor();
    await search.fill('');
    await page.locator('main div[role="button"]').first().waitFor();
    assert.equal(await overflowCheck(), true);
  });
  await check('office-detail-opens-with-keyboard', async () => {
    await egyptOffices();
    await page.locator('main div[role="button"]').first().press('Enter');
    await page.getByRole('button', { name:'رجوع', exact:true }).first().waitFor();
    assert.equal(await overflowCheck(), true);
    await page.screenshot({ path:path.join(output, 'office-detail.png'), timeout:10000 });
  });
  await check('office-locked-card-requests-login', async () => {
    await egyptOffices();
    await page.getByRole('button', { name:/مكتب مقفول/ }).first().click();
    await page.getByText('المكتب مقفول للضيف', { exact:true }).waitFor();
    await page.getByRole('button', { name:'تسجيل الدخول', exact:true }).first().click();
    await page.getByRole('button', { name:'دخول كضيف', exact:true }).waitFor();
  });
  await check('office-offline-settings-remain-usable', async () => {
    await settings();
    try {
      await context.setOffline(true);
      const group = page.locator('[data-testid="settings-preferences-tile"] [role="group"]').nth(0);
      await group.getByRole('button').nth(0).click();
      assert.equal(await page.locator('.app-root').getAttribute('data-theme'), 'dark');
      await group.getByRole('button').nth(1).click();
      assert.equal(await page.locator('.app-root').getAttribute('data-theme'), 'light');
      assert.equal(await overflowCheck(), true);
    } finally { await context.setOffline(false); }
  });
} finally {
  const report = { scope:'Actual browser UI in isolated guest sessions. No signed-in production account, live order submission, payment, OTP, OAuth, push broadcast or data deletion.', results, runtimeErrors, consoleErrors:[...new Set(consoleErrors)], failedRequests };
  fs.writeFileSync(path.join(output, process.env.AUDIT_FILTER ? `results-${process.env.AUDIT_FILTER}.json` : 'results.json'), JSON.stringify(report, null, 2));
  console.log(JSON.stringify({ passed:results.filter(item => item.status === 'passed').length, failed:results.filter(item => item.status === 'failed').length, runtimeErrors }, null, 2));
  process.exitCode = results.some(item => item.status === 'failed') || runtimeErrors.length ? 1 : 0;
  await Promise.race([browser.close(), new Promise(resolve => setTimeout(resolve, 3000))]);
}
