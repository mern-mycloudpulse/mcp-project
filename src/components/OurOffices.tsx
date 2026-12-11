import { OfficeCountryFlag } from '@/components/icons/OfficeCountryFlag';
import { COMPANY_LEGAL, contact, contactOffices } from '@/data/company';
import styles from './OurOffices.module.scss';

const jaipurMapQuery = encodeURIComponent(`${COMPANY_LEGAL}, ${contactOffices.india.address}`);
const jaipurDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${jaipurMapQuery}`;

export function OurOffices({ id, headingId = 'contact-details-title' }: { id?: string; headingId?: string }) {
  return (
    <section className="wrap" id={id} aria-labelledby={headingId}>
      <div className={styles.contactDetails}>
        <iframe
          className={styles.officeMap}
          title="Map of the MyCloudPulse Jaipur head office"
          src={`https://maps.google.com/maps?q=${jaipurMapQuery}&z=18&output=embed`}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
        <div className={styles.officeDetails}>
          <h2 id={headingId}>Our offices</h2>
          <div className={styles.officeGrid}>
            <article className={styles.officeCard}>
              <h3><OfficeCountryFlag className={styles.officeFlag} country="india" />India Head Office</h3>
              <address>{contactOffices.india.address}</address>
              <a href={contactOffices.india.phoneHref}>{contactOffices.india.phone}</a>
              <a href={jaipurDirectionsUrl} target="_blank" rel="noopener noreferrer">Get directions to the Jaipur office</a>
            </article>
            <article className={styles.officeCard}>
              <h3><OfficeCountryFlag className={styles.officeFlag} country="canada" />Canada Office</h3>
              <address>{contactOffices.canada.address}</address>
              <a href={contactOffices.canada.phoneHref}>{contactOffices.canada.phone}</a>
            </article>
          </div>
          <div className={styles.contactEmail}>
            <h3>Write us at</h3>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
