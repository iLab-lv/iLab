// lib/content/catalogDevices.js

import 'server-only';

import { unstable_cache } from 'next/cache';
import { db } from '@/lib/firebaseAdmin';
import { resolveServicePriceItems } from '@/lib/pricing/resolveServicePricing';
import { serializeForClient } from '@/lib/utils/serializeForClient';

const DEFAULT_CURRENCY = 'EUR';

function normalizeString(value = '') {
  return String(value || '').trim();
}

export function normalizeSlug(value = '') {
  return decodeURIComponent(String(value || '')).trim();
}

export { pickLocalizedField } from '@/lib/pricing/resolveServicePricing';

function normalizeDevice(doc) {
  if (!doc?.exists) {
    return null;
  }

  return serializeForClient({
    id: doc.id,
    ...doc.data(),
  });
}

async function getDeviceBySlugUncached(slug, categoryKey = '', brandKey = '') {
  const safeSlug = normalizeSlug(slug);

  if (!safeSlug) {
    return null;
  }

  let query = db.collection('devices').where('slug', '==', safeSlug);

  if (categoryKey) {
    query = query.where('categoryKey', '==', categoryKey);
  }

  if (brandKey) {
    query = query.where('brandKey', '==', brandKey);
  }

  const snap = await query.limit(1).get();

  if (snap.empty) {
    return null;
  }

  return normalizeDevice(snap.docs[0]);
}

const getDeviceBySlugCached = unstable_cache(
  getDeviceBySlugUncached,
  ['catalog-devices:by-slug'],
  { revalidate: 3600, tags: ['devices'] }
);

export async function getDeviceBySlug(
  slug,
  {
    categoryKey = '',
    brandKey = '',
  } = {}
) {
  return getDeviceBySlugCached(slug, categoryKey, brandKey);
}

async function getServicesByCategoryUncached(categoryKey) {
  if (!categoryKey) {
    return [];
  }

  const snap = await db
    .collection('services')
    .where('categoryId', '==', categoryKey)
    .get();

  return snap.docs
    .map((doc) =>
      serializeForClient({
        ...doc.data(),
        id: doc.id,
      })
    )
    .filter((service) => service?.isActive !== false);
}

export const getServicesByCategory = unstable_cache(
  getServicesByCategoryUncached,
  ['catalog-devices:services-by-category'],
  { revalidate: 3600, tags: ['services'] }
);

async function getServicePricingByModelUncached(modelId) {
  const safeModelId = normalizeString(modelId);

  if (!safeModelId) {
    return [];
  }

  const snap = await db
    .collection('servicePricing')
    .where('modelId', '==', safeModelId)
    .get();

  return snap.docs
    .map((doc) =>
      serializeForClient({
        ...doc.data(),
        id: doc.id,
      })
    )
    .filter((row) => row?.isActive !== false);
}

export const getServicePricingByModel = unstable_cache(
  getServicePricingByModelUncached,
  ['catalog-devices:pricing-by-model'],
  { revalidate: 3600, tags: ['pricing'] }
);

export async function buildPriceListItems(
  modelId,
  {
    categoryKey,
    model = null,
    locale = 'lv',
    currency = DEFAULT_CURRENCY,
  } = {}
) {
  if (!modelId || !categoryKey) {
    return {
      items: [],
      currency,
    };
  }

  const [services, pricingRows] = await Promise.all([
    getServicesByCategory(categoryKey),
    getServicePricingByModel(modelId),
  ]);

  return {
    items: resolveServicePriceItems(services, pricingRows, { model, locale }),
    currency,
  };
}

export function buildServiceOffersFromPriceItems({
  priceItems = [],
  currency = DEFAULT_CURRENCY,
  modelPath,
  deviceName,
} = {}) {
  if (!Array.isArray(priceItems) || priceItems.length === 0 || !modelPath) {
    return [];
  }

  return priceItems.map((item) => {
    const numericPrice =
      typeof item.price === 'number' && Number.isFinite(item.price)
        ? item.price
        : undefined;

    return {
      '@type': 'Offer',
      name: item.title,
      ...(numericPrice !== undefined
        ? {
            price: numericPrice,
            priceCurrency: currency,
          }
        : {}),
      url: `${modelPath}#cenas`,
      itemOffered: {
        '@type': 'Service',
        name: deviceName ? `${deviceName} - ${item.title}` : item.title,
        serviceType: item.title,
      },
      availability: 'https://schema.org/InStock',
    };
  });
}
