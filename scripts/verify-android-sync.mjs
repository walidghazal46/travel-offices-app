import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

function files(directory, prefix = '') {
  return readdirSync(directory, { withFileTypes:true }).flatMap(entry => {
    const relative = path.join(prefix, entry.name);
    return entry.isDirectory() ? files(path.join(directory, entry.name), relative) : [relative];
  });
}

const builtFiles = files('dist');
for (const relative of builtFiles) {
  const built = readFileSync(path.join('dist', relative));
  const packaged = readFileSync(path.join('android/app/src/main/assets/public', relative));
  assert.ok(built.equals(packaged), `Android asset is stale: ${relative}`);
}
const config = JSON.parse(readFileSync('capacitor.config.json', 'utf8'));
const native = JSON.parse(readFileSync('android/app/src/main/assets/capacitor.config.json', 'utf8'));
assert.equal(native.appId, config.appId);
assert.equal(native.appName, config.appName);
const gradle = readFileSync('android/app/build.gradle', 'utf8');
assert.ok(gradle.includes('versionCode 48'));
assert.ok(gradle.includes('versionName "1.0.0.48"'));
console.log(`Verified ${builtFiles.length} synchronized Android web assets and Capacitor identity; native version 1.0.0.48 (48).`);
