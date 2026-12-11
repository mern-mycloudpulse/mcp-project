import Image from 'next/image';
import { contact } from '@/data/company';
import styles from './ThankYouPage.module.scss';

export function ThankYouPage() {
  return (
    <div className={styles.page} data-page="thank-you">
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.iconWrap}>
          <Image
            src="/images/thank-you/thank-you-icon.svg"
            alt=""
            width={112}
            height={112}
            priority
            unoptimized
            className={styles.icon}
          />
        </div>

        <h1 className={styles.title}>
          Thank You
          <span>for your interest</span>
        </h1>

        <p className={styles.copy}>
          We have received your inquiry and we will get back to you within next 20-30 minutes. In
          case, if your requirement is really urgent, you can directly reach us through these contact
          details:
        </p>

        <div className={styles.contacts}>
          <a className={styles.contactItem} href={contact.phoneHref}>
            <span className={styles.contactIcon} aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M7.5 4.5h3l1.2 3.2-1.8 1.2a12.5 12.5 0 0 0 5.2 5.2l1.2-1.8 3.2 1.2v3a1.5 1.5 0 0 1-1.5 1.5A14.5 14.5 0 0 1 4.5 6A1.5 1.5 0 0 1 6 4.5h1.5Z"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span>{contact.phone}</span>
          </a>

          <a className={styles.contactItem} href={`mailto:${contact.email}`}>
            <span className={styles.contactIcon} aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <rect x="3.5" y="5.5" width="17" height="13" rx="2" stroke="currentColor" strokeWidth="1.7" />
                <path d="m4.5 7.5 7.5 6 7.5-6" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
              </svg>
            </span>
            <span>{contact.email}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
