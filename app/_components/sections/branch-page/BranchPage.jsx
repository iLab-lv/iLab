import Link from 'next/link';

import ServiceRecovery, { ServiceBlock } from '@/_components/sections/service-recovery/ServiceRecovery';
import recovery from '@/_components/sections/service-recovery/RemainingPages.module.scss';
import CatalogBookingButton from '@/_components/sections/catalog-hub/CatalogBookingButton';
import HeroReviewsBadge from '@/_components/sections/reviews/HeroReviewsBadge';
import SignatureText from '@/_components/sections/headings/SignatureText';
import FullLocations from '@/_components/sections/full-locations/FullLocations';
import EditorialWhy from '@/_components/sections/why/EditorialWhy';
import ServiceReviews from '@/_components/sections/reviews/ServiceReviews';
import Faq from '@/_components/sections/faq/ServiceFaq';
import ConvertBand from '@sections/convert-band/ConvertBand';

import { getBranchPath, locationLinks } from '@/_components/sections/full-locations/locationState';
import BranchRigaMap from './BranchRigaMap';
import s from './BranchPage.module.scss';

export default function BranchPage({
  branchContent,
  location,
  siteSettings,
  reviewsSummary,
  breadcrumbs = [],
  faqTitle,
  faqItems = [],
}) {
  const {
    id,
    locale,
    copy,
    services,
    pricesPath,
    contactsPath,
    otherBranchId,
    entrances = [],
    walkthroughVideos = [],
  } = branchContent;

  const allLocations = Array.isArray(siteSettings?.locations) ? siteSettings.locations : [];
  const otherBranchHref = getBranchPath(otherBranchId, locale) || `${contactsPath}#locations`;
  const links = location ? locationLinks(location) : {};

  return (
    <ServiceRecovery family={`branch-${id}`} className={`${recovery.page} ${s.page}`}>
      <header className={s.hero}>
        {breadcrumbs.length > 0 ? (
          <nav className={s.crumbs} aria-label="Breadcrumb">
            <ol>
              {breadcrumbs.map((item, index) => (
                <li key={item.href || index}>
                  {index < breadcrumbs.length - 1 && item.href ? (
                    <Link href={item.href}>{item.label}</Link>
                  ) : (
                    <span aria-current="page">{item.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        <div className={s.heroTop}>
          <HeroReviewsBadge
            locale={locale}
            locationKey={id}
            reviewsSummary={reviewsSummary}
            locations={allLocations}
            className={s.heroReviews}
          />
          <h1 className={s.heroTitle} data-rise>
            <SignatureText text={copy.title} parts={copy.headingParts} />
          </h1>
        </div>

        <div className={s.heroBody}>
          <div className={s.heroLeadCol}>
            <p className={s.heroLead}>{copy.lead}</p>
            <div className={s.heroActions} data-stagger>
              <CatalogBookingButton>
                {locale === 'ru' ? 'Записаться на ремонт' : 'Pieteikt remontu'}
              </CatalogBookingButton>
              <a className={s.secondaryBtn} href="#branch-location">
                {copy.secondaryCta}
              </a>
            </div>
          </div>

          <aside className={s.heroAside} aria-label={copy.panelTitle}>
            {entrances.length > 0 ? (
              <div className={s.heroEntranceBar} data-branch-hero-entrances>
                <div className={s.heroEntrancePlates} aria-hidden="true">
                  {entrances.map((entry) => (
                    <span key={entry.code} className={s.heroEntrancePlate}>
                      {entry.code}
                    </span>
                  ))}
                </div>
                <span className={s.heroEntranceLabel}>{copy.entranceSummary}</span>
              </div>
            ) : null}

            <dl className={s.heroFacts}>
              {copy.heroFacts.map((fact) => (
                <div key={fact.label} className={s.heroFactRow}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
              {location?.tel && links.tel ? (
                <div className={s.heroFactRow}>
                  <dt>{locale === 'ru' ? 'Телефон' : 'Tālrunis'}</dt>
                  <dd>
                    <a href={links.tel} className={s.heroPhone}>
                      {location.tel}
                    </a>
                  </dd>
                </div>
              ) : null}
            </dl>
          </aside>
        </div>
      </header>

      <div id="branch-location" className={s.reusedLocations}>
        <FullLocations
          id="locations"
          locale={locale}
          title={copy.panelTitle}
          subtitle={copy.panelLead}
          locations={location ? [location] : []}
          defaultHours={siteSettings?.hours || []}
          hideBranchLink
        />
      </div>

      <BranchRigaMap
        activeBranchId={id}
        locations={allLocations}
        pinPositions={siteSettings?.pinPositions || {}}
        contactsPath={contactsPath}
        locale={locale}
        copy={copy}
        entrances={entrances}
        walkthroughVideos={walkthroughVideos}
      />

      <section className={s.section} aria-labelledby="branch-services-h2">
        <header className={s.sectionHead}>
          <h2 id="branch-services-h2" className={s.h2}>
            {copy.servicesTitle}
          </h2>
          <p className={s.sectionLead}>{copy.servicesLead}</p>
        </header>

        <div className={s.servicesGrid}>
          {services.map((service) => (
            <Link key={service.href} href={service.href} className={s.serviceCard}>
              <div className={s.serviceTop}>
                <h3 className={s.serviceTitle}>{service.title}</h3>
                {service.tag ? <span className={s.serviceTag}>{service.tag}</span> : null}
              </div>
              <p className={s.serviceDesc}>{service.description}</p>
            </Link>
          ))}
        </div>

        <div className={s.servicesFooter}>
          <Link href={pricesPath} className={s.outlineLink}>
            {copy.pricesLinkLabel}
          </Link>
        </div>
      </section>

      <ServiceReviews
        id="reviews"
        locale={locale}
        locationKey={id}
        reviewsSummary={reviewsSummary}
        variant="full"
        headerVariant="standard"
        title={copy.reviewsTitle}
        subtitle={copy.reviewsSubtitle}
      />

      <EditorialWhy
        id="branch-benefits"
        headingId="branch-benefits-h2"
        title={copy.whyTitle}
        entries={copy.benefits}
      />

      {faqItems.length > 0 ? (
        <section className={s.faqSection} aria-labelledby="branch-faq-h2">
          <ServiceBlock kind="faq">
            <Faq
              id="branch-faq"
              title={faqTitle}
              items={faqItems}
              headingLevel={2}
              variant="accordion"
              locale={locale}
            />
          </ServiceBlock>
        </section>
      ) : null}

      <section className={s.otherBranchSection} aria-labelledby="branch-other-h2">
        <div className={s.otherBranchGrid}>
          <div>
            <h2 id="branch-other-h2" className={s.h2}>
              {copy.otherBranchTitle}
            </h2>
            <p className={s.otherBranchCopy}>{copy.otherBranchCopy}</p>
          </div>
          <div className={s.otherBranchActions}>
            <Link href={otherBranchHref} className={s.outlineLink}>
              {copy.otherBranchCta}
            </Link>
            <Link href={contactsPath} className={s.textLink}>
              {copy.allContactsCta}
            </Link>
          </div>
        </div>
      </section>

      <ServiceBlock kind="genericClosing">
        <ConvertBand locale={locale} />
      </ServiceBlock>
    </ServiceRecovery>
  );
}
