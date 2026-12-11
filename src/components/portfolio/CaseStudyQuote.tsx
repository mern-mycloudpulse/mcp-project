'use client';

import Image from 'next/image';
import { PortfolioReveal } from '@/components/portfolio/PortfolioReveal';
import type { ProjectCaseStudy } from '@/data/portfolio/projectDetails';
import styles from './CaseStudyQuote.module.scss';

export type CaseStudyQuoteProps = {
  id?: string;
  text?: string;
  logo?: string;
  logoAlt?: string;
  meta?: string;
  project?: ProjectCaseStudy;
  className?: string;
};

export function CaseStudyQuote({
  id,
  text,
  logo,
  logoAlt = 'Project quote logo',
  meta,
  project,
  className = '',
}: CaseStudyQuoteProps) {
  const resolvedText = text ?? project?.contribution ?? '';
  const resolvedLogo = logo ?? project?.logo ?? '/images/portfolio-logos/boomflix-logo.webp';
  const resolvedMeta = meta ?? (project ? `Product framing · ${project.name} case study` : undefined);

  if (!resolvedText) return null;

  return (
    <section className={`${styles.quoteSection} ${className}`} id={id}>
      <div className={styles.container}>
        <PortfolioReveal className={styles.quoteCard}>
          {resolvedLogo && (
            <Image
              className={styles.quoteLogo}
              src={resolvedLogo}
              alt={logoAlt}
              width={64}
              height={50}
              unoptimized
              loading="lazy"
              decoding="async"
            />
          )}
          <blockquote className={styles.quoteText}>
            &ldquo;{resolvedText}&rdquo;
          </blockquote>
          {resolvedMeta && <span className={styles.quoteMeta}>{resolvedMeta}</span>}
        </PortfolioReveal>
      </div>
    </section>
  );
}
