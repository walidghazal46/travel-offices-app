import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { generateCustomerRequestCode } from '../src/utils/customerCode.js';

test('each new request receives a different code, retained when the request is saved', () => {
  const first = { customerCode: generateCustomerRequestCode() };
  const second = { customerCode: generateCustomerRequestCode() };
  assert.match(first.customerCode, /^REQ-[A-F0-9]{32}$/);
  assert.notEqual(first.customerCode, second.customerCode);
  assert.equal(JSON.parse(JSON.stringify(first)).customerCode, first.customerCode);
  const source = readFileSync(new URL('../src/components/order/PaidServicesFlow.jsx', import.meta.url), 'utf8');
  assert.match(source, /customerCode: generateCustomerRequestCode\(\)/);
  assert.match(source, /customerCode: orderItem\?\.customerCode \|\| ""/);
});

test('WhatsApp message includes service, customer code, order and consent', () => {
  const source = readFileSync(new URL('../src/utils/orderUtils.js', import.meta.url), 'utf8');
  const fn = source.slice(source.indexOf('export function buildWhatsAppOrderUrl('), source.indexOf('export function getLocalOrdersFromStorage(')).replace('export ', '');
  const build = new Function(`${fn}; return buildWhatsAppOrderUrl;`)();
  const url = new URL(build({ phone:'00201064463650', orderNumber:'WG-TEST', customerCode:'USER-TEST', service:'Test service', termsAccepted:true, isAr:false }));
  assert.equal(url.pathname, '/201064463650');
  const message = url.searchParams.get('text');
  for (const text of ['WG-TEST', 'USER-TEST', 'Test service', 'I agree']) assert.ok(message.includes(text));
});

test('service cards open terms and confirmation cannot proceed unchecked', () => {
  const source = readFileSync(new URL('../src/components/order/PaidServicesFlow.jsx', import.meta.url), 'utf8');
  assert.match(source, /setSelectedService\(srv\);\s*setTermsAccepted\(false\);\s*setScreen\("whatsappTerms"\)/);
  assert.match(source, /disabled=\{!termsAccepted\}/);
  assert.match(source, /if \(!termsAccepted\) return;/);
});
