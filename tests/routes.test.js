import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizePathname, resolveRoute } from '../src/lib/routes.js';

test('normalizePathname trims trailing slashes and applies aliases', () => {
  assert.equal(normalizePathname('/'), '/');
  assert.equal(normalizePathname(''), '/');
  assert.equal(normalizePathname('/privacy/'), '/privacy-policy');
  assert.equal(normalizePathname('/refunds'), '/refund-policy');
  assert.equal(normalizePathname('/nope//'), '/nope');
});

test('resolveRoute maps legal pages with and without aliases', () => {
  assert.deepEqual(resolveRoute('/privacy-policy'), {
    type: 'legal',
    key: 'privacy',
    pathname: '/privacy-policy',
    redirect: false,
  });

  assert.deepEqual(resolveRoute('/privacy'), {
    type: 'legal',
    key: 'privacy',
    pathname: '/privacy-policy',
    redirect: true,
  });
});

test('resolveRoute treats another trailing slash as a canonical redirect', () => {
  assert.deepEqual(resolveRoute('/terms-of-service/'), {
    type: 'legal',
    key: 'terms',
    pathname: '/terms-of-service',
    redirect: true,
  });
});

test('resolveRoute returns home for the root path', () => {
  assert.deepEqual(resolveRoute('/'), {
    type: 'home',
    pathname: '/',
    redirect: false,
  });
});

test('resolveRoute returns notFound for unknown paths', () => {
  assert.deepEqual(resolveRoute('/this-page-does-not-exist'), {
    type: 'notFound',
    pathname: '/this-page-does-not-exist',
    redirect: false,
  });
});
