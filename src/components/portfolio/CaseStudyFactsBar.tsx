'use client';

import Image from 'next/image';
import { PortfolioReveal } from '@/components/portfolio/PortfolioReveal';
import type { ProjectCaseStudy } from '@/data/portfolio/projectDetails';
import styles from './CaseStudyFactsBar.module.scss';

export type CaseStudyFactItem = {
  label: string;
  value: string;
  icon?: string;
};

export type CaseStudyFactsBarProps = {
  project?: ProjectCaseStudy;
  facts?: ReadonlyArray<CaseStudyFactItem> | CaseStudyFactItem[];
  className?: string;
};

const factLogos: Record<string, string> = {
  industry: '/images/portfolio/facts/industry.webp',
  product: '/images/portfolio/facts/product-type.webp',
  type: '/images/portfolio/facts/product-type.webp',
  focus: '/images/portfolio/facts/focus.webp',
};

function factLogoSrc(label: string) {
  const key = label.toLowerCase();
  if (key.includes('industr') || key.includes('sector') || key.includes('domain')) return factLogos.industry;
  if (key.includes('product') || key.includes('type') || key.includes('platform')) return factLogos.product;
  if (key.includes('focus')) return factLogos.focus;
  return factLogos.focus;
}

export function CaseStudyFactsBar({ project, facts, className = '' }: CaseStudyFactsBarProps) {
  const resolvedFacts: ReadonlyArray<CaseStudyFactItem> =
    facts !== undefined ? (facts ?? []) : project?.overview?.facts ? project.overview.facts : [];

  if (!resolvedFacts.length) return null;

  return (
    <section className={`${styles.factsBar} ${className}`} aria-label="Project details">
      <div className={styles.container}>
        <PortfolioReveal>
          <dl className={styles.factsGrid}>
            {resolvedFacts.map((fact, idx) => (
              <div className={styles.factCard} key={fact.label || idx}>
                <span className={styles.factIcon} aria-hidden="true">
                  <Image
                    src={fact.icon || factLogoSrc(fact.label)}
                    alt=""
                    width={140}
                    height={140}
                    className={styles.factLogo}
                    unoptimized
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <div className={styles.factContent}>
                  <dt className={styles.factLabel}>{fact.label}</dt>
                  <dd className={styles.factValue}>{fact.value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </PortfolioReveal>
      </div>
    </section>
  );
}
