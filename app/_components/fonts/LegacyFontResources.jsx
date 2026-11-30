'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { usesServiceTypography } from '@/lib/presentation/serviceTypographyRoutes.mjs';
import LegacyFontLinks from './LegacyFontLinks';

// Re-evaluate on client navigation too: the root layout persists between shells.
export default function LegacyFontResources({ advertisingHost = false, previewHost = false }) {
  const pathname = usePathname() || '/';
  const searchParams = useSearchParams();
  const advertising = advertisingHost || (previewHost && ['1', '2', '3'].includes(searchParams?.get('ads')));
  return usesServiceTypography(pathname, { advertising }) ? null : <LegacyFontLinks />;
}
