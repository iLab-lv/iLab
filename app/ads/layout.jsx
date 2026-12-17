import RootDocument, { ROOT_METADATA, ROOT_VIEWPORT } from '../_components/layout/RootDocument';
import LandingCtaProvider from './_components/ui/providers/LandingCtaProvider';
import LandingCtaDock from './_components/ui/dock/LandingCtaDock';

import { getSiteSettings } from '@/lib/siteSettings';

import l from './layout2.module.scss';

export const metadata = {
  ...ROOT_METADATA,
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = ROOT_VIEWPORT;

export default async function LandingsLayout({ children }) {
  const siteSettings = await getSiteSettings();

  return (
    <RootDocument locale="lv" includeLegacyFonts advertisingHost>
      <div className={l.root}>
      <LandingCtaProvider siteSettings={siteSettings}>
        <a href="#main" className={l.skipLink}>
          Skip to content
        </a>

        <LandingCtaDock siteSettings={siteSettings} />

        <main id="main" className={l.main}>
          {children}
        </main>
      </LandingCtaProvider>
    </div>
    </RootDocument>
  );
}
