import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

test('landing keeps only a full-width traffic book link with login protection', () => {
  const source = readFileSync(new URL('../src/App.jsx', import.meta.url), 'utf8');
  const start = source.lastIndexOf('<a', source.indexOf('data-testid="traffic-book-tile"'));
  const tile = source.slice(start, source.indexOf('</a>', start));
  assert.ok(tile.includes('1Ed-vYy2NWPwg373eTMtuFszl5UigUY-L'));
  assert.ok(tile.includes('كتاب المرور'));
  assert.ok(tile.includes('width: "100%"'));
  assert.ok(tile.includes('minHeight: 158'));
  assert.ok(tile.includes('event.preventDefault()'));
  assert.ok(tile.includes('guestLinksAlert'));
  assert.ok(!source.includes('Important links for Saudi residents'));
  for (const key of ['qiwa', 'gosi', 'absher', 'labor-law', 'end-service']) {
    assert.ok(!source.includes(`key: "${key}"`));
  }
});
