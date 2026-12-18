import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import test from 'node:test';

const require = createRequire(import.meta.url);
const { transformSync } = require('next/dist/build/swc');
const root = fileURLToPath(new URL('../', import.meta.url));
const read = (file) => readFile(path.join(root, file), 'utf8');

function compileSync(file, mocks, cache = new Map()) {
  const normalized = path.resolve(root, file);
  if (cache.has(normalized)) return cache.get(normalized);
  const fs = require('node:fs');
  const resolved = fs.existsSync(normalized)
    ? normalized
    : fs.existsSync(`${normalized}.js`)
      ? `${normalized}.js`
      : `${normalized}.jsx`;
  const source = fs.readFileSync(resolved, 'utf8');
  const { code } = transformSync(source, {
    filename: path.basename(resolved),
    jsc: { parser: { syntax: 'ecmascript', jsx: true }, transform: { react: { runtime: 'classic' } } },
    module: { type: 'commonjs' },
  });
  const mod = { exports: {} };
  cache.set(normalized, mod.exports);
  new Function('require', 'module', 'exports', 'React', code)((id) => {
    if (id === 'react') return React;
    if (mocks[id]) return mocks[id];
    if (id.endsWith('.scss')) return { __esModule: true, default: new Proxy({}, { get: (_, key) => key }) };
    if (id.startsWith('@/')) {
      return compileSync(id.slice(2), mocks, cache);
    }
    if (id.startsWith('.')) {
      return compileSync(path.relative(root, path.resolve(path.dirname(resolved), id)), mocks, cache);
    }
    throw new Error(`Unexpected dependency in ${file}: ${id}`);
  }, mod, mod.exports, React);
  cache.set(normalized, mod.exports);
  return mod.exports;
}

const LinkStub = ({ href, children, ...rest }) => React.createElement('a', { href, ...rest }, children);

test('DesktopNav renders all primary navigation links live and non-inert on SSR', () => {
  let currentPathname = '/';
  let currentLocale = 'lv';
  const mocks = {
    'next/link': { __esModule: true, default: LinkStub },
    'next/navigation': { usePathname: () => currentPathname },
    '../providers/UiDialogsProvider': {
      useUiDialogs: () => ({ serviceRedesign: true, locale: currentLocale }),
    },
  };
  const navHelpers = compileSync('app/(site)/ui/navbar/navigation.helpers.js', mocks);
  const DesktopNav = compileSync('app/(site)/ui/navbar/DesktopNav.jsx', mocks).default;

  for (const [locale, pathname, expectedHrefs] of [
    ['lv', '/', ['/iphone-remonts', '/telefonu-remonts', '/plansetdatoru-remonts', '/datoru-remonts', '/dyson-remonts']],
    ['ru', '/ru', ['/ru/remont-iphone', '/ru/remont-telefonov', '/ru/remont-planshetov', '/ru/remont-noutbukov', '/ru/remont-dyson']],
  ]) {
    currentLocale = locale;
    currentPathname = pathname;
    const items = navHelpers.buildNavigation(locale);
    const html = renderToStaticMarkup(React.createElement(DesktopNav, { items, adaptive: true }));

    for (const href of expectedHrefs) {
      assert.ok(html.includes(`href="${href}"`), `${locale} SSR nav must include ${href}`);
    }
    assert.doesNotMatch(html, /data-priority-hidden="true"/, `${locale} SSR nav must not hide primary items`);
    assert.doesNotMatch(html, /\binert=""|\binert\b/, `${locale} SSR nav must not mark primary items inert`);
    assert.doesNotMatch(html, /tabindex="-1"/, `${locale} SSR nav must not set tabindex=-1 on primary items`);
  }
});

test('LanguageSwitcher renders crawlable <a href> links with hreflang across LV and RU routes on SSR', () => {
  let currentPathname = '/';
  const mocks = {
    'next/navigation': { usePathname: () => currentPathname, useRouter: () => ({ push() {} }) },
    '../providers/UiDialogsProvider': { useUiDialogs: () => ({ serviceRedesign: true }) },
  };
  const LanguageSwitcher = compileSync('app/(site)/ui/controls/LanguageSwitcher.jsx', mocks).default;

  const pairs = [
    ['/', '/ru', 'ru', 'RU'],
    ['/index', '/ru', 'ru', 'RU'],
    ['/ru', '/', 'lv', 'LV'],
    ['/ru/index', '/', 'lv', 'LV'],
    ['/iphone-remonts', '/ru/remont-iphone', 'ru', 'RU'],
    ['/ru/remont-iphone', '/iphone-remonts', 'lv', 'LV'],
    ['/iphone-remonts/ekrana-maina', '/ru/remont-iphone/zamena-ekrana', 'ru', 'RU'],
    ['/ru/remont-iphone/zamena-ekrana', '/iphone-remonts/ekrana-maina', 'lv', 'LV'],
    ['/cenas', '/ru/ceny', 'ru', 'RU'],
    ['/datoru-remonts/macbook', '/ru/remont-noutbukov/macbook', 'ru', 'RU'],
    ['/telefonu-remonts/samsung/galaxy-s25', '/ru/remont-telefonov/samsung/galaxy-s25', 'ru', 'RU'],
  ];

  for (const [pathname, expectedHref, expectedLang, expectedLabel] of pairs) {
    currentPathname = pathname;
    const html = renderToStaticMarkup(React.createElement(LanguageSwitcher));
    assert.match(html, /^<a\b/, `${pathname} switcher must render an <a> element`);
    assert.doesNotMatch(html, /<button\b/, `${pathname} switcher must not render a <button>`);
    assert.ok(html.includes(`href="${expectedHref}"`), `${pathname} must link to ${expectedHref} (got: ${html})`);
    assert.ok(html.includes(`hrefLang="${expectedLang}"`) || html.includes(`hreflang="${expectedLang}"`), `${pathname} must include hreflang="${expectedLang}"`);
    assert.ok(html.includes(`>${expectedLabel}</a>`), `${pathname} must display ${expectedLabel}`);
  }
});

test('LanguageSwitcher link styling retains NavBar parity', async () => {
  const [navScss, langScss] = await Promise.all([
    read('app/(site)/ui/navbar/NavBar.module.scss'),
    read('app/(site)/ui/controls/LanguageSwitcher.module.scss'),
  ]);
  assert.match(langScss, /text-decoration:\s*none;/);
  assert.equal((navScss.match(/\.language\s*:global\(a\)/g) || []).length, 4);
});
