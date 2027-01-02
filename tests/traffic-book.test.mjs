import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { publicSources } from '../src/data/publicSources.js';

test('Saudi driving advice opens the cited government page without a login', () => {
  const source = readFileSync(new URL('../src/App.jsx', import.meta.url), 'utf8');
  const start = source.lastIndexOf('<a', source.indexOf('data-testid="traffic-book-tile"'));
  const tile = source.slice(start, source.indexOf('</a>', start));
  assert.ok(tile.includes('href={publicSources.road.url}'));
  assert.equal(new URL(publicSources.road.url).hostname,'www.gov.uk');
  assert.ok(tile.includes('القيادة في السعودية'));
  assert.ok(!tile.includes('event.preventDefault()'));
  assert.ok(!tile.includes('guestLinksAlert'));
});
