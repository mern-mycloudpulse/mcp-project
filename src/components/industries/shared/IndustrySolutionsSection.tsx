'use client';

import type { ReactNode } from 'react';
import type { IndustryPageData } from '@/data/industries/industryPageTypes';
import styles from './IndustryExperiencePage.module.scss';

const solutionIcons: Record<string, ReactNode> = {
  'Matchmaking Dating Apps': <><circle cx="8" cy="9" r="2.1" /><path d="M4.6 16.2c.5-1.8 1.8-2.8 3.4-2.8s2.9 1 3.4 2.8" /><circle cx="16" cy="9" r="2.1" /><path d="M12.6 16.2c.5-1.8 1.8-2.8 3.4-2.8s2.9 1 3.4 2.8" /></>,
  'LGBTQ+ Dating Apps': <><path d="M12 20s-6.2-3.8-6.2-8.2A3.6 3.6 0 0 1 12 9.1a3.6 3.6 0 0 1 6.2 2.7C18.2 16.2 12 20 12 20Z" /><path d="M9.2 11.2h5.6M12 8.4v5.6" /></>,
  'Video Dating Apps': <><path d="M4.5 7.5h9.2v6.6H7.4L4.5 16.2V7.5Z" /><path d="M13.7 9.4 19 7.4v6.2l-5.3-2" /></>,
  'Senior Dating Apps': <><circle cx="12" cy="8.2" r="2.2" /><path d="M7.2 17.4c.5-2.2 2.2-3.4 4.8-3.4s4.3 1.2 4.8 3.4" /><path d="M16.6 9.2c.9.4 1.5 1.2 1.5 2.2" /><path d="M7.4 9.2c-.9.4-1.5 1.2-1.5 2.2" /></>,
  'Community-Based Dating Apps': <><circle cx="12" cy="7.5" r="2" /><circle cx="7.2" cy="9.2" r="1.6" /><circle cx="16.8" cy="9.2" r="1.6" /><path d="M8.2 17.5c.4-1.8 1.7-2.8 3.8-2.8s3.4 1 3.8 2.8" /><path d="M4.8 17.2c.3-1.2 1.1-2 2.2-2.2M19.2 17.2c-.3-1.2-1.1-2-2.2-2.2" /></>,
  'Event-Based Dating Apps': <><rect x="4.5" y="6.5" width="15" height="13" rx="2" /><path d="M8 4.8v3.2M16 4.8v3.2M4.5 11h15" /><path d="M9 14.2h2.2v2.2H9zM12.8 14.2h2.2v2.2h-2.2z" /></>,
  'Food Ordering Application': <><path d="M5 7h14v3H5z" /><path d="M7 10v9M12 10v9M17 10v9" /><path d="M8 4h8" /></>,
  'App for Delivery from Multiple Restaurants': <><circle cx="8" cy="9" r="2" /><circle cx="16" cy="9" r="2" /><path d="M4.8 17c.4-1.8 1.7-2.8 3.2-2.8S11.2 15.2 11.6 17" /><path d="M12.4 17c.4-1.8 1.7-2.8 3.2-2.8s2.8 1 3.2 2.8" /><path d="M12 5v3" /></>,
  'Cloud Kitchen Application': <><path d="M4 16h16v3H4z" /><path d="M6 16V9l6-3 6 3v7" /><path d="M9 12h6" /></>,
  'Grocery Delivery Application': <><path d="M7 7h10l1 12H6L7 7Z" /><path d="M9 7V5a3 3 0 0 1 6 0v2" /><path d="M10 12h4" /></>,
  'Food Delivery App': <><rect x="7" y="3.5" width="10" height="17" rx="2" /><path d="M10 17h4" /><path d="M9.5 7.5h5v5h-5z" /></>,
  'Reservation and Pre-Order Application': <><rect x="4.5" y="6.5" width="15" height="13" rx="2" /><path d="M8 4.8v3.2M16 4.8v3.2M4.5 11h15" /><path d="M9 14.2h2.2v2.2H9zM12.8 14.2h2.2v2.2h-2.2z" /></>,
};

const solutionIconFallback = <><circle cx="9" cy="12" r="4" /><circle cx="15" cy="12" r="4" /></>;

type IndustrySolutionsSectionProps = {
  id: string;
  solutions: IndustryPageData['solutions'];
  compactBottom?: boolean;
};

export function IndustrySolutionsSection({ id, solutions, compactBottom = false }: IndustrySolutionsSectionProps) {
  return (
    <section
      className={`${styles.section} ${styles.sectionShowcase} ${styles.solutions} ${styles.sectionAfterCta}${compactBottom ? ` ${styles.sectionCompactBottom}` : ''}`}
      aria-labelledby={`${id}-solutions-title`}
    >
      <div className="wrap">
        <div className={styles.sectionHead}>
          <h2 id={`${id}-solutions-title`}>{solutions.title}</h2>
          <p>{solutions.description}</p>
        </div>
        <div className={styles.solutionIconGrid}>
          {solutions.items.map((item) => (
            <article key={item.title}>
              <span className={styles.solutionMark} aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  {solutionIcons[item.title] ?? solutionIconFallback}
                </svg>
              </span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
        <div className={styles.solutionAccordion} role="list">
          {solutions.items.map((item, index) => (
            <details key={item.title} name={`${id}-solutions`} open={index === 0} role="listitem">
              <summary>
                <span className={styles.solutionMark} aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    {solutionIcons[item.title] ?? solutionIconFallback}
                  </svg>
                </span>
                <h3>{item.title}</h3>
                <span aria-hidden="true">+</span>
              </summary>
              <p>{item.description}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
