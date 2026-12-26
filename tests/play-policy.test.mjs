import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { getPrivacyPolicySections, PRIVACY_POLICY_REVISION, PRIVACY_POLICY_URL, ACCOUNT_DELETION_URL } from '../src/data/privacyPolicy.js';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('app policy links use the verified public Google Sites pages', () => {
  assert.equal(PRIVACY_POLICY_URL, 'https://sites.google.com/view/trustedoffices/privacy-policy');
  assert.equal(ACCOUNT_DELETION_URL, 'https://sites.google.com/view/trustedoffices/delete-account');
  const app = read('src/App.jsx');
  assert.equal((app.match(/href=\{PRIVACY_POLICY_URL\}/g) || []).length, 2);
  assert.ok(app.includes('href={ACCOUNT_DELETION_URL}'));
  assert.ok(app.includes('href: PRIVACY_POLICY_URL'));
  assert.ok(app.includes('href: ACCOUNT_DELETION_URL'));
  assert.ok(!app.includes('https://trustedoffices.org/privacy-policy.html'));
});

test('privacy policy covers actual service data and contact in both languages', () => {
  for (const lang of ['ar', 'en']) {
    const sections = getPrivacyPolicySections(lang);
    assert.equal(sections.length, 7);
    const text = JSON.stringify(sections);
    for (const required of ['TrustedOffices', 'com.travel.offices', 'walidghazal46@gmail.com', 'Firebase', 'AdMob', 'AdSense', 'Google']) assert.ok(text.includes(required), `${lang}: ${required}`);
    assert.ok(text.includes(lang === 'ar' ? 'إيصال' : 'receipts'));
    assert.ok(text.includes(lang === 'ar' ? 'واتساب' : 'WhatsApp'));
  }
});

test('public privacy aliases match the in-app source instead of stale identity or promises', () => {
  const page = read('public/privacy-policy.html');
  assert.equal(page, read('public/privacy-policy/index.html'));
  assert.ok(page.includes(PRIVACY_POLICY_REVISION));
  assert.ok(page.includes('href="/delete-account.html"'));
  for (const lang of ['ar', 'en']) for (const section of getPrivacyPolicySections(lang)) assert.ok(page.includes(section.title));
  for (const unsupported of ['المصادقة الثنائية متاحة', 'خلال 12 شهراً', 'مكاتب السفريات الموثوقة']) assert.ok(!page.includes(unsupported));
  assert.ok(read('public/delete-account.html').includes('mailto:walidghazal46@gmail.com'));
});

test('live app discloses independent status and avoids job guarantees or perpetual urgency', () => {
  const app = read('src/App.jsx');
  assert.ok(!app.includes('data-testid="independent-service-notice"'));
  assert.ok(app.includes('data-testid="settings-disclaimer"'));
  assert.ok(app.includes('aria-controls="settings-disclaimer-content"'));
  assert.ok(app.includes('غير تابع لأي جهة حكومية'));
  assert.ok(app.includes('getPrivacyPolicySections(lang)'));
  const service = read('src/components/order/PaidServicesFlow.jsx');
  assert.ok(service.includes('data-testid="service-independence-notice"'));
  assert.ok(service.includes('ليست خدمة حكومية أو رسمًا حكوميًا'));
  for (const unsupported of ['تضمن لك المقابلات', 'Own the CV that gets interviews', 'Guaranteed Quality', 'عرض لمدة أسبوع واحد فقط', 'Offer valid for one week only']) assert.ok(!app.includes(unsupported), unsupported);
});
