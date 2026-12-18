import { getFaqGroups } from '@/lib/faq/getFaqGroups';
import { getReviewsSummary } from '@/lib/reviews/getReviewsSummary';
import { getSiteSettings } from '@/lib/siteSettings';
import {
  absoluteUrl,
  buildBreadcrumbsLd,
  buildFaqLd,
  buildJsonLdGraph,
  buildWebPageLd,
} from '@/lib/seo/jsonld';
import { buildBranchLocalBusinessLd } from '@/lib/seo/siteSchema';
import { toFaqRenderItems } from '@sections/faq/faq.helpers';

import { getBranchContent } from './branchPage.content';

export function buildBranchPageJsonLd({
  branchContent,
  location,
  siteSettings,
  reviewsSummary,
  breadcrumbs = [],
  faqItems = [],
}) {
  const { id, locale, copy, pagePath } = branchContent;
  const pageUrl = absoluteUrl(pagePath);
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const faqId = `${pageUrl}#faq`;
  const branchReviewSummary = reviewsSummary?.[id] || null;

  const branchEntity = location
    ? buildBranchLocalBusinessLd(location, {
        company: siteSettings?.company || {},
        defaultHours: siteSettings?.hours || [],
        urlOverride: pagePath,
        reviewSummary: branchReviewSummary,
      })
    : null;

  const webPageLd = buildWebPageLd({
    path: pagePath,
    name: copy.title,
    description: copy.lead,
    locale,
    breadcrumbId,
    primaryEntityId: branchEntity?.['@id'],
  });

  const breadcrumbsLd = buildBreadcrumbsLd(
    breadcrumbs.map((item) => ({
      name: item.label,
      url: item.href,
    })),
    { id: breadcrumbId }
  );

  const faqLd = faqItems.length > 0 ? buildFaqLd(faqItems, { id: faqId }) : null;

  const videoNodes = (branchContent.walkthroughVideos || [])
    .filter((clip) => clip?.src)
    .map((clip) => {
      const name = clip.title?.[locale] || clip.title?.lv || '';
      const description =
        clip.description?.[locale] || clip.description?.lv || clip.alt?.[locale] || name;

      if (!name) return null;

      return {
        '@type': 'VideoObject',
        '@id': `${pageUrl}#video-${clip.id}`,
        name,
        description,
        contentUrl: absoluteUrl(clip.src),
        thumbnailUrl: absoluteUrl(
          clip.thumbnailUrl || location?.image || '/images/og/ilab-serviss-og.jpg'
        ),
        uploadDate: clip.uploadDate || '2026-12-18',
        ...(clip.duration ? { duration: clip.duration } : {}),
        inLanguage: locale,
      };
    })
    .filter(Boolean);

  return buildJsonLdGraph([webPageLd, breadcrumbsLd, branchEntity, faqLd, ...videoNodes]);
}

export async function getBranchPageData(branchId, locale = 'lv') {
  const branchContent = getBranchContent(branchId, locale);

  const [siteSettings, reviewsSummary, faqGroup] = await Promise.all([
    getSiteSettings(),
    getReviewsSummary(),
    getFaqGroups(
      [{ scopeType: 'page', scopeKey: branchContent.faqScopeKey }],
      branchContent.locale
    ),
  ]);

  const locations = Array.isArray(siteSettings?.locations) ? siteSettings.locations : [];
  const location =
    locations.find((item) => item?.id === branchId) || locations[0] || null;

  const resolvedFaqItems =
    Array.isArray(faqGroup?.items) && faqGroup.items.length > 0
      ? faqGroup.items
      : branchContent.fallbackFaq.items;

  const faqTitle =
    (Array.isArray(faqGroup?.items) && faqGroup.items.length > 0 && faqGroup.title) ||
    branchContent.fallbackFaq.title;

  const breadcrumbs = [
    {
      label: branchContent.copy.homeCrumb,
      href: branchContent.homePath,
    },
    {
      label: branchContent.copy.contactsCrumb,
      href: branchContent.contactsPath,
    },
    {
      label: branchContent.copy.pageCrumb,
      href: branchContent.pagePath,
    },
  ];

  const jsonLd = buildBranchPageJsonLd({
    branchContent,
    location,
    siteSettings,
    reviewsSummary,
    breadcrumbs,
    faqItems: resolvedFaqItems,
  });

  return {
    branchContent,
    location,
    siteSettings,
    reviewsSummary,
    breadcrumbs,
    faqTitle,
    faqItems: toFaqRenderItems(resolvedFaqItems),
    jsonLd,
  };
}
