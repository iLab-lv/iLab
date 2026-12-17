import RootDocument, { ROOT_METADATA, ROOT_VIEWPORT } from '../_components/layout/RootDocument';

export const metadata = ROOT_METADATA;
export const viewport = ROOT_VIEWPORT;

export default function AdminRootLayout({ children }) {
  return (
    <RootDocument locale="lv" includeLegacyFonts>
      {children}
    </RootDocument>
  );
}
