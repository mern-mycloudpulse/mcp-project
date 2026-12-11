'use client';
import { CtaArrowIcon } from '@/components/icons/CtaArrowIcon';

import { useContactModal } from '@/components/ContactModalProvider';
import styles from './IndustryContactCta.module.scss';

export function IndustryContactCta({
  buttonLabel,
  fitWidth = false,
  alignLeft = false,
  compactBottom = false,
  className = '',
}: {
  buttonLabel: string;
  fitWidth?: boolean;
  alignLeft?: boolean;
  compactBottom?: boolean;
  className?: string;
}) {
  const { openPopupModal } = useContactModal();

  return (
    <div className={`${styles.buttonRow}${alignLeft ? ` ${styles.buttonRowLeft}` : ''}${compactBottom ? ` ${styles.buttonRowCompactBottom}` : ''} ${className}`}>
      <button className={`btn ${styles.button}${fitWidth ? ` ${styles.fitWidth}` : ''}`} type="button" onClick={openPopupModal}>
        {buttonLabel} <CtaArrowIcon />
      </button>
    </div>
  );
}
