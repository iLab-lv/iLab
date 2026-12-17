import RootDocument, { ROOT_METADATA, ROOT_VIEWPORT } from '../_components/layout/RootDocument';
import { serviceSans, serviceMono } from '../(site)/serviceFonts';
import foundation from '../(site)/serviceFoundation.module.scss';
import s from './AdsV2.module.scss';

export const metadata = {
  ...ROOT_METADATA,
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

export const viewport = ROOT_VIEWPORT;

export default function AdsV2Layout({ children }) {
  return (
    <RootDocument locale="lv" includeLegacyFonts advertisingHost>
      <div className={`${serviceSans.variable} ${serviceMono.variable} ${foundation.scope} ${s.root}`} data-service-redesign data-ads-v2>
        {children}
      </div>
    </RootDocument>
  );
}
