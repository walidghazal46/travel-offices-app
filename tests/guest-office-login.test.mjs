import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const source = readFileSync(new URL('../src/App.jsx', import.meta.url), 'utf8');

test('locked office notice offers login without affecting other notices', () => {
  const notice = source.slice(source.indexOf('const openGuestLockedOfficeNotice'), source.indexOf('const openProviderPortalOrPromptLogin'));
  assert.ok(notice.includes('requiresLogin: true'));
  assert.ok(source.includes('gridTemplateColumns: modal.requiresLogin ? "repeat(2, minmax(0, 1fr))" : "1fr"'));
});

test('login action dismisses notice, resets feedback and leaves guest mode', () => {
  const buttons = source.slice(source.indexOf('{modal.requiresLogin && ('));
  const body = buttons.match(/onClick=\{\(\) => \{([\s\S]*?)\}\}/)?.[1];
  assert.ok(body);
  const events = [];
  const names = ['setModal', 'resetAuthPreviewForm', 'clearAuthPreviewFeedback', 'setGuestMode', 'setAuthPreviewMode', 'setAuthPreviewOpen'];
  const callbacks = names.map(name => (...args) => events.push([name, ...args]));
  new Function(...names, body)(...callbacks);
  assert.deepEqual(events, [
    ['setModal', null], ['resetAuthPreviewForm'], ['clearAuthPreviewFeedback'],
    ['setGuestMode', false], ['setAuthPreviewMode', 'login'], ['setAuthPreviewOpen', true],
  ]);
  assert.ok(buttons.includes('<button onClick={() => setModal(null)}'));
});
