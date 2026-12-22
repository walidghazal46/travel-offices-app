import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const source = readFileSync(new URL('../src/components/studyAbroad/StudyAbroadDirectory.jsx', import.meta.url), 'utf8');

test('removed study banner is neither a fallback nor restored from Firebase', () => {
  assert.ok(source.includes('const STUDY_INLINE_AD_FALLBACK_IMAGE_URL = "";'));
  const start = source.indexOf('const imageUrl = String(nextAd?.imageUrl');
  const end = source.indexOf('if (hasRemoteImage)', start);
  const check = new Function('nextAd', `${source.slice(start, end)}; return hasRemoteImage;`);
  const path = 'https://firebasestorage.googleapis.com/v0/b/example/o/' + encodeURIComponent('studyads/ChatGPT Image Apr 28, 2026, 10_52_43 AM.png');
  assert.equal(check({ imageUrl: path + '?alt=media&token=old' }), false);
  assert.equal(check({ imageUrl: path + '?alt=media&token=new' }), false);
  assert.equal(check({ imageUrl: '' }), false);
  assert.equal(check({ imageUrl: 'https://example.com/new-ad.png' }), true);
});
