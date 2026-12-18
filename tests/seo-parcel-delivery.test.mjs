import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import test from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import {
  DELIVERY_SERVICES,
  PARCEL_DELIVERY_PARTNERS,
  getCompactParcelDeliveryContent,
  getDeliveryFormContent,
  getParcelDeliveryContent,
} from '../app/_components/sections/parcel-delivery/parcelDelivery.content.js';
import { getBookingFormContent } from '../app/(site)/components/booking/bookingForm.i18n.js';

const ROOT = path.resolve(new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
const read = (rel) => readFile(path.join(ROOT, rel), 'utf8');

async function compileModule(relPath, mockRequire) {
  const require = createRequire(import.meta.url);
  const { transform } = require('next/dist/build/swc');
  const source = await read(relPath);
  const { code } = await transform(source, {
    filename: path.basename(relPath),
    jsc: {
      parser: { syntax: 'ecmascript', jsx: true },
      transform: { react: { runtime: 'classic' } },
    },
    module: { type: 'commonjs' },
  });
  const mod = { exports: {} };
  new Function('require', 'module', 'exports', 'React', code)(
    mockRequire,
    mod,
    mod.exports,
    React
  );
  return mod.exports;
}

test('parcel delivery content covers all 4 carriers, assets exist, and copy has zero long dashes', async () => {
  assert.deepEqual(DELIVERY_SERVICES, ['Omniva', 'DPD', 'SmartPosti', 'Latvijas Pasts']);
  assert.equal(PARCEL_DELIVERY_PARTNERS.length, 4);

  for (const partner of PARCEL_DELIVERY_PARTNERS) {
    const assetPath = path.join(ROOT, 'public', partner.src.replace(/^\//, ''));
    await access(assetPath);
    assert.ok(partner.alt.lv && !partner.alt.lv.includes('—'));
    assert.ok(partner.alt.ru && !partner.alt.ru.includes('—'));
  }

  for (const locale of ['lv', 'ru']) {
    const full = getParcelDeliveryContent(locale);
    const compact = getCompactParcelDeliveryContent(locale, 'iPhone 16 Pro');
    const form = getDeliveryFormContent(locale);

    assert.equal(full.steps.length, 3);
    assert.match(full.subtitle, /Omniva.*DPD.*SmartPosti.*Latvijas Past/);
    assert.match(compact.title, /iPhone 16 Pro/);
    assert.match(compact.text, /Omniva.*DPD.*SmartPosti.*Latvijas Pasts/);

    const serialized = JSON.stringify({ full, compact, form });
    assert.doesNotMatch(serialized, /—/, `no long dashes in ${locale} parcel delivery copy`);
  }
});

test('ParcelDelivery renders full and compact variants cleanly in LV and RU', async () => {
  const buttonCalls = [];
  const { default: ParcelDelivery } = await compileModule(
    'app/_components/sections/parcel-delivery/ParcelDelivery.jsx',
    (id) => {
      if (id === 'next/image') {
        return {
          __esModule: true,
          default: ({ src, alt, width, height }) =>
            React.createElement('img', { src, alt, width, height }),
        };
      }
      if (id.includes('ParcelDeliveryButton')) {
        return {
          __esModule: true,
          default: ({ children, initialValues }) => {
            buttonCalls.push(initialValues);
            return React.createElement('button', { type: 'button' }, children);
          },
        };
      }
      if (id.includes('parcelDelivery.content')) {
        return {
          getCompactParcelDeliveryContent,
          getParcelDeliveryContent,
          PARCEL_DELIVERY_PARTNERS,
        };
      }
      if (id.endsWith('.scss')) {
        return { __esModule: true, default: new Proxy({}, { get: (_, k) => String(k) }) };
      }
      throw new Error(`Unexpected import: ${id}`);
    }
  );

  const lvFull = renderToStaticMarkup(React.createElement(ParcelDelivery, { locale: 'lv' }));
  assert.match(lvFull, /data-parcel-delivery="full"/);
  assert.match(lvFull, /Nosūti ierīci ar pakomātu/);
  assert.match(lvFull, /saņem atpakaļ bez papildu maksas/);
  assert.match(lvFull, /Pieteikt ar piegādi/);
  assert.match(lvFull, /Omniva_logo\.svg/);
  assert.match(lvFull, /DPD_logo\.svg/);
  assert.match(lvFull, /SmartPosti_logo\.svg/);
  assert.match(lvFull, /Latvijas_Pasts\.svg/);

  const ruFull = renderToStaticMarkup(React.createElement(ParcelDelivery, { locale: 'ru' }));
  assert.match(ruFull, /Отправь устройство через пакомат/);
  assert.match(ruFull, /получи обратно бесплатно/);
  assert.match(ruFull, /Оставить заявку с доставкой/);

  const lvCompact = renderToStaticMarkup(
    React.createElement(ParcelDelivery, {
      locale: 'lv',
      variant: 'compact',
      deviceName: 'iPhone 17 Pro',
    })
  );
  assert.match(lvCompact, /data-parcel-delivery="compact"/);
  assert.match(lvCompact, /Nosūti iPhone 17 Pro ar pakomātu/);
  assert.deepEqual(buttonCalls.at(-1), { device: 'iPhone 17 Pro' });
});

test('ParcelDeliveryButton opens the delivery drawer with opener and optional context', async () => {
  const calls = [];
  const { default: ParcelDeliveryButton } = await compileModule(
    'app/_components/sections/parcel-delivery/ParcelDeliveryButton.jsx',
    (id) => {
      if (id.includes('UiDialogsProvider')) {
        return { useUiDialogs: () => ({ openDelivery: (...args) => calls.push(args) }) };
      }
      if (id.includes('Button')) {
        return { __esModule: true, default: () => null };
      }
      throw new Error(`Unexpected import: ${id}`);
    }
  );

  const opener = { id: 'delivery-trigger' };
  const plain = ParcelDeliveryButton({ children: 'Pieteikt ar piegādi' });
  plain.props.onClick({ currentTarget: opener });
  assert.deepEqual(calls.at(-1), [opener]);

  const withDevice = ParcelDeliveryButton({
    children: 'Pieteikt ar piegādi',
    initialValues: { device: 'Samsung Galaxy S25' },
  });
  withDevice.props.onClick({ currentTarget: opener });
  assert.deepEqual(calls.at(-1), [opener, { device: 'Samsung Galaxy S25' }]);
});

test('DeliveryForm validates delivery payload and renders matching /api/booking fields', async () => {
  const { validateDelivery } = await compileModule(
    'app/(site)/components/booking/deliveryValidation.js',
    (id) => {
      if (id.includes('parcelDelivery.content')) return { DELIVERY_SERVICES };
      throw new Error(`Unexpected import: ${id}`);
    }
  );

  const valid = {
    name: 'Anna',
    phone: '+371 20000000',
    device: 'iPhone 15 Pro',
    fault: 'Saplīsis ekrāns',
    location: 'domina',
    deliveryService: 'Omniva',
  };
  assert.deepEqual(validateDelivery(valid, { locationIds: ['domina', 'spice'] }), {});
  assert.deepEqual(
    Object.keys(validateDelivery({}, { locationIds: ['domina', 'spice'] })),
    ['name', 'phone', 'device', 'fault', 'location', 'deliveryService']
  );
  assert.equal(validateDelivery({ ...valid, phone: '123' }, { locationIds: ['domina'] }).phone, 'phoneInvalid');
  assert.equal(validateDelivery({ ...valid, deliveryService: 'Unknown' }, { locationIds: ['domina'] }).deliveryService, 'required');

  const { default: DeliveryForm } = await compileModule(
    'app/(site)/components/booking/DeliveryForm.jsx',
    (id) => {
      if (id === 'react') return React;
      if (id === 'next/link') {
        return { __esModule: true, default: ({ children, href }) => React.createElement('a', { href }, children) };
      }
      if (id.includes('Button')) {
        return { __esModule: true, default: ({ children, type, disabled }) => React.createElement('button', { type, disabled }, children) };
      }
      if (id.endsWith('.scss')) {
        return { __esModule: true, default: new Proxy({}, { get: (_, k) => String(k) }) };
      }
      if (id.endsWith('bookingForm.i18n')) return { getBookingFormContent };
      if (id.endsWith('deliveryValidation')) return { validateDelivery };
      if (id.includes('parcelDelivery.content')) return { DELIVERY_SERVICES, getDeliveryFormContent };
      throw new Error(`Unexpected import: ${id}`);
    }
  );

  const html = renderToStaticMarkup(
    React.createElement(DeliveryForm, {
      locale: 'lv',
      locations: [{ id: 'domina', label: 'T/C Domina Shopping', address: 'Ieriķu iela 3' }],
      initialValues: { device: 'iPhone 15 Pro' },
      serviceInteractions: true,
    })
  );

  assert.ok(html.includes('name="leadType" value="delivery"'));
  for (const field of ['website', 'name', 'phone', 'device', 'fault', 'location', 'deliveryService', 'returnParcel', 'comment']) {
    assert.ok(html.includes(`name="${field}"`), `missing field ${field}`);
  }
  for (const service of DELIVERY_SERVICES) {
    assert.ok(html.includes(`value="${service}"`), `missing carrier ${service}`);
  }
  for (const [, forId] of html.matchAll(/for="([^"]+)"/g)) {
    assert.ok(html.includes(`id="${forId}"`), `label target ${forId} missing`);
  }
  assert.ok(html.includes('iPhone 15 Pro'));
});

test('ParcelDelivery is wired across homepage, hubs, contacts, brand pages, model pages, and dialogs provider', async () => {
  const fullPages = [
    'app/(site)/HomePage.jsx',
    'app/(site)/(info)/kontakti/ContactsPage.jsx',
    'app/(site)/(catalog)/iphone-remonts/IphoneRepairPage.jsx',
    'app/(site)/(catalog)/telefonu-remonts/PhoneRepairPage.jsx',
    'app/(site)/(catalog)/datoru-remonts/ComputerRepairPage.jsx',
    'app/(site)/(catalog)/plansetdatoru-remonts/TabletRepairPage.jsx',
    'app/(site)/(catalog)/dyson-remonts/DysonRepairPage.jsx',
    'app/_components/page-sections/photo-repair/PhotoRepairPage.jsx',
    'app/(site)/(catalog)/telefonu-remonts/[brand]/PhoneBrandPage.jsx',
    'app/(site)/(catalog)/plansetdatoru-remonts/[brand]/TabletBrandPage.jsx',
    'app/(site)/(catalog)/datoru-remonts/[brand]/ComputerBrandPage.jsx',
  ];

  for (const rel of fullPages) {
    const src = await read(rel);
    assert.match(src, /parcel-delivery\/ParcelDelivery/, `${rel} imports ParcelDelivery`);
    assert.match(src, /<ParcelDelivery\b/, `${rel} renders ParcelDelivery`);
  }

  const compactModelPages = [
    'app/(site)/(catalog)/iphone-remonts/[device]/IphoneDevicePage.jsx',
    'app/_components/sections/device-detail/DeviceDetailPage.jsx',
  ];
  for (const rel of compactModelPages) {
    const src = await read(rel);
    assert.match(src, /variant="compact"/, `${rel} uses compact ParcelDelivery`);
    assert.match(src, /deviceName=/, `${rel} passes deviceName to ParcelDelivery`);
  }

  const provider = await read('app/(site)/ui/providers/UiDialogsProvider.jsx');
  assert.match(provider, /DeliveryPanel/);
  assert.match(provider, /\bopenDelivery\b/);
  assert.match(provider, /case 'delivery':/);
});
