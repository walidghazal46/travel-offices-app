import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

test('descriptive fallback is restricted to browsers without JavaScript', () => {
  const fallback = html.match(/<noscript>\s*(<div class="seo-fallback"[\s\S]*?)<\/noscript>/);
  assert.ok(fallback);
  assert.equal(html.match(/class="seo-fallback"/g)?.length, 1);
  assert.ok(!html.includes('#root:empty'));
});

test('application root and entry point stay outside the fallback', () => {
  const activeHtml = html.replace(/<noscript>[\s\S]*?<\/noscript>/g, '');
  assert.ok(activeHtml.includes('<div id="root"></div>'));
  assert.ok(activeHtml.includes('src="/src/main.jsx"'));
  assert.ok(!activeHtml.includes('class="seo-fallback"'));
});
