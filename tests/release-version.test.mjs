import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

test('release version and visible app version agree while preserving application ID', () => {
  const gradle = readFileSync(new URL('../android/app/build.gradle', import.meta.url), 'utf8');
  const app = readFileSync(new URL('../src/App.jsx', import.meta.url), 'utf8');
  const version = gradle.match(/versionName "([^"]+)"/)[1];
  const code = Number(gradle.match(/versionCode (\d+)/)[1]);
  assert.equal(code, 50);
  assert.equal(version, '1.0.0.50');
  assert.equal(Number(version.split('.').at(-1)), code);
  assert.ok(app.includes(`v${version} — TrustedOffices`));
  assert.ok(gradle.includes('applicationId "com.travel.offices"'));
  const constants = readFileSync(new URL('../src/constants/index.js', import.meta.url), 'utf8');
  assert.ok(constants.includes(`APP_VERSION = '${version}'`));
});
