import { serviceSans, serviceMono } from '../(site)/serviceFonts';
import foundation from '../(site)/serviceFoundation.module.scss';
import s from './AdsV3.module.scss';

export default function AdsV3Layout({ children }) {
  return <div className={`${serviceSans.variable} ${serviceMono.variable} ${foundation.scope} ${s.root}`} data-service-redesign data-ads-v3>
    {children}
  </div>;
}
