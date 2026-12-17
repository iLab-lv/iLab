import 'server-only';
import { revalidatePath, revalidateTag } from 'next/cache';

export const CACHE_TAGS = {
  DEVICES: 'devices',
  CATEGORIES: 'categories',
  SERVICES: 'services',
  PRICING: 'pricing',
  FAQ: 'faq',
  REVIEWS: 'reviews',
  SITE_SETTINGS: 'site-settings',
};

export function revalidateCatalog({ tags = [], includeSitemap = false } = {}) {
  for (const tag of new Set(tags.filter(Boolean))) {
    revalidateTag(tag);
  }

  revalidatePath('/', 'layout');
  revalidatePath('/ru', 'layout');

  if (includeSitemap) {
    revalidatePath('/sitemap.xml');
  }
}
