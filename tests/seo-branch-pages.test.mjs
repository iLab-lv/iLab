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

function compileSync(file, mocks = {}, cache = new Map()) {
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
      const rest = id.slice(2);
      const candidates = [rest, `app/${rest}`];
      const match = candidates.find((c) =>
        ['', '.js', '.jsx'].some((ext) => fs.existsSync(path.resolve(root, c + ext)))
      );
      return compileSync(match || rest, mocks, cache);
    }
    if (id.startsWith('@sections/')) return compileSync(`app/(site)/sections/${id.slice(10)}`, mocks, cache);
    if (id.startsWith('.')) {
      return compileSync(path.relative(root, path.resolve(path.dirname(resolved), id)), mocks, cache);
    }
    return require(id);
  }, mod, mod.exports, React);
  cache.set(normalized, mod.exports);
  return mod.exports;
}

const LinkStub = ({ href, children, ...rest }) => React.createElement('a', { href, ...rest }, children);

test('Domina Shopping and Spice Life LV/RU routes export ISR and use static SEO metadata without dynamic opt-outs', async () => {
  for (const [file, seoKey, locale] of [
    ['app/(site)/(info)/domina-shopping/page.jsx', 'branchDomina', 'lv'],
    ['app/(site-ru)/ru/(info)/domina-shopping/page.jsx', 'branchDomina', 'ru'],
    ['app/(site)/(info)/spice-life/page.jsx', 'branchSpice', 'lv'],
    ['app/(site-ru)/ru/(info)/spice-life/page.jsx', 'branchSpice', 'ru'],
  ]) {
    const source = await read(file);
    assert.match(source, /export const revalidate = 3600;/);
    assert.match(source, new RegExp(`getStaticPageSeo\\('${seoKey}'`));
    assert.match(source, /buildSeoMetadata/);
    assert.match(source, new RegExp(`const locale = '${locale}'`));
    assert.doesNotMatch(source, /\b(?:headers|cookies|noStore)\s*\(/);
  }
});

test('siteSchema and branch JSON-LD preserve #domina @id, ElectronicsStore + MobilePhoneRepair, geo, postalCode, ShoppingCenter, and AggregateRating', () => {
  const { LOCATIONS, COMPANY, HOURS } = compileSync('app/data/site.config.js');
  const { buildSiteSchemaGraph, buildBranchLocalBusinessLd } = compileSync('lib/seo/siteSchema.js');

  const graph = buildSiteSchemaGraph({ company: COMPANY, locations: LOCATIONS, hours: HOURS })['@graph'];
  const domina = graph.find((node) => node['@id'] === 'https://ilab.lv#domina');
  const spice = graph.find((node) => node['@id'] === 'https://ilab.lv#spice');

  assert.ok(domina);
  assert.deepEqual(domina['@type'], ['ElectronicsStore', 'MobilePhoneRepair']);
  assert.equal(domina.url, 'https://ilab.lv/domina-shopping');
  assert.equal(domina.image, 'https://ilab.lv/images/locations/ilab-domina-shopping-remonta-serviss-riga.webp');
  assert.equal(domina.address.postalCode, 'LV-1084');
  assert.equal(domina.geo.latitude, 56.96644);
  assert.equal(domina.geo.longitude, 24.16281);
  assert.equal(domina.containedInPlace['@type'], 'ShoppingCenter');
  assert.equal(domina.containedInPlace.name, 'T/C Domina Shopping');

  assert.ok(spice);
  assert.deepEqual(spice['@type'], ['ElectronicsStore', 'MobilePhoneRepair']);
  assert.equal(spice.url, 'https://ilab.lv/spice-life');
  assert.equal(spice.image, 'https://ilab.lv/images/locations/ilab-spice-home-remonta-serviss-riga.webp');
  assert.equal(spice.address.postalCode, 'LV-1046');
  assert.equal(spice.geo.latitude, 56.93125);
  assert.equal(spice.geo.longitude, 24.03929);
  assert.equal(spice.containedInPlace['@type'], 'ShoppingCenter');
  assert.equal(spice.containedInPlace.name, 'T/C Spice Life');

  const enrichedDomina = buildBranchLocalBusinessLd(LOCATIONS[0], {
    company: COMPANY,
    defaultHours: HOURS,
    urlOverride: '/ru/domina-shopping',
    reviewSummary: { rating: 4.9, count: 915 },
  });
  assert.equal(enrichedDomina['@id'], 'https://ilab.lv#domina');
  assert.equal(enrichedDomina.url, 'https://ilab.lv/ru/domina-shopping');
  assert.deepEqual(enrichedDomina.aggregateRating, {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    reviewCount: '915',
  });

  const enrichedSpice = buildBranchLocalBusinessLd(LOCATIONS[1], {
    company: COMPANY,
    defaultHours: HOURS,
    urlOverride: '/spice-life',
    reviewSummary: { rating: 5.0, count: 428 },
  });
  assert.equal(enrichedSpice['@id'], 'https://ilab.lv#spice');
  assert.equal(enrichedSpice.url, 'https://ilab.lv/spice-life');
  assert.deepEqual(enrichedSpice.aggregateRating, {
    '@type': 'AggregateRating',
    ratingValue: '5.0',
    reviewCount: '428',
  });
});

test('LanguageSwitcher and sitemap route keys include both /domina-shopping and /spice-life LV <-> RU', () => {
  const { INFO_PAGE_KEYS } = compileSync('lib/routes/sitemapRouteKeys.js');
  assert.ok(INFO_PAGE_KEYS.includes('domina-shopping'));
  assert.ok(INFO_PAGE_KEYS.includes('spice-life'));

  let currentPathname = '/domina-shopping';
  const mocks = {
    'next/navigation': { usePathname: () => currentPathname, useRouter: () => ({ push() {} }) },
    '../providers/UiDialogsProvider': { useUiDialogs: () => ({ serviceRedesign: true }) },
  };
  const LanguageSwitcher = compileSync('app/(site)/ui/controls/LanguageSwitcher.jsx', mocks).default;

  for (const [fromPath, expectedHref] of [
    ['/domina-shopping', '/ru/domina-shopping'],
    ['/ru/domina-shopping', '/domina-shopping'],
    ['/spice-life', '/ru/spice-life'],
    ['/ru/spice-life', '/spice-life'],
  ]) {
    currentPathname = fromPath;
    const html = renderToStaticMarkup(React.createElement(LanguageSwitcher));
    assert.ok(html.includes(`href="${expectedHref}"`), `${fromPath} should switch to ${expectedHref}`);
  }
});

test('HeroReviewsBadge filters to a single branch when locationKey is supplied', () => {
  const mocks = {
    '@/lib/reviews/getReviewsSummary': { getReviewsSummary: async () => ({}) },
  };
  const { ReviewsBadge } = compileSync('app/_components/sections/reviews/HeroReviewsBadge.jsx', mocks);
  const summary = {
    domina: { rating: 4.9, count: 915 },
    spice: { rating: 5.0, count: 428 },
  };
  const html = renderToStaticMarkup(
    React.createElement(ReviewsBadge, { locale: 'lv', locationKey: 'domina', reviewsSummary: summary })
  );
  assert.match(html, /4,9/);
  assert.match(html, /915 Google atsauksm/);
  assert.doesNotMatch(html, /5,0|428|1\s*343/);
});

test('Footer, FullLocations, QuickContacts, and ContactsPage link directly to /domina-shopping', () => {
  const { LOCATIONS } = compileSync('app/data/site.config.js');
  const footerMocks = {
    'next/link': { __esModule: true, default: LinkStub },
    '@/data/site.config': compileSync('app/data/site.config.js'),
  };
  const Footer = compileSync('app/(site)/ui/footer/Footer.jsx', footerMocks).default;
  const lvFooter = renderToStaticMarkup(
    React.createElement(Footer, { locale: 'lv', siteSettings: { locations: LOCATIONS, company: { name: 'iLab' } } })
  );
  const ruFooter = renderToStaticMarkup(
    React.createElement(Footer, { locale: 'ru', siteSettings: { locations: LOCATIONS, company: { name: 'iLab' } } })
  );
  assert.ok(lvFooter.includes('href="/domina-shopping"'));
  assert.ok(ruFooter.includes('href="/ru/domina-shopping"'));
  assert.ok(lvFooter.includes('href="/spice-life"'));
  assert.ok(ruFooter.includes('href="/ru/spice-life"'));

  const locContent = compileSync('app/_components/sections/full-locations/fullLocations.content.js');
  assert.match(locContent.getLocationPhoto('spice', 'lv').alt, /Spice Life/);
  assert.doesNotMatch(locContent.getLocationPhoto('spice', 'lv').alt, /Spice Home/);
  assert.match(locContent.getLocationPhoto('spice', 'ru').alt, /Spice Life/);
});

test('FullLocations single-branch mode reuses collapsed working hours without tabs or self-links', () => {
  const { LOCATIONS, HOURS } = compileSync('app/data/site.config.js');
  const mocks = {
    'next/link': { __esModule: true, default: LinkStub },
  };
  const FullLocations = compileSync('app/_components/sections/full-locations/FullLocations.jsx', mocks).default;
  const html = renderToStaticMarkup(
    React.createElement(FullLocations, {
      locale: 'lv',
      locations: [LOCATIONS[0]],
      defaultHours: HOURS,
      hideBranchLink: true,
    })
  );
  assert.match(html, /data-single-location="true"/);
  assert.doesNotMatch(html, /role="tablist"/);
  assert.match(html, /<details[^>]*><summary>/);
  assert.doesNotMatch(html, /data-branch-page-link/);
  assert.match(html, /ilab-domina-shopping-remonta-serviss-riga\.webp/);
});

test('BranchRigaMap renders full-width map with homepage-style pulsing active pin and navigates between branches', async () => {
  const { LOCATIONS, PIN_POSITIONS } = compileSync('app/data/site.config.js');
  const { getBranchContent } = compileSync('app/_components/sections/branch-page/branchPage.content.js');
  const mocks = {
    'next/link': { __esModule: true, default: LinkStub },
  };
  const BranchRigaMap = compileSync('app/_components/sections/branch-page/BranchRigaMap.jsx', mocks).default;
  const content = getBranchContent('domina', 'lv');
  const html = renderToStaticMarkup(
    React.createElement(BranchRigaMap, {
      activeBranchId: 'domina',
      locations: LOCATIONS,
      pinPositions: PIN_POSITIONS,
      contactsPath: content.contactsPath,
      locale: 'lv',
      copy: content.copy,
    })
  );
  assert.match(html, /map-riga-branches\.png/);
  assert.match(html, /data-branch-map-pin="domina"/);
  assert.match(html, /data-branch-map-pin="spice"/);
  assert.match(html, /data-active-pin="true"/);
  assert.match(html, /href="#branch-location"/);
  assert.match(html, /href="\/spice-life"/);
  assert.doesNotMatch(html, /google\.com\/maps/);
  assert.doesNotMatch(html, /Apmaksa|maksājumu karte|Apple Pay|Google Pay/i);

  const spiceContent = getBranchContent('spice', 'ru');
  const spiceMapHtml = renderToStaticMarkup(
    React.createElement(BranchRigaMap, {
      activeBranchId: 'spice',
      locations: LOCATIONS,
      pinPositions: PIN_POSITIONS,
      contactsPath: spiceContent.contactsPath,
      locale: 'ru',
      copy: spiceContent.copy,
    })
  );
  assert.match(spiceMapHtml, /data-branch-map="spice"/);
  assert.match(spiceMapHtml, /href="\/ru\/domina-shopping"/);
  assert.doesNotMatch(spiceMapHtml, /google\.com\/maps/);

  const scss = await read('app/_components/sections/branch-page/BranchPage.module.scss');
  assert.doesNotMatch(scss, /gradient|box-shadow|backdrop-filter/);
  assert.doesNotMatch(scss, /border-radius:\s*[^0\s][^;]*/);
});

test('Domina Shopping renders both Entrance C and C1 walkthrough videos with SEO attributes and VideoObject JSON-LD', async () => {
  const { LOCATIONS, PIN_POSITIONS, COMPANY, HOURS } = compileSync('app/data/site.config.js');
  const { getBranchContent } = compileSync('app/_components/sections/branch-page/branchPage.content.js');
  const mocks = {
    'next/link': { __esModule: true, default: LinkStub },
    '@/lib/faq/getFaqGroups': { getFaqGroups: async () => ({ items: [] }) },
    '@/lib/reviews/getReviewsSummary': { getReviewsSummary: async () => ({}) },
    '@/lib/siteSettings': { getSiteSettings: async () => ({}) },
  };
  const BranchRigaMap = compileSync('app/_components/sections/branch-page/BranchRigaMap.jsx', mocks).default;
  const { buildBranchPageJsonLd } = compileSync('app/_components/sections/branch-page/branchPage.server.js', mocks);

  const fs = require('node:fs');
  const dominaLv = getBranchContent('domina', 'lv');
  assert.equal(dominaLv.walkthroughVideos.length, 2);

  for (const clip of dominaLv.walkthroughVideos) {
    assert.ok(fs.existsSync(path.join(root, 'public', clip.src)), `Video asset must exist: ${clip.src}`);
  }

  const html = renderToStaticMarkup(
    React.createElement(BranchRigaMap, {
      activeBranchId: 'domina',
      locations: LOCATIONS,
      pinPositions: PIN_POSITIONS,
      contactsPath: dominaLv.contactsPath,
      locale: 'lv',
      copy: dominaLv.copy,
      entrances: dominaLv.entrances,
      walkthroughVideos: dominaLv.walkthroughVideos,
    })
  );

  assert.match(html, /data-branch-entrances/);
  assert.match(html, /data-entrance-code="C"/);
  assert.match(html, /data-entrance-code="C1"/);
  assert.match(html, /data-branch-walkthrough/);
  assert.match(html, /ilab-domina-shopping-ka-noklut-ieeja-c\.mp4/);
  assert.match(html, /ilab-domina-shopping-ka-noklut-ieeja-c1-stavvieta\.mp4/);
  assert.match(html, /title="Kā nokļūt līdz iLab T\/C Domina Shopping no C ieejas"/);
  assert.match(html, /aria-label="Video maršruts no T\/C Domina Shopping C ieejas/);
  assert.match(html, /preload="metadata"/);

  const spiceLv = getBranchContent('spice', 'lv');
  const spiceHtml = renderToStaticMarkup(
    React.createElement(BranchRigaMap, {
      activeBranchId: 'spice',
      locations: LOCATIONS,
      pinPositions: PIN_POSITIONS,
      contactsPath: spiceLv.contactsPath,
      locale: 'lv',
      copy: spiceLv.copy,
      entrances: spiceLv.entrances,
      walkthroughVideos: spiceLv.walkthroughVideos,
    })
  );
  assert.match(spiceHtml, /data-branch-entrances/);
  assert.match(spiceHtml, /data-entrance-code="B"/);
  assert.doesNotMatch(spiceHtml, /data-branch-walkthrough/);

  for (const file of [
    'app/_components/sections/branch-page/branchPage.content.js',
    'app/_components/sections/branch-page/BranchRigaMap.jsx',
    'scripts/importBranchFaqToFirestore.cjs',
  ]) {
    assert.doesNotMatch(await read(file), /—/, `${file} must not use em-dashes in copy`);
  }

  const jsonLd = buildBranchPageJsonLd({
    branchContent: dominaLv,
    location: LOCATIONS[0],
    siteSettings: { company: COMPANY, hours: HOURS },
    reviewsSummary: { domina: { rating: 4.9, count: 915 } },
    breadcrumbs: [{ label: 'Sākums', href: '/' }],
    faqItems: [],
  });
  const videos = jsonLd['@graph'].filter((node) => node['@type'] === 'VideoObject');
  assert.equal(videos.length, 2);
  assert.equal(videos[0].contentUrl, 'https://ilab.lv/videos/locations/ilab-domina-shopping-ka-noklut-ieeja-c.mp4');
  assert.equal(videos[1].contentUrl, 'https://ilab.lv/videos/locations/ilab-domina-shopping-ka-noklut-ieeja-c1-stavvieta.mp4');
});
