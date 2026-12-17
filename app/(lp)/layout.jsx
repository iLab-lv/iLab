import RootDocument, { ROOT_METADATA, ROOT_VIEWPORT } from '../_components/layout/RootDocument';
import NavBar from '@ui/navbar/NavBar';
import BottomBar from '@ui/bottombar/BottomBar';
import Footer from '@ui/footer/Footer';
import { UiDialogsProvider } from '@ui/providers/UiDialogsProvider';
import { getSiteSettings } from '@/lib/siteSettings';

import l from './Layout.module.scss';

export const metadata = {
  ...ROOT_METADATA,
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = ROOT_VIEWPORT;

export default async function AdsLayout({ children }) {
  const siteSettings = await getSiteSettings();
  const socials = siteSettings?.socials || {};

  return (
    <RootDocument locale="lv" includeLegacyFonts>
      <div className={l.adsRoot}>
      <UiDialogsProvider siteSettings={siteSettings}>
        <a href="#main" className={l.skipLink}>
          Skip to content
        </a>

        <NavBar
          showNavigation={false}
          showHeaderCtas={true}
          logoHref="https://ilab.lv"
        />

        <BottomBar socials={socials} />

        <main id="main" className={l.main}>
          {children}
        </main>

        <Footer
          variant="ads"
          locale="lv"
          siteSettings={siteSettings}
        />
      </UiDialogsProvider>
    </div>
    </RootDocument>
  );
}
