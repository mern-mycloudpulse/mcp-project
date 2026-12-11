'use client';

import { IndustryTechStack } from '@/components/industries/shared/IndustryTechStack';
import { PortfolioReveal } from '@/components/portfolio/PortfolioReveal';
import type { IndustryStackGroup } from '@/data/industries/industryPageTypes';
import type { ProjectCaseStudy } from '@/data/portfolio/projectDetails';
import styles from './CaseStudyTechStack.module.scss';

export type CaseStudyTechStackProps = {
  id?: string;
  project?: ProjectCaseStudy;
  title?: string;
  description?: string;
  closing?: string;
  groups?: IndustryStackGroup[];
  className?: string;
};

const defaultGroups: IndustryStackGroup[] = [
  {
    label: 'Mobile',
    items: [{ name: 'Flutter' }, { name: 'React Native' }, { name: 'Swift' }, { name: 'Kotlin' }],
  },
  {
    label: 'Frontend',
    items: [{ name: 'React' }, { name: 'Next.js' }, { name: 'TypeScript' }, { name: 'JavaScript' }],
  },
  {
    label: 'Backend',
    items: [{ name: 'Node.js' }, { name: 'Python' }, { name: 'Java' }, { name: '.NET' }],
  },
  {
    label: 'Database',
    items: [{ name: 'PostgreSQL' }, { name: 'MongoDB' }, { name: 'MySQL' }, { name: 'Redis' }],
  },
  {
    label: 'Cloud',
    items: [{ name: 'AWS' }, { name: 'Microsoft Azure' }, { name: 'Google Cloud' }, { name: 'Docker' }],
  },
  {
    label: 'Integrations',
    items: [{ name: 'Stripe' }, { name: 'Firebase' }, { name: 'Twilio' }, { name: 'REST' }],
  },
];

export function CaseStudyTechStack({
  id = 'tech-stack',
  project,
  title = 'Technology Stack',
  description = 'We select the stack according to platform needs, existing systems, integration constraints, performance requirements, and maintainability.',
  closing,
  groups = defaultGroups,
  className = '',
}: CaseStudyTechStackProps) {
  const resolvedTitle = title;
  const resolvedDescription = description;
  const resolvedClosing = closing ?? project?.technology?.closing;
  const resolvedGroups = groups.length ? groups : defaultGroups;
  const headingId = `${id}-title`;

  return (
    <section className={`${styles.section} ${className}`} id={id} aria-labelledby={headingId}>
      <div className={styles.container}>
        <PortfolioReveal className={styles.sectionHead}>
          <h2 id={headingId} className={styles.heading}>
            {resolvedTitle}
          </h2>
          {resolvedDescription ? <p className={styles.description}>{resolvedDescription}</p> : null}
        </PortfolioReveal>

        <PortfolioReveal delay={0.06}>
          <IndustryTechStack groups={resolvedGroups} />
        </PortfolioReveal>

        {resolvedClosing ? (
          <PortfolioReveal className={styles.closing} delay={0.12}>
            <p>{resolvedClosing}</p>
          </PortfolioReveal>
        ) : null}
      </div>
    </section>
  );
}
