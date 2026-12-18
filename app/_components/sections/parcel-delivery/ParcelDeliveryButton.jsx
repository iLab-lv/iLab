'use client';

import { useUiDialogs } from '@/app/(site)/ui/providers/UiDialogsProvider';
import Button from '@components/button/Button';

export default function ParcelDeliveryButton({
  children,
  className,
  initialValues,
  variant = 'primary',
  glow = true,
}) {
  const { openDelivery } = useUiDialogs();

  return (
    <Button
      type="button"
      variant={variant}
      glow={glow}
      className={className}
      onClick={(event) => (initialValues
        ? openDelivery(event.currentTarget, initialValues)
        : openDelivery(event.currentTarget))}
    >
      {children}
    </Button>
  );
}
