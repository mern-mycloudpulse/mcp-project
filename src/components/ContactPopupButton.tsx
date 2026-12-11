'use client';

import type { ReactNode } from 'react';
import { useContactModal } from '@/components/ContactModalProvider';

export function ContactPopupButton({ children, className }: { children: ReactNode; className: string }) {
  const { openPopupModal } = useContactModal();

  return (
    <button type="button" className={className} onClick={openPopupModal}>
      {children}
    </button>
  );
}
