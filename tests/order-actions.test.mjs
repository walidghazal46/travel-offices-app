import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const source = readFileSync(new URL('../src/components/order/PaidServicesFlow.jsx', import.meta.url), 'utf8');
const body = source.slice(source.indexOf('const openPaidNewRequest = useCallback(() => {') + 'const openPaidNewRequest = useCallback(() => {'.length)
  .split('}, [createQuickOrderForNewRequest,')[0];

function harness(create) {
  let shares = 0;
  const pending = { current: false };
  const actions = {
    quickOrderPendingRef: pending, isGuestUser: false, isAr: false, isCvPaidFlow: false,
    storageKey: 'orders', getLocalOrdersFromStorage: () => [],
    getRecentOrderCountWithinDays: () => 0, getRequestLimitMessage: () => 'Limit reached',
    setRequestLimitNoticeTitle() {}, setRequestLimitNotice() {}, setQuickOrderSyncNotice() {}, setStep() {},
    createQuickOrderForNewRequest: create, shareOrderOnWhatsApp() { shares++; },
  };
  return { press: () => new Function(...Object.keys(actions), body)(...Object.values(actions)),
    pending, shares: () => shares };
}

test('rapid taps create only one in-flight request and unlock afterwards', async () => {
  let calls = 0;
  let complete;
  const h = harness(() => { calls++; return new Promise(resolve => { complete = resolve; }); });
  h.press();
  h.press();
  assert.equal(calls, 1);
  complete({ serial: 'test-order' });
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(h.shares(), 1);
  assert.equal(h.pending.current, false);
});

test('rejected quota request does not open WhatsApp', async () => {
  const h = harness(async () => null);
  h.press();
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(h.shares(), 0);
  assert.equal(h.pending.current, false);
});

test('server quota rejection removes tentative local record and shows monthly limit', () => {
  const quota = source.slice(source.indexOf('if (error?.code === "device-request-limit-exceeded"'), source.indexOf('const failedOrder ='));
  assert.match(quota, /prev\.filter\(\(entry\) => entry\.serial !== serial\)/);
  assert.match(quota, /showRequestLimitNotice\(error\?\.details\)/);
  assert.match(quota, /return null/);
  assert.match(source, /Number\(details\?\.windowDays\) \|\| 30/);
});
