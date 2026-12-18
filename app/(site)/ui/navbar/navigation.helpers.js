import { buildCategoryHref } from '@/lib/routes/routeI18n';
import { NAVIGATION_CONFIG } from './navigation.config';

export function normalizePathname(pathname = '/') {
  if (!pathname || pathname === '/') return '/';
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/index') return '/';
  if (clean === '/ru/index') return '/ru';
  return clean;
}

export function getNavLocaleFromPathname(pathname = '/') {
  const normalized = normalizePathname(pathname);
  return normalized === '/ru' || normalized.startsWith('/ru/') ? 'ru' : 'lv';
}

function pickLocalizedLabel(label, locale = 'lv') {
  if (!label) return '';
  return label[locale] || label.lv || '';
}

function resolveNavHref(route, locale = 'lv') {
  if (!route) return '/';

  if (route.type === 'category') {
    return buildCategoryHref(locale, route.categoryKey);
  }

  if (route.type === 'brand') {
    return `${buildCategoryHref(locale, route.categoryKey)}/${route.brandKey}`;
  }

  if (route.type === 'custom' && route.href) {
    return typeof route.href === 'string'
      ? route.href
      : route.href[locale] || route.href.lv || '/';
  }

  return '/';
}

function buildNavItem(item, locale = 'lv') {
  return {
    key: item.key,
    menuOnly: Boolean(item.menuOnly),
    label: pickLocalizedLabel(item.label, locale),
    href: resolveNavHref(item.route, locale),
    children: Array.isArray(item.children)
      ? item.children.map((child) => buildNavItem(child, locale))
      : [],
  };
}

export function buildNavigation(locale = 'lv') {
  return NAVIGATION_CONFIG.map((item) => buildNavItem(item, locale));
}

export function hasChildren(item) {
  return Array.isArray(item.children) && item.children.length > 0;
}

export function isNavItemActive(pathname = '/', href = '/') {
  const normalized = normalizePathname(pathname);
  if (href === '/') return normalized === '/';
  return normalized === href || normalized.startsWith(`${href}/`);
}
