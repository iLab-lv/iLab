import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = (file) => readFile(path.join(root, file), 'utf8');

async function collectFiles(dir, matcher, out = []) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await collectFiles(full, matcher, out);
    } else if (matcher(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

test('Vercel functions are pinned to EU Stockholm (arn1)', async () => {
  const config = JSON.parse(await read('vercel.json'));
  assert.deepEqual(config.regions, ['arn1']);
});

test('LV and RU public root layouts render static html lang without headers() and enable ISR', async () => {
  const [lvLayout, ruLayout, rootDoc] = await Promise.all([
    read('app/(site)/layout.jsx'),
    read('app/(site-ru)/layout.jsx'),
    read('app/_components/layout/RootDocument.jsx'),
  ]);

  assert.doesNotMatch(lvLayout, /next\/headers|headers\(/);
  assert.doesNotMatch(ruLayout, /next\/headers|headers\(/);
  assert.doesNotMatch(rootDoc, /next\/headers|headers\(/);
  assert.match(lvLayout, /export const revalidate = 3600;/);
  assert.match(ruLayout, /export const revalidate = 3600;/);
  assert.match(lvLayout, /locale="lv"/);
  assert.match(ruLayout, /locale="ru"/);
  assert.match(rootDoc, /<html lang=\{locale\}/);
});

test('public Service routes contain no dynamic opt-outs (headers, cookies, revalidate=0, server searchParams)', async () => {
  const files = [
    ...(await collectFiles(path.join(root, 'app/(site)'), (n) => n === 'page.jsx' || n === 'layout.jsx')),
    ...(await collectFiles(path.join(root, 'app/(site-ru)'), (n) => n === 'page.jsx' || n === 'layout.jsx')),
  ];

  assert.ok(files.length > 40, 'expected public LV and RU route files');

  for (const file of files) {
    const source = await readFile(file, 'utf8');
    const rel = path.relative(root, file);
    assert.doesNotMatch(source, /\b(?:headers|cookies|noStore)\s*\(/, `${rel} must not call dynamic request APIs`);
    assert.doesNotMatch(source, /export\s+const\s+dynamic\s*=\s*['"]force-dynamic['"]/, `${rel} must not force dynamic rendering`);
    assert.doesNotMatch(source, /export\s+const\s+revalidate\s*=\s*0\b/, `${rel} must not disable ISR with revalidate = 0`);
    assert.doesNotMatch(source, /export\s+default\s+async\s+function\s+Page\s*\(\s*\{\s*searchParams/, `${rel} must not read server searchParams`);
  }
});

test('admin mutation routes and reviews cron trigger on-demand cache revalidation', async () => {
  const mutationRoutes = [
    'app/api/admin/pricelist/route.js',
    'app/api/admin/devices/route.js',
    'app/api/admin/categories/route.js',
    'app/api/admin/services/route.js',
    'app/api/faq/route.js',
    'app/api/reviews/cron/route.js',
  ];

  for (const route of mutationRoutes) {
    const source = await read(route);
    assert.match(source, /revalidateCatalog\(/, `${route} must call revalidateCatalog on mutation`);
  }
});
