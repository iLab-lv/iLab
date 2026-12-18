import JsonLd from '@components/seo/JsonLd';
import BranchPage from '@/_components/sections/branch-page/BranchPage';
import { getBranchPageData } from '@/_components/sections/branch-page/branchPage.server';
import { buildSeoMetadata } from '@/lib/seo/buildSeoMetadata';
import { getStaticPageSeo } from '@/lib/seo/getStaticPageSeo';

export const revalidate = 3600;

const locale = 'ru';
const seo = getStaticPageSeo('branchSpice', locale);

export async function generateMetadata() {
  return buildSeoMetadata(seo);
}

export default async function Page() {
  const data = await getBranchPageData('spice', locale);

  return (
    <>
      <JsonLd id="spice-life-jsonld" data={data.jsonLd} />
      <BranchPage
        branchContent={data.branchContent}
        location={data.location}
        siteSettings={data.siteSettings}
        reviewsSummary={data.reviewsSummary}
        breadcrumbs={data.breadcrumbs}
        faqTitle={data.faqTitle}
        faqItems={data.faqItems}
      />
    </>
  );
}
