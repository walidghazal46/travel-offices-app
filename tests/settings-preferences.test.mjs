import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const source = readFileSync(new URL('../src/App.jsx', import.meta.url), 'utf8');
const start = source.lastIndexOf('<div', source.indexOf('data-testid="settings-preferences-tile"'));
const block = source.slice(start, source.indexOf('data-testid="settings-paired-tiles"', start));

test('theme and language share one surface separated by an aligned divider', () => {
  assert.equal((block.match(/className="ios-settings-tile"/g) || []).length, 1);
  assert.ok(block.includes('flexDirection:"row"'));
  assert.ok(block.includes('borderInlineStart:`1px solid ${t.border}`'));
  assert.ok(block.includes('aria-label={tx.settingsTheme}'));
  assert.ok(block.includes('aria-label={tx.settingsLang}'));
  assert.ok(!block.includes('style={settingsShell}'));
});

test('both theme and language choices retain state actions and selected semantics', () => {
  assert.ok(block.includes('[true, false].map'));
  assert.ok(block.includes('["ar", "en"].map'));
  assert.equal((block.match(/aria-pressed=\{active\}/g) || []).length, 2);
  let dark;
  let lang;
  const themeAction = block.match(/onClick=\{\(\) => (setDark\(isDark\))\}/)?.[1];
  const langAction = block.match(/onClick=\{\(\) => (setLang\(l\))\}/)?.[1];
  assert.ok(themeAction && langAction);
  for (const value of [true, false]) {
    new Function('setDark', 'isDark', themeAction)(value => { dark = value; }, value);
    assert.equal(dark, value);
  }
  for (const value of ['ar', 'en']) {
    new Function('setLang', 'l', langAction)(value => { lang = value; }, value);
    assert.equal(lang, value);
  }
});
