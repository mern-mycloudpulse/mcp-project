import { ContactPopupButton } from '@/components/ContactPopupButton';
import type { IndustryPageData } from '@/data/industries/industryPageTypes';
import { IndustryContactCta } from './IndustryContactCta';
import styles from './IndustryExperiencePage.module.scss';
import cards from './IndustryAudienceSection.module.scss';
import { CtaArrowIcon } from '@/components/icons/CtaArrowIcon';

const audienceIcons = [
  <><path d="M4 10h16v9H4z" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
  <><path d="M4 18V8l8-4 8 4v10" /><path d="M9 18v-5h6v5" /></>,
  <><path d="M5 10h14v8H5z" /><path d="M8 10V7h8v3" /></>,
  <><path d="M4 8h7v12H4zM13 4h7v16h-7" /></>,
  <><path d="M6 19V9l6-4 6 4v10" /><path d="M9 19v-6h6v6" /></>,
  <><path d="M7 4h10v6H7z" /><path d="M5 10h14v10H5z" /></>,
  <><circle cx="12" cy="8" r="3" /><path d="M5 19c1.2-3 3.4-4.5 7-4.5S17.8 16 19 19" /></>,
  <><path d="M6 8h12l-1 11H7L6 8Z" /><path d="M9 8c0-2 1.2-3 3-3s3 1 3 3" /></>,
];

type Props = {
  id: string;
  audiences: IndustryPageData['audiences'];
  compactBottom?: boolean;
  useContactModal?: boolean;
  additionalCta?: string;
};

export function IndustryAudienceSection({
  id, audiences, compactBottom = false, useContactModal = false, additionalCta = "Let's Build Your App",
}: Props) {
  return (
    <section className={`${styles.section} ${styles.sectionShowcase} ${styles.audiences} ${styles.sectionCompactTop}${compactBottom ? ` ${styles.sectionCompactBottom}` : ''}`} aria-labelledby={`${id}-audience-title`}>
      <div className="wrap">
        <div className={styles.sectionHead}>
          <h2 id={`${id}-audience-title`}>{audiences.title}</h2>
          <p>{audiences.description}</p>
        </div>
        <ul className={cards.grid}>
          {audiences.items.map((item, index) => (
            <li key={item} className={cards.card}>
              <div className={cards.iconBadge} aria-hidden="true">
                <svg className={cards.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                  {audienceIcons[index % audienceIcons.length]}
                </svg>
              </div>
              <h3>{item}</h3>
            </li>
          ))}
        </ul>
        {audiences.closing ? <p className={`${styles.closing} ${styles.audienceClosing}`}>{audiences.closing}</p> : null}
        {audiences.cta ? (
          useContactModal ? <div className={styles.audienceCtaSpacing}><IndustryContactCta buttonLabel={audiences.cta} /></div> : (
            <ContactPopupButton className={`btn ${styles.audienceCta}`}>
              {audiences.cta} <CtaArrowIcon />
            </ContactPopupButton>
          )
        ) : null}
        {additionalCta ? <div className={styles.audienceCtaSpacing}><IndustryContactCta buttonLabel={additionalCta} /></div> : null}
      </div>
    </section>
  );
}
