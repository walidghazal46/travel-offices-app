import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

test('approved TrustedOffices identity is consistent without changing the Android application id', () => {
  const config = JSON.parse(readFileSync(new URL('../capacitor.config.json', import.meta.url)));
  assert.equal(config.appName, 'TrustedOffices');
  assert.equal(config.appId, 'com.travel.offices');
  const strings = readFileSync(new URL('../android/app/src/main/res/values/strings.xml', import.meta.url), 'utf8');
  assert.match(strings, /name="app_name">TrustedOffices</);
  const app = readFileSync(new URL('../src/App.jsx', import.meta.url), 'utf8');
  assert.ok(app.includes("import logo from './assets/trustoffices-brand.png'"));
  assert.ok(app.includes('قبل ما تسافر، اعرف هتسافر مع مين.'));
  assert.ok(!app.includes('مكاتب السفريات الموثوقة'));
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  assert.ok(html.includes('href="/trustoffices-icon.png"'));
  assert.ok(html.includes('<title>TrustedOffices'));
});

test('all live brand labels and email templates use the canonical TrustedOffices spelling', () => {
  for (const file of ['src/App.jsx', 'src/i18n/translations.js', 'src/constants/index.js', 'index.html', 'capacitor.config.json', 'android/app/src/main/res/values/strings.xml', 'public/about.html', 'public/privacy-policy.html', 'public/terms.html', 'public/contact.html', 'functions/index.js']) {
    const text = readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
    assert.ok(text.includes('TrustedOffices'), file);
    assert.doesNotMatch(text, /\bTrustOffices\b|WorkVisa|ورك فيزا|Trusted Travel Offices/, file);
  }
});

test('Android launcher icons exist at all density sizes with matching splash/adaptive references', () => {
  for (const [density, size] of Object.entries({ mdpi:48, hdpi:72, xhdpi:96, xxhdpi:144, xxxhdpi:192 })) {
    const png = readFileSync(new URL(`../android/app/src/main/res/mipmap-${density}/trustoffices_launcher.png`, import.meta.url));
    assert.equal(png.readUInt32BE(16), size);
    assert.equal(png.readUInt32BE(20), size);
  }
  const manifest = readFileSync(new URL('../android/app/src/main/AndroidManifest.xml', import.meta.url), 'utf8');
  assert.match(manifest, /android:icon="@mipmap\/trustoffices_launcher"/);
  for (const file of ['mipmap-anydpi-v26/trustoffices_launcher.xml', 'drawable/launch_splash.xml', 'drawable/splash_logo_inset.xml']) {
    assert.ok(readFileSync(new URL(`../android/app/src/main/res/${file}`, import.meta.url), 'utf8').includes('@drawable/trustoffices_icon'));
  }
});
