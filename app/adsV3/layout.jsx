import RootDocument, { ROOT_METADATA, ROOT_VIEWPORT } from '../_components/layout/RootDocument';
import { serviceSans, serviceMono } from '../(site)/serviceFonts';
import foundation from '../(site)/serviceFoundation.module.scss';
import s from './AdsV3.module.scss';

export const metadata = ROOT_METADATA;
export const viewport = ROOT_VIEWPORT;

export default function AdsV3Layout({ children }) {
  return (
    <RootDocument locale="lv" includeLegacyFonts advertisingHost>
      <div className={`${serviceSans.variable} ${serviceMono.variable} ${foundation.scope} ${s.root}`} data-service-redesign data-ads-v3>
        {children}
      </div>
    </RootDocument>
  );
}
