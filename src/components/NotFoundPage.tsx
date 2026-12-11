import Link from 'next/link';
import { SiteLink } from '@/components/SiteLink';
import { SITE_NAME } from '@/data/company';
import styles from './NotFoundPage.module.scss';

const quickLinks = [
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Contact', href: '/contact' },
];

export function NotFoundPage() {
  return (
    <section className={styles.page} aria-labelledby="not-found-title">
      <div className={styles.backdrop} aria-hidden="true">
        <span className={`${styles.orb} ${styles.orbA}`} />
        <span className={`${styles.orb} ${styles.orbB}`} />
      </div>

      <div className={`wrap ${styles.inner}`}>
        <div className={styles.stage}>
          <p className={styles.code} aria-hidden="true">
            404
          </p>
          <p className={styles.brand}>{SITE_NAME}</p>
          <h1 id="not-found-title" className={styles.title}>
            Lost in the cloud
          </h1>
        </div>

        <p className={styles.lead}>
          This page isn&apos;t on our map. Head home or jump to a section that can help you keep
          building.
        </p>

        <div className={styles.actions}>
          <Link className="btn" href="/">
            Back home
          </Link>
          <Link className="btn btn-ghost" href="/portfolio">
            View portfolio
          </Link>
        </div>

        <nav className={styles.links} aria-label="Popular destinations">
          {quickLinks.map((item) => (
            <SiteLink key={item.href} className={styles.link} href={item.href}>
              {item.label}
            </SiteLink>
          ))}
        </nav>
      </div>
    </section>
  );
}
