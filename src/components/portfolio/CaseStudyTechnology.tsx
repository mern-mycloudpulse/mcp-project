'use client';

import { PortfolioReveal } from '@/components/portfolio/PortfolioReveal';
import type { ProjectCaseStudy } from '@/data/portfolio/projectDetails';
import styles from './CaseStudyTechnology.module.scss';

export type CaseStudyTechGroup = {
  title: string;
  items: ReadonlyArray<string> | string[];
};

export type CaseStudyTechnologyProps = {
  id?: string;
  eyebrow?: string;
  title?: string;
  intro?: string;
  groups?: ReadonlyArray<CaseStudyTechGroup> | CaseStudyTechGroup[];
  closing?: string;
  project?: ProjectCaseStudy;
  className?: string;
};

export function CaseStudyTechnology({
  id = 'technology',
  eyebrow: _eyebrow,
  title,
  intro,
  groups,
  closing,
  project,
  className = '',
}: CaseStudyTechnologyProps) {
  // Resolve values dynamically
  const resolvedTitle = title ?? project?.technology?.intro ? 'Technology & Development Focus' : 'A reliable foundation without fabricated technology claims';
  const resolvedIntro =
    intro ??
    project?.technology?.intro ??
    'The supplied project information does not specify exact programming languages, frameworks, databases, cloud infrastructure, or third-party technologies. No specific technology stack is therefore being assumed.';

  const resolvedGroups: CaseStudyTechGroup[] = groups
    ? [...groups]
    : project?.technology?.groups
    ? project.technology.groups.map((g) => ({ title: g.title, items: g.items }))
    : [
        {
          title: 'Content Experience',
          items: [
            'User-friendly application interface',
            'Digital content management',
            'Content discovery',
            'Structured content navigation',
          ],
        },
        {
          title: 'Audience Experience',
          items: [
            'User engagement',
            'Responsive user interface',
            'Usability and accessibility',
            'Convenient content access',
          ],
        },
        {
          title: 'Platform Foundation',
          items: [
            'Platform scalability',
            'Integration with content-related services',
            'Performance-focused development',
            'Adaptable entertainment environment',
          ],
        },
      ];

  const resolvedClosing = closing ?? project?.technology?.closing;

  return (
    <section className={`${styles.technologySection} ${className}`} id={id} aria-labelledby={`${id}-heading`}>
      <div className={styles.container}>
        {/* Center-Aligned Title & Description */}
        <PortfolioReveal className={styles.technologyHead}>
          <h2 id={`${id}-heading`} className={styles.sectionHeading}>
            {resolvedTitle}
          </h2>

          {resolvedIntro && <p className={styles.sectionIntro}>{resolvedIntro}</p>}
        </PortfolioReveal>

        {/* 3-Column Technology Groups Cards */}
        {resolvedGroups.length > 0 && (
          <div className={styles.techGrid}>
            {resolvedGroups.map((group, index) => (
              <PortfolioReveal key={group.title || index} delay={0.06 * index} y={16}>
                <article className={styles.techCard}>
                  <div className={styles.cardHeader}>
                    <h3>{group.title}</h3>
                  </div>
                  <ul className={styles.itemList}>
                    {group.items.map((item, itemIdx) => (
                      <li key={itemIdx}>{item}</li>
                    ))}
                  </ul>
                </article>
              </PortfolioReveal>
            ))}
          </div>
        )}

        {/* Closing Note */}
        {resolvedClosing && (
          <PortfolioReveal className={styles.techClosing} delay={0.12}>
            <p>{resolvedClosing}</p>
          </PortfolioReveal>
        )}
      </div>
    </section>
  );
}
