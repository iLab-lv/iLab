// app/layout.jsx

import '@/styles/globals.scss';

import { Inter } from 'next/font/google';
import Script from 'next/script';
import { headers } from 'next/headers';
import { Suspense } from 'react';
import LegacyFontResources from './_components/fonts/LegacyFontResources';
import LegacyFontLinks from './_components/fonts/LegacyFontLinks';
import { usesServiceTypography } from '@/lib/presentation/serviceTypographyRoutes.mjs';

import { SITE_URL } from './data/site.config.js';
import { getDefaultOgImage } from '@/lib/seo/buildSeoMetadata';

const DEFAULT_TITLE = 'iLab — telefonu, datoru un Dyson remonts Rīgā';

const DEFAULT_DESCRIPTION =
  'iLab serviss Rīgā — telefonu, planšetdatoru, datoru un Dyson ierīču diagnostika, remonts un detaļu maiņa. garantija līdz 1 gadam, filiāles Domina Shopping un Spice Life.';

const DEFAULT_OG_IMAGE = getDefaultOgImage('lv');

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-inter',
});

function getLocaleFromPathname(pathname = '/') {
  return pathname.startsWith('/ru') ? 'ru' : 'lv';
}

export const metadata = {
  metadataBase: new URL(SITE_URL),

  applicationName: 'iLab',

  title: {
    default: DEFAULT_TITLE,
    template: '%s',
  },

  description: DEFAULT_DESCRIPTION,

  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon.png', type: 'image/png' },
    ],
    apple: [{ url: '/apple-icon.png' }],
  },

  openGraph: {
    siteName: 'iLab',
    type: 'website',
    url: SITE_URL,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'iLab serviss Rīgā',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        alt: 'iLab serviss Rīgā',
      },
    ],
  },

  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#000000',
  colorScheme: 'dark',
};

export default async function RootLayout({ children }) {
  const headersList = await headers();

  const pathname =
    headersList.get('x-pathname') ||
    headersList.get('x-invoke-path') ||
    '/';

  const locale = getLocaleFromPathname(pathname);
  const advertising = headersList.get('x-ilab-advertising') === '1';
  const advertisingHost = (headersList.get('host') || '').split(':')[0].toLowerCase() === 'riga.ilab.lv';
  const previewHost = process.env.NODE_ENV === 'development'
    && /^(?:localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/i.test(headersList.get('host') || '');
  const serviceTypography = usesServiceTypography(pathname, { advertising });

  return (
    <html lang={locale} className={inter.className}>
      <head>
        <Suspense fallback={serviceTypography ? null : <LegacyFontLinks />}>
          <LegacyFontResources advertisingHost={advertisingHost} previewHost={previewHost} />
        </Suspense>
      </head>
      <body>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-K8C3GNKB"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>

        {children}

        <Script id="gtm-base" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-K8C3GNKB');
          `}
        </Script>

        <Script id="openai-pixel" strategy="afterInteractive">
          {`
            (function () {
              function hasAnalyticsConsent() {
                return document.cookie
                  .split(';')
                  .map(function (cookie) {
                    return cookie.trim();
                  })
                  .some(function (cookie) {
                    return cookie === 'ilab_cookie_consent=accepted';
                  });
              }

              function initOpenAiPixel() {
                if (!hasAnalyticsConsent()) return;

                if (window.__openAiPixelInitialized) return;
                window.__openAiPixelInitialized = true;

                !function(w,d,s,u){
                  if(w.oaiq)return;
                  var q=function(){
                    q.q.push(arguments)
                  };
                  q.q=[];
                  w.oaiq=q;
                  var j=d.createElement(s);
                  j.async=1;
                  j.src=u;
                  var f=d.getElementsByTagName(s)[0];
                  f.parentNode.insertBefore(j,f)
                }(
                  window,
                  document,
                  "script",
                  "https://bzrcdn.openai.com/sdk/oaiq.min.js"
                );

                oaiq("init", {
                  pixelId: "3XBbQSbCjnV349BNxJcFDH",
                  debug: true
                });
              }

              initOpenAiPixel();

              window.addEventListener(
                'ilab-cookie-consent-change',
                initOpenAiPixel
              );
            })();
          `}
        </Script>
      </body>
    </html>
  );
}
