import assert from 'node:assert/strict';
import test from 'node:test';
import { countriesData } from '../src/data/countriesData.js';

test('visible country tiles use the matching country flag', () => {
  for (const [name, iso] of [['مصر', 'eg'], ['المملكة العربية السعودية', 'sa'], ['الإمارات العربية المتحدة', 'ae']]) {
    const country = countriesData.find(item => item.name === name);
    assert.ok(country, name);
    assert.equal(new URL(country.flagImg).pathname, `/w80/${iso}.png`, name);
  }
});
