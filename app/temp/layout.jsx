import SiteLayout, { metadata, viewport } from '../(site)/layout';

export { metadata, viewport };

export default function TempLayout({ children }) {
  return <SiteLayout>{children}</SiteLayout>;
}
