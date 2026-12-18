import { DELIVERY_SERVICES } from '@/_components/sections/parcel-delivery/parcelDelivery.content';

// Client feedback for the delivery drawer; /api/booking remains authoritative.
export function validateDelivery(values, { locationIds = [] } = {}) {
  const errors = {};
  for (const name of ['name', 'phone', 'device', 'fault', 'location', 'deliveryService']) {
    if (!String(values[name] || '').trim()) errors[name] = 'required';
  }

  const phone = String(values.phone || '').trim();
  if (
    phone &&
    (!/^\+?[\d\s()-]+$/.test(phone) ||
      phone.replace(/\D/g, '').length < 8 ||
      phone.replace(/\D/g, '').length > 15)
  ) {
    errors.phone = 'phoneInvalid';
  }

  if (values.location && locationIds.length > 0 && !locationIds.includes(values.location)) {
    errors.location = 'required';
  }

  if (values.deliveryService && !DELIVERY_SERVICES.includes(values.deliveryService)) {
    errors.deliveryService = 'required';
  }

  return errors;
}
