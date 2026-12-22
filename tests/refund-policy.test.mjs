import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

test('all CV packages and consent use a one-dollar pre-start cancellation fee', () => {
  const app = readFileSync(new URL('../src/App.jsx', import.meta.url), 'utf8');
  const flow = readFileSync(new URL('../src/components/order/PaidServicesFlow.jsx', import.meta.url), 'utf8');
  const policy = app.slice(app.indexOf('const selectedCvRefundPolicy ='), app.indexOf('const cvJobSites ='));
  for (const key of ['premium', 'elite', 'job_apply']) assert.ok(policy.includes(`"${key}"`));
  for (const text of [policy, flow]) {
    assert.ok(text.includes('دولار واحد'));
    assert.ok(text.includes('$1'));
    assert.doesNotMatch(text, /7 دول|\$7\b/);
    assert.ok(text.includes('1 دولار لكل وظيفة'));
    assert.doesNotMatch(text, /1\.5 دولار|\$1\.5(?:0)?\b/);
  }
});
