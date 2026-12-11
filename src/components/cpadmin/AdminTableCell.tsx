import type { ReactNode } from 'react';
import styles from './LeadPortal.module.scss';

export function AdminTableCell({ label, children }: { label: string; children: ReactNode }) {
  return (
    <td role="cell">
      <span className={styles.mobileCellLabel} aria-hidden="true">{label}</span>
      <span className={styles.cellValue}>{children}</span>
    </td>
  );
}
