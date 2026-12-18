import Link from 'next/link';
import { getBranchPath } from '../full-locations/locationState';
import { getFullLocationsContent } from '../full-locations/fullLocations.content';
import s from './BranchPage.module.scss';

export default function BranchRigaMap({
  activeBranchId,
  locations = [],
  pinPositions = {},
  contactsPath,
  locale = 'lv',
  copy,
  entrances = [],
  walkthroughVideos = [],
}) {
  const t = getFullLocationsContent(locale);

  const pins = locations
    .map((loc) => {
      const pos = pinPositions?.[loc.id];
      if (!pos || typeof pos.xPct !== 'number' || typeof pos.yPct !== 'number') {
        return null;
      }

      const isActive = loc.id === activeBranchId;
      const targetHref = isActive
        ? '#branch-location'
        : getBranchPath(loc.id, locale) || `${contactsPath}#locations`;

      return {
        id: loc.id,
        label: loc.label,
        xPct: pos.xPct,
        yPct: pos.yPct,
        isActive,
        href: targetHref,
      };
    })
    .filter(Boolean);

  return (
    <section
      id="branch-map"
      className={s.section}
      aria-labelledby="branch-map-h2"
      data-branch-map={activeBranchId}
    >
      <header className={s.sectionHead}>
        <h2 id="branch-map-h2" className={s.h2}>
          {copy.mapTitle}
        </h2>
        <p className={s.sectionLead}>{copy.mapHint}</p>
      </header>

      <div className={s.fullMapStage} role="region" aria-label={t.mapAlt}>
        <div className={s.fullMapPlane}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/home/map-riga-branches.png"
            width={3000}
            height={3000}
            loading="lazy"
            decoding="async"
            alt={t.mapAlt}
            className={s.fullMapImage}
          />

          {pins.map((pin) => {
            const style = { '--x': `${pin.xPct}%`, '--y': `${pin.yPct}%` };
            const labelSide = pin.xPct > 55 ? 'left' : 'right';

            if (pin.isActive) {
              return (
                <a
                  key={pin.id}
                  href={pin.href}
                  className={`${s.mapPin} ${s.mapPinActive}`}
                  style={style}
                  data-branch-map-pin={pin.id}
                  data-active-pin="true"
                  data-label-side={labelSide}
                  aria-current="location"
                  aria-label={
                    locale === 'ru'
                      ? `${pin.label}: текущий филиал`
                      : `${pin.label}: aktīvā filiāle`
                  }
                >
                  <i aria-hidden="true" />
                  <span>{pin.label}</span>
                </a>
              );
            }

            return (
              <Link
                key={pin.id}
                href={pin.href}
                className={s.mapPin}
                style={style}
                data-branch-map-pin={pin.id}
                data-active-pin="false"
                data-label-side={labelSide}
                aria-label={
                  locale === 'ru'
                    ? `Перейти на страницу филиала ${pin.label}`
                    : `Pāriet uz filiāles lapu ${pin.label}`
                }
              >
                <i aria-hidden="true" />
                <span>{pin.label}</span>
              </Link>
            );
          })}
        </div>
      </div>

      <div className={s.accessStrip}>
        <h3 className={s.subHeading}>{copy.accessTitle}</h3>
        <dl className={s.factsGrid}>
          {copy.accessFacts.map((fact) => (
            <div key={fact.label} className={s.factItem}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {(entrances.length > 0 || (Array.isArray(walkthroughVideos) && walkthroughVideos.length > 0)) ? (
        <div className={s.walkthroughBlock} data-branch-wayfinding>
          <div className={s.walkthroughLayout}>
            <header className={s.walkthroughHead}>
              <h3 className={s.subHeading}>{copy.wayfindingTitle}</h3>
              <p className={s.sectionLead}>{copy.wayfindingLead}</p>
            </header>

            <div className={s.wayfindingContent}>
              {entrances.length > 0 ? (
                <div
                  className={`${s.entrancesGrid} ${entrances.length === 1 ? s.entrancesSingle : ''}`}
                  data-branch-entrances
                >
                  {entrances.map((entry) => {
                    const label = entry.label?.[locale] || entry.label?.lv || entry.code;
                    const floor = entry.floor?.[locale] || entry.floor?.lv || '';
                    const note = entry.note?.[locale] || entry.note?.lv || '';

                    return (
                      <article key={entry.code} className={s.entranceCard} data-entrance-code={entry.code}>
                        <div className={s.entranceSign} aria-hidden="true">
                          <span>{entry.code}</span>
                        </div>
                        <div className={s.entranceBody}>
                          <div className={s.entranceTop}>
                            <h4 className={s.entranceTitle}>{label}</h4>
                            {floor ? <span className={s.entranceFloor}>{floor}</span> : null}
                          </div>
                          {note ? <p className={s.entranceNote}>{note}</p> : null}
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : null}

              {Array.isArray(walkthroughVideos) && walkthroughVideos.length > 0 ? (
                <div className={s.walkthroughGrid} data-branch-walkthrough>
                  {walkthroughVideos.map((clip) => {
                    const title = clip.title?.[locale] || clip.title?.lv || '';
                    const alt = clip.alt?.[locale] || clip.alt?.lv || title;
                    const badge = clip.badge?.[locale] || clip.badge?.lv || '';
                    const description = clip.description?.[locale] || clip.description?.lv || '';

                    return (
                      <figure key={clip.id || clip.src} className={s.videoCard}>
                        <div className={s.videoFrame}>
                          <video
                            controls
                            playsInline
                            preload="metadata"
                            title={title}
                            aria-label={alt}
                          >
                            <source src={`${clip.src}#t=0.001`} type={clip.type || 'video/mp4'} />
                          </video>
                        </div>
                        <figcaption className={s.videoCaption}>
                          {badge ? <span className={s.videoBadge}>{badge}</span> : null}
                          {title ? <strong className={s.videoTitle}>{title}</strong> : null}
                          {description ? <p className={s.videoDesc}>{description}</p> : null}
                        </figcaption>
                      </figure>
                    );
                  })}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
