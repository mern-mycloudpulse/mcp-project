'use client';

import { useContactModal } from '@/components/ContactModalProvider';
import styles from './BoomFlixPreview.module.scss';

export function BoomFlixCtaButton({
  label,
  large = false,
  className = '',
}: {
  label: string;
  large?: boolean;
  className?: string;
}) {
  const { openPopupModal } = useContactModal();

  return (
    <button
      type="button"
      className={`${styles.btn}${large ? ` ${styles.btnLg}` : ''}${className ? ` ${className}` : ''}`}
      onClick={openPopupModal}
    >
      {label}
    </button>
  );
}
