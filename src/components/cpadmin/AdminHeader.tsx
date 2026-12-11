import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import styles from './LeadPortal.module.scss';

export function AdminLogo() {
  return <Image className={styles.logo} src="/images/mycloudpulse-email-logo.png"
    alt="MyCloudPulse" width={226} height={100} />;
}

export function AdminHeader({ section, children }: { section: 'inquiries' | 'careers'; children?: ReactNode }) {
  return (
    <header className={styles.topbar}>
      <Link href="/cpadmin" className={styles.topbarBrand} aria-label="MyCloudPulse admin home">
        <AdminLogo />
      </Link>
      <nav className={styles.adminNav} aria-label="Admin">
        <Link href="/cpadmin" aria-current={section === 'inquiries' ? 'page' : undefined}>Inquiries</Link>
        <Link href="/cpadmin/careers" aria-current={section === 'careers' ? 'page' : undefined}>Careers</Link>
      </nav>
      {children && <div className={styles.account}>{children}</div>}
    </header>
  );
}
