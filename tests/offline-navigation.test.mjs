import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const scope = 'https://example.test/';
const exercise = 'maths/dpp/index.html?ch=gst&sec=mcq';

function setup(entries = {}, online = false) {
  const handlers = {};
  const cache = {
    async match(request, options = {}) {
      const url = new URL(request.url ?? request, scope);
      for (const [key, body] of Object.entries(entries)) {
        const saved = new URL(key, scope);
        if (saved.href === url.href || (options.ignoreSearch && saved.pathname === url.pathname)) {
          return new Response(body);
        }
      }
    }
  };
  runInNewContext(readFileSync(new URL('../sw.js', import.meta.url), 'utf8'), {
    self: {
      location: new URL('sw.js', scope),
      registration: { scope },
      addEventListener(type, fn) { handlers[type] = fn; }
    },
    caches: { open: async () => cache, match: cache.match },
    fetch: async () => {
      if (online) return new Response('live exercise');
      throw new Error('offline');
    },
    setTimeout() {}, URL, Response
  });
  return path => {
    let response;
    handlers.fetch({
      request: { url: new URL(path, scope).href, method: 'GET', mode: 'navigate' },
      respondWith(value) { response = value; }
    });
    return response;
  };
}

test('an uncached exercise gets the offline page with a link out of the iframe', async () => {
  const navigate = setup({ 'index.html': 'portal' });
  const response = await navigate(exercise);
  assert.equal(response.status, 503);
  const body = await response.text();
  assert.match(body, /You are offline/);
  assert.ok(body.includes('href="' + scope + '"'));
  assert.match(body, /target="_top"/);
});

test('a nested directory does not fall back to the portal', async () => {
  const navigate = setup({ 'index.html': 'portal' });
  assert.equal((await navigate('maths/')).status, 503);
});

test('the home route can still use the cached index', async () => {
  const navigate = setup({ 'index.html': 'portal' });
  assert.equal(await (await navigate('/?source=app')).text(), 'portal');
});

test('a cached exercise engine works across chapter queries', async () => {
  const navigate = setup({ 'index.html': 'portal', [exercise]: 'engine' });
  assert.equal(await (await navigate('maths/dpp/index.html?ch=banking&sec=long')).text(), 'engine');
});

test('a live response wins over the cached engine', async () => {
  const navigate = setup({ [exercise]: 'engine' }, true);
  assert.equal(await (await navigate(exercise)).text(), 'live exercise');
});
