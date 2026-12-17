import { getSiteSettings } from '@/lib/siteSettings';
import { getPageCtaCatalog } from '@/lib/navigation/getPageCtaCatalog';

import RootDocument, { ROOT_METADATA, ROOT_VIEWPORT } from '../_components/layout/RootDocument';
import StructuredData from './StructuredData';
import ServiceMotion from './ServiceMotion';
import motion from './ServiceMotion.module.scss';
import headlineEntrance from './HeadlineEntrance.module.scss';
import NavBar from './ui/navbar/NavBar';
import BottomBar from './ui/bottombar/BottomBar';
import NavigationRulers from './ui/navigation-rulers/NavigationRulers';
import Footer from './ui/footer/Footer';
import { UiDialogsProvider } from './ui/providers/UiDialogsProvider';
import CookieConsent from './ui/cookie-consent/CookieConsent';

import l from './Layout.module.scss';
import foundation from './serviceFoundation.module.scss';
import { preloadServiceFonts, serviceFontClassName } from './ServiceFontResources';

export const metadata = ROOT_METADATA;
export const viewport = ROOT_VIEWPORT;
export const revalidate = 3600;

export async function SiteShellLayout({ locale = 'lv', children }) {
  preloadServiceFonts();
  const [siteSettings, pageCtaCatalog] = await Promise.all([
    getSiteSettings(),
    getPageCtaCatalog(),
  ]);

  const serviceClassName = `${foundation.scope} ${serviceFontClassName}`;

  return (
    <RootDocument locale={locale} includeLegacyFonts={false}>
      <div className={`${l.siteRoot} ${serviceClassName} ${motion.scope} ${headlineEntrance.scope}`} data-service-redesign="">
        <StructuredData siteSettings={siteSettings} />

        <UiDialogsProvider locale={locale} siteSettings={siteSettings} serviceRedesign serviceClassName={serviceClassName} pageCtaCatalog={pageCtaCatalog}>
          <ServiceMotion />
          <a href="#main" className={l.skipLink}>
            {locale === 'ru' ? 'Перейти к содержанию' : 'Pāriet uz saturu'}
          </a>

          <NavBar locale={locale} adaptiveNavigation />

          <BottomBar />
          <NavigationRulers />

          <main id="main">{children}</main>

          <Footer locale={locale} siteSettings={siteSettings} />

          <CookieConsent locale={locale} />
        </UiDialogsProvider>
      </div>
    </RootDocument>
  );
}

export default async function SiteLayout({ children }) {
  return <SiteShellLayout locale="lv">{children}</SiteShellLayout>;
}
