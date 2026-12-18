// lib/siteSettings.js

import { unstable_cache } from 'next/cache';
import db from '@/lib/firebaseAdmin';
import { serializeForClient } from '@/lib/utils/serializeForClient';

import {
  COMPANY,
  SOCIALS,
  HOURS,
  PIN_POSITIONS,
  LOCATIONS,
} from '@/app/data/site.config';

const DEFAULT_SITE_SETTINGS = {
  company: COMPANY,
  socials: SOCIALS,
  hours: HOURS,
  pinPositions: PIN_POSITIONS,
  locations: LOCATIONS,
};

function mergeLocations(remoteLocations, defaultLocations = []) {
  if (!Array.isArray(remoteLocations) || remoteLocations.length === 0) {
    return defaultLocations;
  }

  const defaultsById = new Map(
    defaultLocations.filter((loc) => loc?.id).map((loc) => [loc.id, loc])
  );

  return remoteLocations.map((remoteLoc) => {
    const base = remoteLoc?.id ? defaultsById.get(remoteLoc.id) : null;
    if (!base) return remoteLoc;

    return {
      ...base,
      ...remoteLoc,
      geo: remoteLoc.geo || base.geo,
      containedInPlace: remoteLoc.containedInPlace || base.containedInPlace,
      hours: Array.isArray(remoteLoc.hours) && remoteLoc.hours.length > 0 ? remoteLoc.hours : base.hours,
    };
  });
}

function mergeSiteSettings(remote = {}) {
  return {
    ...DEFAULT_SITE_SETTINGS,
    ...remote,

    company: {
      ...DEFAULT_SITE_SETTINGS.company,
      ...(remote.company || {}),
    },

    socials: {
      ...DEFAULT_SITE_SETTINGS.socials,
      ...(remote.socials || {}),
    },

    pinPositions: {
      ...DEFAULT_SITE_SETTINGS.pinPositions,
      ...(remote.pinPositions || {}),
    },

    hours: remote.hours || DEFAULT_SITE_SETTINGS.hours,
    locations: mergeLocations(remote.locations, DEFAULT_SITE_SETTINGS.locations),
  };
}


async function fetchSiteSettings() {
  try {
    const snap = await db.collection('settings').doc('site').get();

    if (!snap.exists) {
      return DEFAULT_SITE_SETTINGS;
    }

    const remoteRaw = snap.data();
    const remote = serializeForClient(remoteRaw || {});

    return mergeSiteSettings(remote);
  } catch (error) {
    console.error('[siteSettings] Failed to load site settings:', error);
    return DEFAULT_SITE_SETTINGS;
  }
}

export const getSiteSettings = unstable_cache(
  fetchSiteSettings,
  ['site-settings'],
  {
    revalidate: 3600,
    tags: ['site-settings'],
  }
);