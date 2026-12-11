'use client';

import Image from 'next/image';
import { PortfolioReveal } from '@/components/portfolio/PortfolioReveal';
import type { ProjectCaseStudy } from '@/data/portfolio/projectDetails';
import styles from './CaseStudyProcess.module.scss';

export type CaseStudyProcessCard = {
  icon?: string;
  title: string;
  points: ReadonlyArray<string> | string[];
  description?: string;
};

export type CaseStudyProcessColumn = {
  stage: string;
  cards: ReadonlyArray<CaseStudyProcessCard> | CaseStudyProcessCard[];
};

export type CaseStudyProcessProps = {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  columns?: ReadonlyArray<CaseStudyProcessColumn> | CaseStudyProcessColumn[];
  cards?: ReadonlyArray<CaseStudyProcessCard> | CaseStudyProcessCard[];
  project?: ProjectCaseStudy;
  className?: string;
};

const defaultCards: CaseStudyProcessCard[] = [
  {
    icon: '/images/icons/process/dv_planing_icn.svg',
    title: 'Scope & audience',
    points: ['Catalogue inventory by content type, operator goals vs viewer tasks, and discovery information architecture.'],
  },
  {
    icon: '/images/icons/process/dv_design_icn.svg',
    title: 'Design decisions',
    points: ['Home shelf wireframes, ranked + collection patterns, and a cohesive brand system for the product.'],
  },
  {
    icon: '/images/icons/process/dv_development_icn.svg',
    title: 'Build',
    points: ['Browsing UI and category modules, title detail presentation, and primary conversion entry points.'],
  },
  {
    icon: '/images/icons/process/dv_testing_icn.svg',
    title: 'Testing performed',
    points: ['Navigation and shelf QA, desktop and mobile layout checks, and content presentation review.'],
  },
  {
    icon: '/images/icons/process/dv_launch_icn.svg',
    title: 'Launch',
    points: ['Public release readiness, browse-before-sign-in title pages, and operator handoff for catalogue ops.'],
  },
  {
    icon: '/images/icons/process/dv_maintenance_icn.svg',
    title: 'Live platform',
    points: ['Site remains publicly available with category structure ready for new titles and ongoing optimization.'],
  },
];

function flattenCards(
  columns?: ReadonlyArray<CaseStudyProcessColumn> | CaseStudyProcessColumn[],
  cards?: ReadonlyArray<CaseStudyProcessCard> | CaseStudyProcessCard[],
): CaseStudyProcessCard[] {
  if (cards && cards.length > 0) return [...cards];
  if (columns && columns.length > 0) {
    return columns.flatMap((column) => [...column.cards]);
  }
  return defaultCards;
}

export function CaseStudyProcess({
  id = 'process',
  title = 'Development Story',
  description = 'Work centered on entertainment discovery: mapping the catalogue into browsable shelves, locking the BoomFlix visual system, and validating navigation across devices before the public site went live.',
  columns,
  cards,
  project: _project,
  className = '',
}: CaseStudyProcessProps) {
  const resolvedTitle = title;
  const resolvedDescription = description;
  const resolvedCards = flattenCards(columns, cards);

  return (
    <section className={`${styles.processSection} ${className}`} id={id} aria-labelledby={`${id}-heading`}>
      <div className={styles.container}>
        <PortfolioReveal className={styles.sectionHeader}>
          <h2 id={`${id}-heading`} className={styles.sectionHeading}>
            {resolvedTitle}
          </h2>

          {resolvedDescription && <p className={styles.sectionDescription}>{resolvedDescription}</p>}
        </PortfolioReveal>

        <div className={styles.processGrid}>
          {resolvedCards.map((card, index) => {
            const step = String(index + 1).padStart(2, '0');
            const descriptionText = card.description ?? card.points.join(' ');

            return (
              <PortfolioReveal key={`${card.title}-${index}`} delay={index * 0.05} y={16}>
                <article className={styles.processCard}>
                  <span className={styles.stepNumber} aria-hidden="true">
                    {step}
                  </span>

                  <div className={styles.cardTop}>
                    {card.icon && (
                      <div className={styles.cardIconWrap}>
                        <Image src={card.icon} alt="" width={36} height={36} unoptimized loading="lazy" decoding="async" />
                      </div>
                    )}
                  </div>

                  <h3 className={styles.cardTitle}>{card.title}</h3>
                  {descriptionText && <p className={styles.cardDescription}>{descriptionText}</p>}
                </article>
              </PortfolioReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
