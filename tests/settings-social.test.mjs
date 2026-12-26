import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { transformWithOxc } from 'vite';
import { themes } from '../src/theme.js';

const source = readFileSync(new URL('../src/components/SettingsSocialRow.jsx', import.meta.url), 'utf8');
const { code } = await transformWithOxc(source.replace("import React from 'react';", '').replace('export default function', 'function').replaceAll('export function', 'function'), 'SettingsSocialRow.jsx', { jsx:{ runtime:'classic' } });
const { SettingsSocialRow, SettingsSplitTile, pairSettingsTiles } = new Function('React', `${code}; return { SettingsSocialRow, SettingsSplitTile, pairSettingsTiles };`)(React);
const props = {
  theme:themes.light, tileStyle:{ minHeight:100 }, isAr:true,
  linkedinUrl:'https://linkedin.com/company/example', youtubeUrl:'https://youtube.com/@example',
};

test('guest sees one shared social tile with two independent links and no logout', () => {
  const html = renderToStaticMarkup(React.createElement(SettingsSocialRow, { ...props, isSignedIn:false }));
  assert.equal((html.match(/<a /g) || []).length, 2);
  assert.equal((html.match(/class="ios-settings-tile"/g) || []).length, 1);
  assert.ok(html.includes(props.linkedinUrl));
  assert.ok(html.includes(props.youtubeUrl));
  assert.ok(!html.includes('<button'));
  assert.ok(!html.includes('تسجيل الخروج'));
});

test('signed-in user sees logout beside the shared social tile and retains confirmation action', () => {
  let confirmationOpened = false;
  const tree = SettingsSocialRow({ ...props, isSignedIn:true, onSignOut:() => { confirmationOpened = true; } });
  assert.equal(tree.props.style.gridTemplateColumns, 'repeat(2, minmax(0, 1fr))');
  const button = React.Children.toArray(tree.props.children).find(child => child.type === 'button');
  assert.ok(button);
  button.props.onClick();
  assert.equal(confirmationOpened, true);
  const html = renderToStaticMarkup(tree);
  assert.equal((html.match(/class="ios-settings-tile"/g) || []).length, 2);
  assert.ok(html.includes('تسجيل الخروج'));
});

test('English and dark mode retain both link labels', () => {
  const html = renderToStaticMarkup(React.createElement(SettingsSocialRow, { ...props, theme:themes.dark, isAr:false, isSignedIn:true }));
  for (const label of ['LinkedIn', 'YouTube', 'Sign Out']) assert.ok(html.includes(label));
});

test('privacy/support share social tile dimensions and retain separate actions', () => {
  let privacyOpened = false;
  const tree = SettingsSplitTile({ theme:themes.light, tileStyle:props.tileStyle, label:'Privacy and support', items:[
    { label:'Privacy', icon:'lock', iconBg:themes.light.infoSoft, action:() => { privacyOpened = true; } },
    { label:'Support', icon:'mail', iconBg:themes.light.infoSoft, href:'mailto:support@example.com' },
  ] });
  assert.equal(tree.props.className, 'ios-settings-tile');
  assert.equal(tree.props.style.minHeight, props.tileStyle.minHeight);
  const controls = React.Children.toArray(tree.props.children);
  assert.equal(controls[0].type, 'button');
  controls[0].props.onClick();
  assert.equal(privacyOpened, true);
  assert.equal(controls[1].type, 'a');
  assert.equal(controls[1].props.href, 'mailto:support@example.com');
  assert.equal(controls[0].props.style.minHeight, controls[1].props.style.minHeight);
});

test('upper settings tiles are paired without losing order or duplicating actions', () => {
  const items = Array.from({ length:7 }, (_, index) => ({ label:`Action ${index}`, action:() => index }));
  const pairs = pairSettingsTiles(items);
  assert.deepEqual(pairs.map(pair => pair.length), [2, 2, 2, 1]);
  assert.deepEqual(pairs.flat(), items);
  assert.equal(pairs[2][1].action(), 5);
  assert.deepEqual(pairSettingsTiles([]), []);
  const app = readFileSync(new URL('../src/App.jsx', import.meta.url), 'utf8');
  assert.ok(app.includes('pairSettingsTiles([...accountTiles, ...settingsActionTiles])'));
});

test('paired notification tile retains its badge and accessible unread count', () => {
  const render = badge => renderToStaticMarkup(React.createElement(SettingsSplitTile, {
    theme:themes.light, tileStyle:props.tileStyle, label:'Notifications and rewards', items:[
      { label:'Notifications', icon:'bell', badge, iconBg:themes.light.warningSoft, action:() => {} },
      { label:'Rewards', icon:'gift', iconBg:themes.light.accentSoft, action:() => {} },
    ],
  }));
  assert.ok(render(6).includes('aria-label="Notifications (6)"'));
  assert.ok(render(12).includes('9+'));
  assert.ok(!render(0).includes('Notifications (0)'));
});
