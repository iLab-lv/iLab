import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import vm from 'node:vm';

const require = createRequire(import.meta.url);
const { NextRequest, NextResponse } = require('next/server');
const { unstable_doesMiddlewareMatch } = require('next/experimental/testing/server');
const source = readFileSync(new URL('../middleware.js', import.meta.url), 'utf8')
  .replace(/import .*?;\s*/, '').replaceAll('export ', '');
const loadMiddleware = mode => vm.runInNewContext(`${source}; ({ middleware, config })`, {
  NextResponse, Headers, process: { env: { NODE_ENV: mode } },
});
const { middleware, config } = loadMiddleware('development');
const request = (path, host = 'ilab.lv') => new NextRequest(`http://localhost:3000${path}`, { headers: { host } });

test('local development selects each version and retains campaign parameters and presentation headers', () => {
  for (const [version, route] of [['1', '/ads'], ['2', '/adsV2'], ['3', '/adsV3']]) {
    for (const host of ['localhost:3000', '127.0.0.1:3000', '[::1]:3000']) {
      const path = `/?ads=${version}&motion=off&lang=ru&gclid=test&utm_source=google`;
      const response = middleware(request(path, host));
      const destination = new URL(response.headers.get('x-middleware-rewrite'));
      assert.equal(destination.pathname, route);
      assert.equal(destination.search, new URL(path, 'http://localhost').search);
      assert.equal(response.headers.get('x-middleware-request-x-ilab-advertising'), '1');
      assert.equal(response.headers.get('x-middleware-request-x-pathname'), new URL(path, 'http://localhost').pathname);
      assert.equal(response.headers.get('x-middleware-request-x-ilab-motion-off'), '1');
    }
  }
});

test('Riga always uses the production route in every environment, regardless of preview values', () => {
  for (const mode of ['development', 'production', 'test']) {
    const { middleware } = loadMiddleware(mode);
    for (const value of ['', '1', '2', '3', '4', '__proto__', '/adsV2']) {
      const path = `/?ads=${encodeURIComponent(value)}&gclid=test`;
      const response = middleware(request(path, 'riga.ilab.lv'));
      const destination = new URL(response.headers.get('x-middleware-rewrite'));
      assert.equal(destination.pathname, '/adsV3');
      assert.equal(destination.search, new URL(path, 'http://localhost').search);
      assert.equal(response.headers.get('x-middleware-request-x-ilab-advertising'), '1');
    }
  }
});

test('preview selection is disabled outside local development and rejects unsupported values', () => {
  for (const mode of ['development', 'production', 'test']) {
    const { middleware } = loadMiddleware(mode);
    for (const host of ['localhost:3000', '127.0.0.1:3000', '[::1]:3000', 'ilab.lv', 'preview.vercel.app', 'localhost.example.com', '192.168.1.2']) {
      for (const value of ['', '0', '4', '__proto__', 'constructor', '/ads', '01', '1x', '1', '2', '3']) {
        const allowed = mode === 'development' && ['localhost:3000', '127.0.0.1:3000', '[::1]:3000'].includes(host) && ['1', '2', '3'].includes(value);
        if (allowed) continue;
        const response = middleware(request(`/?ads=${encodeURIComponent(value)}`, host));
        assert.equal(response.headers.get('x-middleware-next'), '1', `${mode}:${host}:${value}`);
        assert.equal(response.headers.get('x-middleware-request-x-ilab-advertising'), '0');
        for (const version of ['ads', 'adsV2', 'adsV3']) assert.equal(middleware(request(`/${version}?ads=${encodeURIComponent(value)}`, host)).status, 404);
      }
    }
  }
});

test('all advertising versions and nested routes are inaccessible on the main domain', () => {
  for (const version of ['ads', 'adsV2', 'adsV3']) {
    for (const suffix of ['', '/', '/nested']) assert.equal(middleware(request(`/${version}${suffix}`)).status, 404);
  }
  for (const path of ['/', '/iphone-remonts', '/adsV30', '/images/hero.webp', '/_next/static/app.js']) {
    const response = middleware(request(path));
    assert.equal(response.headers.get('x-middleware-next'), '1', path);
    assert.equal(response.headers.get('x-middleware-request-x-ilab-advertising'), '0');
  }
});

test('advertising robots rewrite precedes asset handling while ordinary robots remain unchanged', () => {
  for (const [path, host] of [['/robots.txt', 'riga.ilab.lv'], ...['1', '2', '3'].map(value => [`/robots.txt?ads=${value}`, 'localhost:3000'])]) {
    assert.equal(new URL(middleware(request(path, host)).headers.get('x-middleware-rewrite')).pathname, '/ads-robots.txt');
  }
  assert.equal(middleware(request('/robots.txt')).headers.get('x-middleware-next'), '1');
  for (const value of ['1', '2', '3']) {
    assert.equal(loadMiddleware('production').middleware(request(`/robots.txt?ads=${value}`)).headers.get('x-middleware-next'), '1');
  }
});

test('shop, API and sitemap bypass middleware, including shop asset and admin paths', () => {
  for (const path of ['/shop', '/shop/admin', '/shop/_next/app.js', '/shop/style.css', '/api/booking', '/sitemap.xml', '/favicon.ico']) {
    assert.equal(unstable_doesMiddlewareMatch({ config, url: `http://localhost${path}` }), false, path);
  }
  for (const path of ['/', '/adsV3', '/robots.txt', '/iphone-remonts', '/shopping']) {
    assert.equal(unstable_doesMiddlewareMatch({ config, url: `http://localhost${path}` }), true, path);
  }
});
