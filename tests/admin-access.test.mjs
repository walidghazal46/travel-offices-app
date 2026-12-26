import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import access from '../functions/adminAccess.js';

test('profile rules prevent self-assigned administrator roles', () => {
  const rules = readFileSync(new URL('../firestore.rules', import.meta.url), 'utf8');
  const users = rules.slice(rules.indexOf('match /users/{userId}'));
  assert.ok(users.includes("request.resource.data.get('role', 'user') == 'user'"));
  assert.ok(users.includes("!request.resource.data.diff(resource.data).affectedKeys().hasAny(['role'])"));
});

test('disabled administrator cannot regain backend privileges through a stored admin role', () => {
  for (const email of access.DISABLED_ADMIN_EMAILS) {
    assert.equal(access.isAllowedAdminAccount({ email, emailVerified:true, role:'admin' }), false);
    assert.equal(access.isAllowedAdminAccount({ email:email.toUpperCase(), emailVerified:true, role:'admin' }), false);
  }
});

test('email admin requires verified email and normal accounts are not admins', () => {
  assert.equal(access.isAllowedAdminAccount({ email:access.ADMIN_EMAILS[0], emailVerified:true }), true);
  assert.equal(access.isAllowedAdminAccount({ email:access.ADMIN_EMAILS[0], emailVerified:false }), false);
  assert.equal(access.isAllowedAdminAccount({ email:'user@example.com', emailVerified:true }), false);
  assert.equal(access.isAllowedAdminAccount(), false);
  assert.equal(access.isAllowedAdminAccount({ email:'delegate@example.com', emailVerified:true, role:'admin' }), true);
});

test('Firestore/Storage static admin allowlists exclude accounts disabled in the frontend', () => {
  const app = readFileSync(new URL('../src/App.jsx', import.meta.url), 'utf8');
  for (const email of access.DISABLED_ADMIN_EMAILS) assert.ok(app.includes(`"${email}"`));
  for (const file of ['firestore.rules', 'storage.rules']) {
    const rules = readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
    for (const email of access.DISABLED_ADMIN_EMAILS) assert.ok(!rules.includes(email), file);
    for (const email of access.ADMIN_EMAILS) assert.ok(rules.includes(email), file);
  }
  const backend = readFileSync(new URL('../functions/index.js', import.meta.url), 'utf8');
  assert.equal((backend.match(/if \(!isAllowedAdminAccount\(/g) || []).length, 2);
});
