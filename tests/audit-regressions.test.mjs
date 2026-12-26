import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

test('preview watcher ignores generated Android/report files that caused reload storms', () => {
  const config = readFileSync(new URL('../vite.config.js', import.meta.url), 'utf8');
  for (const pattern of ['**/android/**', '**/reports/**', '**/.claude/**', '**/.tmpdeps/**']) assert.ok(config.includes(pattern));
});

test('privacy intro and contact headings use readable semantic colors', () => {
  const app = readFileSync(new URL('../src/App.jsx', import.meta.url), 'utf8');
  for (const heading of ['سياسة الخصوصية داخل التطبيق', 'التواصل والنسخة الكاملة']) {
    const position = app.indexOf(heading);
    assert.ok(position > 0);
    const opening = app.lastIndexOf('<div style=', position);
    assert.ok(app.slice(opening, position).includes('color: t.text'));
  }
});

test('YouTube social link uses HTTPS directly', () => {
  const app = readFileSync(new URL('../src/App.jsx', import.meta.url), 'utf8');
  const url = app.match(/const YOUTUBE = "([^"]+)"/)?.[1];
  assert.equal(new URL(url).protocol, 'https:');
});
