import { SiteShellLayout } from '../(site)/layout';
import { ROOT_METADATA, ROOT_VIEWPORT } from '../_components/layout/RootDocument';

export const metadata = ROOT_METADATA;
export const viewport = ROOT_VIEWPORT;
export const revalidate = 3600;

export default async function SiteRuLayout({ children }) {
  return <SiteShellLayout locale="ru">{children}</SiteShellLayout>;
}
