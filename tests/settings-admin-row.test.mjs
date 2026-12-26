import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const source = readFileSync(new URL('../src/App.jsx', import.meta.url), 'utf8');
const start = source.indexOf('const settingsTailTiles =');
const end = source.indexOf('const renderBigTile =', start);
const makeTiles = new Function('authPreviewUser', 'isAdminUser', 'privacyPolicyTile', 'technicalSupportTile', 't', 'lang', 'openAdminSecurityModal', `${source.slice(start, end)}; return settingsTailTiles;`);

test('privacy/support use the shared split tile beside admin access only for signed-in admins', () => {
  const privacy = { label:'Privacy' };
  const support = { label:'Support' };
  const openAdmin = () => {};
  const tiles = makeTiles({ uid:'admin' }, true, privacy, support, { successSoft:'#eaf6ef' }, 'ar', openAdmin);
  assert.equal(tiles.length, 1);
  assert.equal(tiles[0].label, 'حساب الأدمن');
  assert.equal(tiles[0].action, openAdmin);
  assert.equal(tiles[0].emphasis, true);
  assert.deepEqual(makeTiles(null, true, privacy, support, {}, 'ar', openAdmin), []);
  assert.deepEqual(makeTiles({ uid:'user' }, false, privacy, support, {}, 'ar', openAdmin), []);
  assert.ok(source.includes('data-testid="settings-admin-support-row"'));
  assert.ok(source.includes('items={[privacyPolicyTile, technicalSupportTile]}'));
  assert.ok(source.includes('gridTemplateColumns:settingsTailTiles.length ? "repeat(2, minmax(0, 1fr))"'));
});

test('admin highlight overrides the shared iOS tile shadow with a restrained green glow', () => {
  const css = readFileSync(new URL('../src/styles/ios.css', import.meta.url), 'utf8');
  assert.match(css, /\.ios-interface \.ios-settings-tile\.settings-admin-tile\s*\{[^}]*--app-success-border[^}]*box-shadow:[^}]*0\.16[^}]*!important/s);
});
