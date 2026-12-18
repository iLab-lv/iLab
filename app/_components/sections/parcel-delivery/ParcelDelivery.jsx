import Image from 'next/image';

import ParcelDeliveryButton from './ParcelDeliveryButton';
import {
  getCompactParcelDeliveryContent,
  getParcelDeliveryContent,
  PARCEL_DELIVERY_PARTNERS,
} from './parcelDelivery.content';
import s from './ParcelDelivery.module.scss';

export default function ParcelDelivery({
  locale = 'lv',
  id = 'parcel-delivery',
  variant = 'full',
  deviceName = '',
  initialValues = null,
  headingLevel = 2,
  className = '',
}) {
  const loc = locale === 'ru' ? 'ru' : 'lv';
  const Heading = headingLevel === 3 ? 'h3' : 'h2';
  const headingId = `${id}-title`;
  const resolvedInitialValues = initialValues || (deviceName ? { device: deviceName } : undefined);

  if (variant === 'compact') {
    const compact = getCompactParcelDeliveryContent(loc, deviceName);

    return (
      <div className={s.host} data-parcel-delivery="compact">
        <section
          id={id}
          className={`${s.section} ${s.compact} ${className}`.trim()}
          aria-labelledby={headingId}
        >
          <div className={s.inner}>
            <div className={s.compactCopy}>
              <p className={s.eyebrow}>{compact.eyebrow}</p>
              <Heading id={headingId} className={s.compactTitle}>
                {compact.title}
              </Heading>
              <p className={s.compactText}>{compact.text}</p>
            </div>

            <div className={s.compactAction}>
              <ParcelDeliveryButton initialValues={resolvedInitialValues}>
                {compact.cta}
              </ParcelDeliveryButton>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const t = getParcelDeliveryContent(loc);

  return (
    <div className={s.host} data-parcel-delivery="full">
      <section
        id={id}
        className={`${s.section} ${className}`.trim()}
        aria-labelledby={headingId}
      >
        <div className={s.inner}>
          <div className={s.copy}>
            <p className={s.eyebrow}>{t.eyebrow}</p>
            <Heading id={headingId} className={s.title}>
              {t.title}
            </Heading>
            <p className={s.promise}>{t.accent}</p>
            <p className={s.text}>{t.subtitle}</p>
            <p className={s.note}>{t.note}</p>

            <div className={s.ctaWrap}>
              <ParcelDeliveryButton initialValues={resolvedInitialValues}>
                {t.cta}
              </ParcelDeliveryButton>
            </div>
          </div>

          <div className={s.details}>
            <div className={s.partners} role="list" aria-label={t.partnersLabel}>
              {PARCEL_DELIVERY_PARTNERS.map((partner) => (
                <div key={partner.name} className={s.partnerTile} role="listitem">
                  <Image
                    src={partner.src}
                    alt={partner.alt[loc]}
                    width={140}
                    height={40}
                  />
                </div>
              ))}
            </div>

            <ol className={s.steps}>
              {t.steps.map((step, index) => (
                <li key={step.title} className={s.step}>
                  <span className={s.stepIndex} aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className={s.stepBody}>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </div>
  );
}
