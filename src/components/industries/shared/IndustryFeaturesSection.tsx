import type { ComponentType, ReactNode, SVGProps } from 'react';
import Image from 'next/image';
import type { IndustryPageData } from '@/data/industries/industryPageTypes';
import styles from './IndustryExperiencePage.module.scss';

const featureIcons = [
  <><circle cx="12" cy="12" r="8" /><path d="M12 8v4l2.5 1.5" /></>,
  <><circle cx="11" cy="11" r="6" /><path d="m20 20-3.5-3.5" /><path d="M8 11h2m2 0h2" /></>,
  <><path d="M6 7h12l-1 12H7L6 7Z" /><path d="M9 7V5a3 3 0 0 1 6 0v2" /></>,
  <><path d="M6 16V8l6-3 6 3v8l-6 3-6-3Z" /><path d="M12 5v14" /></>,
  <><path d="M12 3.5 14.2 8l5 .7-3.6 3.5.9 5L12 14.8 7.5 17.2l.9-5L4.8 8.7 9.8 8 12 3.5Z" /></>,
  <><path d="M5 19V10M10 19V5M15 19v-7M20 19V8" /></>,
];

type Props = {
  id: string;
  features: IndustryPageData['features'];
  icons?: Record<string, string | ComponentType<SVGProps<SVGSVGElement>>>;
  compactTop?: boolean;
  showNumbers?: boolean;
};

function Icon({ children }: { children: ReactNode }) {
  return <span className={styles.icon} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{children}</svg></span>;
}

export function IndustryFeaturesSection({ id, features, icons, compactTop = false, showNumbers = true }: Props) {
  return (
    <section className={`${styles.section} ${styles.sectionShowcase} ${styles.sectionCompactBottom}${compactTop ? ` ${styles.sectionCompactTop}` : ''}`} aria-labelledby={`${id}-features-title`}>
      <div className="wrap">
        <div className={styles.sectionHead}>
          <h2 id={`${id}-features-title`}>{features.title}</h2>
          <p>{features.description}</p>
        </div>
        <div className={`${styles.featureGrid} ${styles.benefitCards}`}>
          {features.items.map((item, index) => {
            const BenefitIcon = icons?.[item.title];
            return (
              <article key={item.title} className={showNumbers ? styles.numberedBenefit : undefined}>
                <div className={showNumbers ? styles.benefitHeader : undefined}>
                {BenefitIcon ? (
                  <span className={`${styles.icon} ${styles.benefitIcon}`} aria-hidden="true">
                    {typeof BenefitIcon === 'string' ? (
                      <Image src={BenefitIcon} alt="" width={40} height={40} unoptimized />
                    ) : <BenefitIcon />}
                  </span>
                ) : (
                  <Icon>{featureIcons[index % featureIcons.length]}</Icon>
                )}
                {showNumbers ? <span className={styles.benefitNumber} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span> : null}
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
