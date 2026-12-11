'use client';

import { ContactInquiryForm } from '@/components/ContactInquiryForm';
import { ClientLogosMarquee } from '@/components/ClientLogosMarquee';
import { CompanyBadges } from '@/components/CompanyBadges';
import { EmployeesSpeak } from '@/components/EmployeesSpeak';
import { LazyMount } from '@/components/LazyMount';
import { OurOffices } from '@/components/OurOffices';
import { OurPartners } from '@/components/OurPartners';
import { SectionSkeleton } from '@/components/SectionSkeleton';
import styles from './ContactPage.module.scss';

const contactLogos = [
  ['itvott', 'itvott-logo.svg'],
  ['Capital Numbers', 'capital-numbers.svg'],
  ['Veezpay', 'veezpay-logo.svg'],
  ['Bhagwant University', 'bhagwant-university.svg'],
  ['CareSys Pro', 'caresys-logo.svg'],
  ['BoomFlix', 'boomflix.svg'],
  ['1R FM', '1rfm-logo-colored.svg'],
  ['Circo', 'circo-logo.svg'],
].map(([name, file]) => ({ name, image: `/images/about/logo/${file}`, tone: 'dark' as const }));

const highlights = [
  {
    title: 'Fast first reply',
    text: 'We typically respond within 24 hours with clear next steps for your enquiry.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
  },
  {
    title: 'NDA-ready discussions',
    text: 'Sensitive product details stay protected. We can start under NDA before deep discovery.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M7 11V8a5 5 0 0 1 10 0v3"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
  },
  {
    title: 'Free discovery call',
    text: 'Share your goals and constraints. We map a practical path before any commitment.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M8 12h8M12 8v8"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
  },
];

export function ContactPageClient() {
  return (
    <div className={styles.page} data-page="contact">
      <section className={styles.hero} aria-labelledby="contact-page-title">
        <div className={`wrap ${styles.grid}`}>
          <div className={styles.copy}>
            <h1 id="contact-page-title">Lets Talk Growth</h1>
            <p className={styles.lead}>
              Tell us about your product, timeline, and challenges. We will help you shape a clear
              delivery plan with the right team and technology approach.
            </p>

            <div className={styles.cards} aria-label="Why contact MyCloudPulse">
              {highlights.map((item) => (
                <article key={item.title} className={styles.card}>
                  <span className={styles.cardIcon}>{item.icon}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className={styles.formPanel}>
            <ContactInquiryForm />
          </div>
        </div>
      </section>

      <div className={styles.clientLogos}>
        <ClientLogosMarquee logos={contactLogos} />
      </div>

      <CompanyBadges showControls />

      <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton variant="partners" />} minHeight={280}>
        <OurPartners />
      </LazyMount>

      <LazyMount
        className={styles.employeesSpeak}
        rootMargin="80px 0px"
        fallback={<SectionSkeleton />}
        minHeight={520}
      >
        <EmployeesSpeak />
      </LazyMount>

      <OurOffices />

    </div>
  );
}
