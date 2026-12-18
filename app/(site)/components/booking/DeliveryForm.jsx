'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import Button from '@components/button/Button';
import s from './BookingForm.module.scss';
import { getBookingFormContent } from './bookingForm.i18n';
import { validateDelivery } from './deliveryValidation';
import {
  DELIVERY_SERVICES,
  getDeliveryFormContent,
} from '@/_components/sections/parcel-delivery/parcelDelivery.content';

export default function DeliveryForm({
  locale = 'lv',
  locations = [],
  onSuccess,
  onError,
  onHomeClick,
  initialValues = {},
  enableHoneypot = true,
  presentation = 'drawer',
  serviceInteractions = false,
}) {
  const shared = getBookingFormContent(locale);
  const delivery = getDeliveryFormContent(locale);

  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState({});
  const submittingRef = useRef(false);
  const successRef = useRef(null);
  const formId = useId();
  const drawer = presentation === 'drawer' && serviceInteractions;
  const fieldId = (name) => `${formId}-${name}`;

  const errorProps = (name) => ({
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${fieldId(name)}-error` : undefined,
  });

  const fieldError = (name) =>
    errors[name] ? (
      <span id={`${fieldId(name)}-error`} className={s.fieldError}>
        {shared[errors[name]]}
      </span>
    ) : null;

  useEffect(() => {
    if (success) successRef.current?.focus();
  }, [success]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (submitting || success || submittingRef.current) return;

    const form = e.currentTarget;
    const fd = new FormData(form);
    const nextErrors = validateDelivery(Object.fromEntries(fd), {
      locationIds: locations.map((location) => location.id),
    });

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      form.querySelector(`[name="${Object.keys(nextErrors)[0]}"]`)?.focus();
      return;
    }

    onError?.('');
    submittingRef.current = true;

    try {
      setSubmitting(true);

      const res = await fetch('/api/booking', {
        method: 'POST',
        body: fd,
      });

      if (res.ok) {
        setSuccess(true);
        onSuccess?.();
      } else {
        const data = await res.json().catch(() => null);
        onError?.(data?.error || shared.submitError);
      }
    } catch {
      onError?.(shared.submitError);
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  }

  if (success) {
    const handleHomeClick = (e) => {
      if (onHomeClick) {
        e.preventDefault();
        onHomeClick();
      }
    };

    return (
      <div
        ref={successRef}
        tabIndex={-1}
        className={s.success}
        role="status"
        aria-live="polite"
      >
        <h2 className={s.successTitle}>{delivery.successTitle}</h2>
        <p className={s.successText}>{delivery.successText}</p>
        <div className={s.successActions}>
          <Link
            href={locale === 'ru' ? '/ru' : '/'}
            className={s.homeLink}
            onClick={handleHomeClick}
          >
            {shared.homeLink}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      className={`${s.form} ${presentation === 'drawer' ? s.drawerForm : ''}`}
      noValidate
      onSubmit={handleSubmit}
      aria-busy={submitting}
      onInput={(event) => {
        const name = event.target.name;
        setErrors((current) => {
          if (!current[name]) return current;
          const next = { ...current };
          delete next[name];
          return next;
        });
      }}
    >
      {Object.keys(errors).length > 0 && (
        <p className={s.validationSummary} role="alert">
          {shared.validationError}
        </p>
      )}

      <input type="hidden" name="leadType" value="delivery" />

      {enableHoneypot ? (
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          style={{ position: 'absolute', left: '-9999px' }}
        />
      ) : null}

      <div className={s.row}>
        <div className={s.field}>
          <label htmlFor={fieldId('name')}>{shared.nameLabel}</label>
          <input
            id={fieldId('name')}
            {...errorProps('name')}
            name="name"
            type="text"
            required
            autoComplete="name"
            defaultValue={initialValues.name || ''}
          />
          {fieldError('name')}
        </div>

        <div className={s.field}>
          <label htmlFor={fieldId('phone')}>{shared.phoneLabel}</label>
          <input
            id={fieldId('phone')}
            {...errorProps('phone')}
            name="phone"
            type="tel"
            inputMode="tel"
            placeholder={shared.phonePlaceholder}
            required
            autoComplete="tel"
            defaultValue={initialValues.phone || ''}
          />
          {fieldError('phone')}
        </div>
      </div>

      <div className={s.field}>
        <label htmlFor={fieldId('device')}>{shared.deviceLabel}</label>
        <input
          id={fieldId('device')}
          {...errorProps('device')}
          autoComplete={drawer ? 'off' : undefined}
          name="device"
          type="text"
          placeholder={shared.devicePlaceholder}
          required
          defaultValue={initialValues.device || ''}
        />
        {fieldError('device')}
      </div>

      <div className={s.field}>
        <label htmlFor={fieldId('fault')}>{shared.faultLabel}</label>
        <textarea
          id={fieldId('fault')}
          {...errorProps('fault')}
          autoComplete={drawer ? 'off' : undefined}
          name="fault"
          rows={drawer ? 2 : 4}
          placeholder={shared.faultPlaceholder}
          required
          maxLength={600}
          defaultValue={initialValues.fault || ''}
        />
        {fieldError('fault')}
      </div>

      <fieldset
        className={s.fieldset}
        aria-labelledby={fieldId('locgroup')}
        {...errorProps('location')}
      >
        <legend id={fieldId('locgroup')}>{delivery.locationLegend}</legend>

        <div className={s.locGrid}>
          {locations.map((loc, i) => (
            <label key={loc.id} className={s.radio}>
              <input
                type="radio"
                name="location"
                value={loc.id}
                defaultChecked={
                  initialValues.location
                    ? initialValues.location === loc.id
                    : i === 0
                }
                required={i === 0}
              />

              <span>
                {loc.label}
                {loc.address ? (
                  <small className={s.muted}>{loc.address}</small>
                ) : null}
              </span>
            </label>
          ))}
        </div>
        {fieldError('location')}
      </fieldset>

      <fieldset
        className={s.fieldset}
        aria-labelledby={fieldId('servicegroup')}
        {...errorProps('deliveryService')}
      >
        <legend id={fieldId('servicegroup')}>{delivery.deliveryServiceLegend}</legend>

        <div className={s.locGrid}>
          {DELIVERY_SERVICES.map((service, index) => (
            <label key={service} className={s.radio}>
              <input
                type="radio"
                name="deliveryService"
                value={service}
                required={index === 0}
                defaultChecked={
                  initialValues.deliveryService
                    ? initialValues.deliveryService === service
                    : index === 0
                }
              />
              <span>{service}</span>
            </label>
          ))}
        </div>
        {fieldError('deliveryService')}
      </fieldset>

      <div className={s.field}>
        <label htmlFor={fieldId('returnParcel')}>{delivery.returnParcelLabel}</label>
        <input
          id={fieldId('returnParcel')}
          name="returnParcel"
          type="text"
          placeholder={delivery.returnParcelPlaceholder}
          defaultValue={initialValues.returnParcel || ''}
        />
      </div>

      <div className={s.field}>
        <label htmlFor={fieldId('comment')}>{delivery.commentLabel}</label>
        <textarea
          id={fieldId('comment')}
          name="comment"
          rows={2}
          maxLength={600}
          placeholder={delivery.commentPlaceholder}
          defaultValue={initialValues.comment || ''}
        />
      </div>

      <div className={s.actions}>
        <Button
          type="submit"
          variant="primary"
          size="md"
          disabled={submitting}
          aria-label={delivery.submitAriaLabel}
        >
          {submitting ? shared.submitting : delivery.submit}
        </Button>
      </div>
    </form>
  );
}
