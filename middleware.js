import { NextResponse } from 'next/server';

const ACTIVE_ADVERTISING_ROUTE = '/adsV3';
const LOCAL_ADS_PREVIEWS = new Map([
  ['1', '/ads'],
  ['2', '/adsV2'],
  ['3', '/adsV3'],
]);

export function middleware(req) {
  const rawHost = req.headers.get('host') || '';
  const host = rawHost.toLowerCase().replace(/:\d+$/, '');
  const pathname = req.nextUrl.pathname;

  const requestHeaders = new Headers(req.headers);
  requestHeaders.set('x-pathname', pathname);
  // Let Service's SSR entrance honor the existing diagnostic switch before paint.
  requestHeaders.set('x-ilab-motion-off', req.nextUrl.searchParams.get('motion') === 'off' ? '1' : '0');

  const isRigaHost = host === 'riga.ilab.lv';
  const isLocalPreviewHost = ['localhost', '127.0.0.1', '[::1]'].includes(host);
  const previewRoute = process.env.NODE_ENV === 'development' && isLocalPreviewHost
    ? LOCAL_ADS_PREVIEWS.get(req.nextUrl.searchParams.get('ads')) : undefined;
  const advertisingRoute = isRigaHost ? ACTIVE_ADVERTISING_ROUTE : previewRoute;
  // Presentation metadata for the shared root; routing decisions stay below.
  requestHeaders.set('x-ilab-advertising', advertisingRoute ? '1' : '0');

  const isInternalAdsPath = /^\/ads(?:V2|V3)?(?:\/|$)/.test(pathname);

  /*
    Important:
    This must be BEFORE isPublicAsset,
    because /robots.txt contains a dot.
  */
  if (pathname === '/robots.txt' && advertisingRoute) {
    const url = req.nextUrl.clone();

    /*
      Browser URL stays:
      https://riga.ilab.lv/robots.txt

      Internally served from:
      public/ads-robots.txt
    */
    url.pathname = '/ads-robots.txt';

    return NextResponse.rewrite(url, {
      request: {
        headers: requestHeaders,
      },
    });
  }

  const isPublicAsset =
    pathname.startsWith('/_next') ||
    pathname.startsWith('/brand') ||
    pathname.startsWith('/images') ||
    pathname.startsWith('/fonts') ||
    pathname.startsWith('/icons') ||
    pathname.includes('.');

  if (isPublicAsset) {
    return NextResponse.next({
      request: {
        headers: requestHeaders,
      },
    });
  }

  if (advertisingRoute) {
    const url = req.nextUrl.clone();
    url.pathname = advertisingRoute;

    return NextResponse.rewrite(url, {
      request: {
        headers: requestHeaders,
      },
    });
  }

  if (isInternalAdsPath) {
    return new NextResponse(null, { status: 404 });
  }

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}

export const config = {
  /*
    The shop is a separate Next.js/Vercel application.

    /shop and /shop/* must bypass the main iLab middleware completely
    so next.config.mjs can proxy those requests to iLab-shop.

    This includes:
    /shop
    /shop/admin
    /shop/_next/*
    /shop/*.css
    /shop/*.js
    etc.
  */
  matcher: [
    '/((?!api|sitemap.xml|favicon.ico|shop(?:/|$)).*)',
  ],
};
