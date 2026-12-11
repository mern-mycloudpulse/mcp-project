'use client';

import { PortfolioReveal } from '@/components/portfolio/PortfolioReveal';
import type { ProjectCaseStudy } from '@/data/portfolio/projectDetails';
import styles from './CaseStudyResults.module.scss';

export type CaseStudyResultsAside = {
  title: string;
  description: string;
  cta?: string;
  href?: string;
  onClick?: () => void;
};

export type CaseStudyResultsProps = {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  items?: ReadonlyArray<string> | string[];
  aside?: CaseStudyResultsAside;
  project?: ProjectCaseStudy;
  className?: string;
};

export function CaseStudyResults({
  id = 'results',
  eyebrow: _eyebrow,
  title = 'What Was Delivered',
  description = 'Without client analytics in this brief, outcomes are stated as shipped product capabilities — not inferred engagement gains.',
  items,
  aside,
  project: _project,
  className = '',
}: CaseStudyResultsProps) {
  const resolvedTitle = title;
  const resolvedDescription = description;

  const resolvedItems = items ?? [
    'Organized browsing by content category across the primary catalogue.',
    'Ranked and collection-based presentation on the home experience.',
    'Title evaluation before sign-in via synopsis and metadata pages.',
    'A visible Buy Plan path in primary navigation chrome.',
    'A consistent BoomFlix interface across desktop and mobile widths.',
    'A live public destination at boomflix.tv for ongoing catalogue access.',
  ];

  const resolvedAside: CaseStudyResultsAside = aside ?? {
    title: 'Evidence basis',
    description:
      'Claims on this page are limited to interface elements and public product behavior. Playback quality, conversion rates, and retention figures are excluded until supported by analytics or client feedback.',
    cta: 'View Live Platform',
    href: 'https://boomflix.tv/',
  };

  return (
    <section className={`${styles.resultsSection} ${className}`} id={id} aria-labelledby={`${id}-heading`}>
      <div className={styles.container}>
        <div className={styles.resultsGrid}>
          {/* Left Column: Title, Description & Deliverables List */}
          <PortfolioReveal className={styles.mainColumn}>
            <h2 id={`${id}-heading`} className={styles.sectionHeading}>
              {resolvedTitle}
            </h2>

            {resolvedDescription && <p className={styles.resultsLead}>{resolvedDescription}</p>}

            <ul className={styles.resultList}>
              {resolvedItems.map((item, idx) => (
                <PortfolioReveal key={idx} delay={idx * 0.05} y={12}>
                  <li className={styles.resultItem}>
                    <span className={styles.checkBadge} aria-hidden="true">✓</span>
                    <span className={styles.itemText}>{item}</span>
                  </li>
                </PortfolioReveal>
              ))}
            </ul>
          </PortfolioReveal>

          {/* Right Column: Sticky Aside Card */}
          {resolvedAside && (
            <div className={styles.asideStickyWrap}>
              <PortfolioReveal className={styles.resultAside} delay={0.08}>
                <span className={styles.asideTag}>Verified Scope</span>
                <h3 className={styles.asideTitle}>{resolvedAside.title}</h3>
                <p className={styles.asideDesc}>{resolvedAside.description}</p>
                {resolvedAside.cta && resolvedAside.href && (
                  <a
                    className={styles.asideBtn}
                    href={resolvedAside.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{resolvedAside.cta}</span>
                    <span className={styles.btnArrow} aria-hidden="true">→</span>
                  </a>
                )}
              </PortfolioReveal>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
