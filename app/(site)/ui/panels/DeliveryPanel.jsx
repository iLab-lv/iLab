'use client';

import { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import DeliveryForm from '@components/booking/DeliveryForm';
import { getDeliveryFormContent } from '@/_components/sections/parcel-delivery/parcelDelivery.content';
import { useUiDialogs } from '../providers/UiDialogsProvider';
import s from './PierakstiesPanel.module.scss';
import { getNavLocaleFromPathname } from '../navbar/navigation.helpers';

export default function DeliveryPanel({
  onClose,
  locale = 'lv',
  locations = [],
  initialValues,
}) {
  const { serviceRedesign } = useUiDialogs();
  const router = useRouter();
  const pathname = usePathname() || '/';
  const resolvedLocale = getNavLocaleFromPathname(pathname) || locale || 'lv';
  const [error, setError] = useState('');
  const deliveryContent = getDeliveryFormContent(resolvedLocale);

  const handleHomeClick = () => {
    if (onClose) onClose();
    router.push(resolvedLocale === 'ru' ? '/ru' : '/');
  };

  return (
    <div className={s.root}>
      {serviceRedesign && <p className={s.intro}>{deliveryContent.intro}</p>}
      {error ? <p className={s.error} role="alert">{error}</p> : null}
      <DeliveryForm
        initialValues={initialValues}
        locale={resolvedLocale}
        locations={locations}
        presentation="drawer"
        serviceInteractions={serviceRedesign}
        onError={setError}
        onSuccess={() => setError('')}
        onHomeClick={handleHomeClick}
      />
    </div>
  );
}
