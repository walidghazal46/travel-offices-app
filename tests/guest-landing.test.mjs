import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const source = readFileSync(new URL('../src/App.jsx', import.meta.url), 'utf8');

test('guest entry opens country selection and dismisses login', () => {
  const section = source.slice(source.indexOf('const handleAuthPreviewGuestMode ='));
  const body = section.match(/useCallback\(\(\) => \{([\s\S]*?)\}, \[/)?.[1];
  assert.ok(body);
  const state = {};
  const actions = {
    clearAuthPreviewFeedback() {},
    setShowExitConfirm(value) { state.exitConfirm = value; },
    setGuestMode(value) { state.guest = value; },
    openTravelCountriesLanding() { state.destination = 'landing'; },
    setAuthPreviewOpen(value) { state.loginOpen = value; },
    setAuthPreviewMode() {},
    setAuthPreviewBusy() {},
    resetAuthPreviewForm() {},
  };
  new Function(...Object.keys(actions), body)(...Object.values(actions));
  assert.deepEqual(state, { exitConfirm: false, guest: true, destination: 'landing', loginOpen: false });
  const landing = source.slice(source.indexOf('const openTravelCountriesLanding ='), source.indexOf('const handleAuthPreviewGuestMode ='));
  assert.ok(landing.includes('setView("landing")'));
  assert.ok(landing.includes('setMainTab("home")'));
  assert.ok(!body.includes('egyptMenu'));
});
